"""
test_dashboard_and_perf_regression.py — Pruebas de regresión sobre MariaDB 10.11 para:
1. GET /api/dashboard/sistemas-info/resumen sin HTTP 500 ni fuga de traza SQL.
2. GET /api/dashboard/stats calculando riesgos_mitigados reales.
3. GET /api/dashboard/matriz-riesgos alineado con la matriz canónica DAFP V7 5x5
   (suma de celdas == total de activos evaluados).
4. Eliminación de consultas N+1 en GET /api/usuarios/ y GET /api/reportes/mapa-riesgos-dafp.
"""
from datetime import datetime, timedelta, timezone
import jwt
import pytest
from sqlalchemy import event

from tests.mariadb_test_helper import (
    build_mariadb_test_config,
    reset_mariadb_test_schema,
    teardown_mariadb_test_schema,
)

RegConfig = build_mariadb_test_config("test-secret-dashboard-perf-2026-32bytes")


@pytest.fixture
def reg_ctx():
    from app import create_app
    from app.models import (
        db,
        Activo,
        Riesgo,
        UsuarioSistema,
        evaluacion_riesgo_activo,
        niveles_probabilidad,
        niveles_impacto,
        nivelesriesgo,
    )
    from app.auth.models import UsuarioAuth, Rol

    app = create_app(RegConfig)
    with app.app_context():
        reset_mariadb_test_schema(db)

        rol = Rol(nombre_rol="ADMIN", descripcion="Admin")
        db.session.add(rol)
        db.session.flush()

        # Crear 8 usuarios sintéticos para validar ausencia de N+1 en /api/usuarios/
        first_auth = None
        for idx in range(1, 9):
            u_sis = UsuarioSistema(
                nombre_completo=f"Usuario Perf {idx}",
                email_institucional=f"perf{idx}@test.local",
                puesto_organizacion="TI",
                estado_usuario="Activo",
            )
            db.session.add(u_sis)
            db.session.flush()
            u_auth = UsuarioAuth(
                id_usuario_sistema=u_sis.id_usuario,
                username=f"perf{idx}@test.local",
                password_hash="hash",
                id_rol=rol.id_rol,
                activo=True,
            )
            db.session.add(u_auth)
            db.session.flush()
            if first_auth is None:
                first_auth = u_auth

        for idx, (nom, val) in enumerate([
            ("Rara vez", 1), ("Improbable", 2), ("Posible", 3), ("Probable", 4), ("Casi seguro", 5)
        ], 1):
            db.session.add(niveles_probabilidad(ID_NivelProbabilidad=idx, Nombre=nom, Valor=val))
        for idx, (nom, val) in enumerate([
            ("Insignificante", 1), ("Menor", 2), ("Moderado", 3), ("Mayor", 4), ("Catastrófico", 5)
        ], 1):
            db.session.add(niveles_impacto(ID_NivelImpacto=idx, Nombre=nom, Valor=val))
        for idx, nom in enumerate(["Bajo", "Medio", "Alto", "Extremo"], 1):
            db.session.add(nivelesriesgo(ID_NivelRiesgo=idx, Nombre=nom))

        riesgo = Riesgo(Nombre="Riesgo Sintético DAFP", Descripcion="Prueba 5x5")
        db.session.add(riesgo)
        db.session.flush()

        # 3 activos evaluados en distintas celdas DAFP 5x5 (incluyendo Probable/Catastrófico e Improbable/Moderado)
        specs = [(4, 5, 4, 2, 3, 2), (5, 5, 4, 4, 4, 3), (3, 4, 3, 1, 2, 1)]
        for i, (pi, ii, nri, pr, ir, nrr) in enumerate(specs, 1):
            act = Activo(
                Nombre=f"Activo DAFP {i}",
                Tipo_Activo="Bases de Datos",
                nivel_criticidad_negocio="Alto",
                oficina_responsable="Oficina TI",
            )
            db.session.add(act)
            db.session.flush()
            ev = evaluacion_riesgo_activo(
                ID_Activo=act.ID_Activo,
                ID_Riesgo=riesgo.ID_Riesgo,
                id_nivel_probabilidad_inherente=pi,
                id_nivel_impacto_inherente=ii,
                id_nivel_riesgo_inherente_calculado=nri,
                id_nivel_probabilidad_residual=pr,
                id_nivel_impacto_residual=ir,
                id_nivel_riesgo_residual_calculado=nrr,
                justificacion_evaluacion_residual='Res|TRATAMIENTO:{"opcion":"Mitigar"}',
            )
            db.session.add(ev)
        db.session.commit()

        token = jwt.encode(
            {
                "user_id": first_auth.id_usuario_auth,
                "rol_id": rol.id_rol,
                "exp": datetime.now(timezone.utc) + timedelta(hours=1),
            },
            app.config["SECRET_KEY"],
            algorithm="HS256",
        )
        headers = {"Authorization": f"Bearer {token}"}
        yield app, app.test_client(), headers
        teardown_mariadb_test_schema(db)


