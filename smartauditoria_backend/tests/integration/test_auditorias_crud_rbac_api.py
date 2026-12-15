"""
test_auditorias_crud_rbac_api.py — Pruebas de integración TDD para SCRUM-59 / HU-038:
GET/PUT /api/auditorias/<id> con control RBAC (ADMIN/OPERADOR escriben; CONSULTOR solo lee -> 403 en PUT),
filtros por estado/texto y validación de estados.
"""

import json
from datetime import datetime, timedelta, timezone

import jwt
import pytest


from tests.mariadb_test_helper import (
    build_mariadb_test_config,
    reset_mariadb_test_schema,
    teardown_mariadb_test_schema,
)

AuditRBACConfig = build_mariadb_test_config("test-secret-key-auditorias-rbac-2026-32b")


@pytest.fixture
def audit_ctx():
    from app import create_app
    from app.models import db, UsuarioSistema
    from app.auth.models import UsuarioAuth, Rol

    app = create_app(AuditRBACConfig)
    with app.app_context():
        reset_mariadb_test_schema(db)
        rol_admin = Rol(nombre_rol="ADMIN", descripcion="Admin")
        rol_consultor = Rol(nombre_rol="CONSULTOR", descripcion="Solo lectura")
        db.session.add_all([rol_admin, rol_consultor])
        db.session.flush()

        u1 = UsuarioSistema(nombre_completo="Admin Audit", email_institucional="admin.audit@sedcauca.gov.co", estado_usuario="Activo")
        u2 = UsuarioSistema(nombre_completo="Consultor Audit", email_institucional="cons.audit@sedcauca.gov.co", estado_usuario="Activo")
        db.session.add_all([u1, u2])
        db.session.flush()

        auth_admin = UsuarioAuth(id_usuario_sistema=u1.id_usuario, username="admin_aud", password_hash="h", id_rol=rol_admin.id_rol, activo=True)
        auth_cons = UsuarioAuth(id_usuario_sistema=u2.id_usuario, username="cons_aud", password_hash="h", id_rol=rol_consultor.id_rol, activo=True)
        db.session.add_all([auth_admin, auth_cons])
        db.session.commit()

        def make_headers(user, rol):
            tok = jwt.encode(
                {"user_id": user.id_usuario_auth, "rol_id": rol.id_rol, "exp": datetime.now(timezone.utc) + timedelta(hours=2)},
                app.config["SECRET_KEY"],
                algorithm="HS256",
            )
            return {"Authorization": f"Bearer {tok}", "Content-Type": "application/json"}

        yield app.test_client(), make_headers(auth_admin, rol_admin), make_headers(auth_cons, rol_consultor)
        teardown_mariadb_test_schema(db)


def test_auditoria_get_put_rbac_and_filters(audit_ctx):
    client, admin_h, consultor_h = audit_ctx

    # 1. Crear auditoría
    r_create = client.post(
        "/api/auditorias/",
        data=json.dumps({
            "titulo": "Auditoría SGSI Secretaría Cauca",
            "descripcion": "Revisión de controles ISO 27002:2022",
            "estado": "Planificada",
        }),
        headers=admin_h,
    )
    assert r_create.status_code == 201
    aud_id = r_create.get_json()["id_auditoria"]

    # 2. CONSULTOR puede consultar detalle (GET -> 200)
    r_get = client.get(f"/api/auditorias/{aud_id}", headers=consultor_h)
    assert r_get.status_code == 200
    assert r_get.get_json()["titulo"] == "Auditoría SGSI Secretaría Cauca"
    assert "hallazgos" in r_get.get_json()

    # 3. CONSULTOR no puede editar (PUT -> 403 Forbidden)
    r_forbid = client.put(
        f"/api/auditorias/{aud_id}",
        data=json.dumps({"estado": "En curso"}),
        headers=consultor_h,
    )
    assert r_forbid.status_code == 403

    # 4. ADMIN puede editar y registrar campos actualizados (PUT -> 200)
    r_upd = client.put(
        f"/api/auditorias/{aud_id}",
        data=json.dumps({"estado": "En curso", "titulo": "Auditoría SGSI Actualizada"}),
        headers=admin_h,
    )
    assert r_upd.status_code == 200
    upd_json = r_upd.get_json()
    assert upd_json["estado"] == "En curso"
    assert "estado" in upd_json["campos_actualizados"]
    assert upd_json["actualizado_por"] == "admin_aud"

    # 5. Estado inválido retorna 400
    r_bad = client.put(f"/api/auditorias/{aud_id}", data=json.dumps({"estado": "INVALIDO"}), headers=admin_h)
    assert r_bad.status_code == 400

    # 6. Filtro por estado y texto en listado
    r_filter = client.get("/api/auditorias/?estado=En+curso&q=Actualizada", headers=consultor_h)
    assert r_filter.status_code == 200
    assert len(r_filter.get_json()) == 1
