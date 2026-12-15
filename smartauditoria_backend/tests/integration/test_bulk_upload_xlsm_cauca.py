"""
test_bulk_upload_xlsm_cauca.py — Pruebas de integración TDD para SCRUM-55 / HU-034:
Importación masiva institucional XLSX/XLSM robusta (500 activos sintéticos, detección de hoja
'1. ACTIVOS DE INFORMACIÓN', sin ejecución de macros, reporte fila/columna, anti-duplicados,
límite 50 MB y contingencia sin IA).
"""

import io
from datetime import datetime, timedelta, timezone

import jwt
import openpyxl
import pytest


from tests.mariadb_test_helper import (
    build_mariadb_test_config,
    reset_mariadb_test_schema,
    teardown_mariadb_test_schema,
)

BulkTestConfig = build_mariadb_test_config("test-secret-key-bulk-xlsm-cauca-2026-32b")


@pytest.fixture
def bulk_client():
    from app import create_app
    from app.models import db, UsuarioSistema
    from app.auth.models import UsuarioAuth, Rol

    app = create_app(BulkTestConfig)
    with app.app_context():
        reset_mariadb_test_schema(db)
        rol = Rol(nombre_rol="ADMIN", descripcion="Admin")
        db.session.add(rol)
        db.session.flush()
        u_sis = UsuarioSistema(
            nombre_completo="Gestor Activos Test",
            email_institucional="gestor@sedcauca.gov.co",
            puesto_organizacion="TI",
            estado_usuario="Activo",
        )
        db.session.add(u_sis)
        db.session.flush()
        user = UsuarioAuth(
            id_usuario_sistema=u_sis.id_usuario,
            username="gestor_test",
            password_hash="hash",
            id_rol=rol.id_rol,
            activo=True,
        )
        db.session.add(user)
        db.session.commit()

        token = jwt.encode(
            {
                "user_id": user.id_usuario_auth,
                "email": "gestor@sedcauca.gov.co",
                "rol_id": rol.id_rol,
                "exp": datetime.now(timezone.utc) + timedelta(hours=2),
            },
            app.config["SECRET_KEY"],
            algorithm="HS256",
        )
        headers = {"Authorization": f"Bearer {token}"}
        yield app, app.test_client(), headers
        teardown_mariadb_test_schema(db)
        db.drop_all()


def _build_synthetic_cauca_workbook(num_rows: int = 10, include_invalid_row: bool = False, include_duplicate: bool = False) -> bytes:
    """Construye un libro sintético multi-hoja idéntico en estructura a la plantilla Cauca."""
    wb = openpyxl.Workbook()
    # Hoja activa inicial diferente (para validar detección automática de hoja de activos)
    ws_intro = wb.active
    ws_intro.title = "INSTRUCCIONES"
    ws_intro.append(["Plantilla sintética de pruebas - no ejecutar macros"])

    ws = wb.create_sheet("1. ACTIVOS DE INFORMACIÓN")
    ws.append([
        "Serial Activo", "Tipo de Activo", "Secretaria", "Grupo Interno / Área",
        "Serie Documental (TRD)", "Subserie Documental (TRD)", "Nombre de ACtivo",
        "Marca", "Descripción del Activo", "Confidencialidad (C)", "Integridad (I)",
        "Disponibilidad (D)", "Criticidad General", "Lugar de Consulta / Ubicación"
    ])

    for i in range(1, num_rows + 1):
        ws.append([
            f"SER-TEST-{i:04d}", "Infraestructura Tecnologica", "Secretaria de Educacion",
            "Grupo TI", "TRD-TI", "Equipos", f"Estacion Sintetica {i:04d}",
            "HP", f"Equipo sintético de prueba #{i}", 4, 5, 3, "Alto", "Oficina Central"
        ])

    if include_invalid_row:
        ws.append([
            "SER-INV-0001", "Software", "Secretaria de Educacion",
            "Grupo TI", "N/A", "N/A", "",  # Nombre vacío -> debe reportar fila y columna
            "N/A", "Fila inválida sin nombre", 3, 3, 3, "Medio", "Sede"
        ])

    if include_duplicate:
        ws.append([
            "SER-TEST-0001", "Infraestructura Tecnologica", "Secretaria de Educacion",
            "Grupo TI", "TRD-TI", "Equipos", "Estacion Sintetica 0001",  # Duplicado intra-lote
            "HP", "Duplicado intencional", 4, 5, 3, "Alto", "Oficina Central"
        ])

    buf = io.BytesIO()
    wb.save(buf)
    wb.close()
    return buf.getvalue()