def test_dashboard_sistemas_info_resumen_no_500_and_mitigados_and_matrix_5x5(reg_ctx):
    app, client, headers = reg_ctx

    # 1. /api/dashboard/sistemas-info/resumen nunca devuelve 500 ni traza SQL
    for by in ("criticidad", "secretaria"):
        r = client.get(f"/api/dashboard/sistemas-info/resumen?by={by}", headers=headers)
        assert r.status_code == 200, r.data
        body = r.get_json()
        assert body["by"] == by
        assert isinstance(body["data"], dict)
        assert sum(body["data"].values()) == 3

    # 2. /api/dashboard/stats devuelve riesgos_mitigados reales (>0)
    r_stats = client.get("/api/dashboard/stats", headers=headers)
    assert r_stats.status_code == 200
    stats = r_stats.get_json()
    assert stats["riesgos_mitigados"] == 3

    # 3. /api/dashboard/matriz-riesgos 5x5 DAFP V7 suma de celdas == 3 activos evaluados
    r_mat = client.get("/api/dashboard/matriz-riesgos", headers=headers)
    assert r_mat.status_code == 200
    mat = r_mat.get_json()
    assert len(mat["matriz"]) == 5
    assert all(len(row) == 5 for row in mat["matriz"])
    assert mat["probabilidades"] == ["Casi seguro", "Probable", "Posible", "Improbable", "Rara vez"]
    assert mat["impactos"] == ["Insignificante", "Menor", "Moderado", "Mayor", "Catastrófico"]
    assert mat["estadisticas"]["total"] == 3
    assert mat["estadisticas"]["suma_celdas"] == 3
    # Verificar celda Probable(idx 1) x Mayor(idx 3) -> 1 activo (eval 2: pr=4, ir=4)
    assert mat["matriz"][1][3]["cantidad"] == 1
    assert mat["matriz"][1][3]["nivel"] == "EXTREMO"


def test_usuarios_and_mapa_dafp_no_n_plus_1(reg_ctx):
    from app.models import db

    app, client, headers = reg_ctx
    sql_count = []

    def count_sql(conn, cursor, statement, parameters, context, executemany):
        sql_count.append(statement)

    event.listen(db.engine, "before_cursor_execute", count_sql)
    try:
        # 8 usuarios deben requerir O(1) queries (<= 5 contando auth), nunca 1+2N (~19)
        sql_count.clear()
        r_u = client.get("/api/usuarios/", headers=headers)
        assert r_u.status_code == 200
        assert len(r_u.get_json()) == 8
        assert len(sql_count) <= 5, f"N+1 detectado en /api/usuarios/: {len(sql_count)} queries"

        # Mapa DAFP con 3 evaluaciones debe cargar controles en bloque (O(1))
        sql_count.clear()
        r_m = client.get("/api/reportes/mapa-riesgos-dafp", headers=headers)
        assert r_m.status_code == 200
        assert len(sql_count) <= 9, f"Posible N+1 en /api/reportes/mapa-riesgos-dafp: {len(sql_count)} queries"
    finally:
        event.remove(db.engine, "before_cursor_execute", count_sql)