def test_bulk_upload_500_synthetic_assets_xlsm_no_413_and_persisted(bulk_client):
    """Criterio SCRUM-55: Lote de 500 activos sintéticos se carga sin 413, sin ejecutar macros y persiste en BD."""
    app, client, headers = bulk_client
    content = _build_synthetic_cauca_workbook(num_rows=500)

    res = client.post(
        "/api/activos/bulk-upload",
        data={
            "file": (io.BytesIO(content), "plantilla_sintetica_500.xlsm"),
            "enriquecer_con_ia": "false",
            "dry_run": "false",
        },
        headers=headers,
        content_type="multipart/form-data",
    )
    assert res.status_code == 201, res.data
    body = res.get_json()
    assert body["total_creados"] == 500
    assert body["total_errores"] == 0
    assert body["meta"]["sheet_name"] == "1. ACTIVOS DE INFORMACIÓN"
    assert body["meta"]["macros_executed"] is False

    # Verificar persistencia real y normalización de escala numérica CIA 1-5
    from app.models import Activo
    with app.app_context():
        assert Activo.query.count() == 500
        sample = Activo.query.filter_by(Nombre="Estacion Sintetica 0001").first()
        assert sample is not None
        assert sample.Nivel_Clasificacion_Confidencialidad == "Alto"
        assert sample.Nivel_Clasificacion_Integridad == "Crítico"
        assert sample.Nivel_Clasificacion_Disponibilidad == "Medio"


def test_bulk_upload_reports_invalid_row_column_and_prevents_duplicates(bulk_client):
    """Criterio SCRUM-55: Identifica fila y columna inválida y evita duplicados intra-lote y contra BD."""
    _, client, headers = bulk_client
    content = _build_synthetic_cauca_workbook(num_rows=3, include_invalid_row=True, include_duplicate=True)

    res = client.post(
        "/api/activos/bulk-upload",
        data={
            "file": (io.BytesIO(content), "lote_errores_duplicados.xlsm"),
            "enriquecer_con_ia": "false",
        },
        headers=headers,
        content_type="multipart/form-data",
    )
    assert res.status_code == 201, res.data
    body = res.get_json()
    assert body["total_creados"] == 3
    assert body["total_duplicados"] == 1
    assert body["total_errores"] == 2

    # Verificar reporte fila + columna de la fila inválida
    invalid_errs = [e for e in body["errores"] if "obligatorio" in e.get("error", "").lower()]
    assert len(invalid_errs) == 1
    assert invalid_errs[0]["fila"] == 5
    assert "Columna 7" in invalid_errs[0]["columna"]

    # Re-subir el mismo lote: debe evitar duplicados contra BD
    res2 = client.post(
        "/api/activos/bulk-upload",
        data={
            "file": (io.BytesIO(content), "lote_errores_duplicados.xlsm"),
            "enriquecer_con_ia": "false",
        },
        headers=headers,
        content_type="multipart/form-data",
    )
    assert res2.status_code == 201
    body2 = res2.get_json()
    assert body2["total_creados"] == 0
    assert body2["total_duplicados"] >= 3


def test_bulk_upload_rejects_corrupt_file_with_400(bulk_client):
    """Criterio SCRUM-55: Archivo inválido retorna 400 claro sin error silencioso ni 500."""
    _, client, headers = bulk_client
    res = client.post(
        "/api/activos/bulk-upload",
        data={"file": (io.BytesIO(b"contenido_no_excel_corrupto"), "corrupto.xlsm")},
        headers=headers,
        content_type="multipart/form-data",
    )
    assert res.status_code == 400
    assert "error" in res.get_json()
