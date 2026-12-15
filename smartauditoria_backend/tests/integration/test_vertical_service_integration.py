"""
test_vertical_service_integration.py — Prueba de integración vertical real entre servicios:
Activo (BD) -> Evaluación de Riesgos -> API Flask -> HTTP -> SmartAuditorIA Engine (FastAPI :18001)
-> Recuperación/Recomendación CAG/ISO 27002 -> Evidencia -> Persistencia en BD -> Fallback Engine Caído.
"""

import json
import os
import subprocess
import sys
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path

import jwt
import pytest
import requests

ROOT_DIR = Path(__file__).resolve().parents[3]
ENGINE_DIR = ROOT_DIR / "smartauditoria_engine"
ENGINE_PYTHON = ENGINE_DIR / ".venv" / "Scripts" / "python.exe"
EVIDENCE_OUT = ROOT_DIR / "docs" / "ti3" / "avance_2" / "evidencias" / "vertical_integration_2026_12_15.json"


class VerticalTestConfig:
    TESTING = True
    SQLALCHEMY_DATABASE_URI = "sqlite:///:memory:"
    SECRET_KEY = "test-secret-key-vertical-integration-2026-32bytes"
    SQLALCHEMY_TRACK_MODIFICATIONS = False


@pytest.fixture(scope="module")
def live_engine_server():
    """Levanta una instancia real de SmartAuditorIA Engine (FastAPI/Uvicorn) en puerto efímero local."""
    port = 18001
    env = os.environ.copy()
    env["PORT"] = str(port)
    env["ENGINE_API_KEY"] = "test_vertical_key_2026"
    python_bin = str(ENGINE_PYTHON) if ENGINE_PYTHON.exists() else sys.executable

    proc = subprocess.Popen(
        [python_bin, "-m", "uvicorn", "app.main:app", "--host", "127.0.0.1", "--port", str(port)],
        cwd=str(ENGINE_DIR),
        env=env,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

    base_url = f"http://127.0.0.1:{port}"
    ready = False
    for _ in range(40):
        try:
            r = requests.get(f"{base_url}/api/v1/health", timeout=1)
            if r.status_code == 200:
                ready = True
                break
        except Exception:
            time.sleep(0.25)

    if not ready:
        proc.terminate()
        pytest.fail(f"No se pudo iniciar SmartAuditorIA Engine en {base_url}")

    yield {"base_url": base_url, "api_v1": f"{base_url}/api/v1", "api_key": "test_vertical_key_2026"}

    proc.terminate()
    try:
        proc.wait(timeout=5)
    except subprocess.TimeoutExpired:
        proc.kill()


@pytest.fixture
def flask_app_and_auth():
    from app import create_app
    from app.models import db, UsuarioSistema, Riesgo, niveles_probabilidad, niveles_impacto, nivelesriesgo
    from app.auth.models import UsuarioAuth, Rol

    app = create_app(VerticalTestConfig)
    with app.app_context():
        db.create_all()

        rol = Rol(nombre_rol="ADMIN", descripcion="Administrador SGSI")
        db.session.add(rol)
        db.session.flush()

        u_sis = UsuarioSistema(
            nombre_completo="Evaluador Integracion SGSI",
            email_institucional="evaluador@sedcauca.gov.co",
            puesto_organizacion="Oficina TI",
            estado_usuario="Activo",
        )
        db.session.add(u_sis)
        db.session.flush()

        user = UsuarioAuth(
            id_usuario_sistema=u_sis.id_usuario,
            username="evaluador_sgsi",
            password_hash="hashed_test_pw",
            id_rol=rol.id_rol,
            activo=True,
        )
        db.session.add(user)

        # Catálogos de matriz DAFP / riesgo para evaluación (ORM + vistas compatibles con esquema MariaDB)
        for idx, (nom, val) in enumerate([
            ("Rara vez", 1), ("Improbable", 2), ("Posible", 3), ("Probable", 4), ("Casi seguro", 5)
        ], start=1):
            db.session.add(niveles_probabilidad(ID_NivelProbabilidad=idx, Nombre=nom, Valor=val))

        for idx, (nom, val) in enumerate([
            ("Insignificante", 1), ("Menor", 2), ("Moderado", 3), ("Mayor", 4), ("Catastrófico", 5)
        ], start=1):
            db.session.add(niveles_impacto(ID_NivelImpacto=idx, Nombre=nom, Valor=val))

        for idx, nom in enumerate(["Bajo", "Medio", "Alto", "Extremo"], start=1):
            db.session.add(nivelesriesgo(ID_NivelRiesgo=idx, Nombre=nom))

        from sqlalchemy import text
        db.session.execute(text(
            "CREATE VIEW IF NOT EXISTS nivelesprobabilidad AS "
            "SELECT ID_NivelProbabilidad, Nombre, Valor AS Valor_Numerico, Descripcion FROM niveles_probabilidad"
        ))
        db.session.execute(text(
            "CREATE VIEW IF NOT EXISTS nivelesimpacto AS "
            "SELECT ID_NivelImpacto, Nombre, Valor AS Valor_Numerico, Descripcion AS Descripcion_Cualitativa FROM niveles_impacto"
        ))

        riesgo = Riesgo(
            Nombre="Acceso no autorizado a base de datos académica",
            Descripcion="Compromiso de credenciales administrativas en servidor MariaDB",
        )
        db.session.add(riesgo)
        db.session.commit()

        payload = {
            "user_id": user.id_usuario_auth,
            "email": "evaluador@sedcauca.gov.co",
            "rol_id": rol.id_rol,
            "exp": datetime.now(timezone.utc) + timedelta(hours=2),
        }
        token = jwt.encode(payload, app.config["SECRET_KEY"], algorithm="HS256")
        headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}

        yield app, app.test_client(), headers, riesgo.ID_Riesgo

        db.session.remove()
        db.drop_all()


def test_vertical_flow_asset_to_engine_to_persistence_and_fallback(live_engine_server, flask_app_and_auth):
    """
    Recorrido vertical completo:
    1. Healthcheck real del Motor IA FastAPI (:18001) + rechazo 403 sin X-API-KEY.
    2. Creación de Activo en Flask Core API -> persistencia BD.
    3. Invocación real Flask /api/copilot/evaluate-risk -> HTTP -> FastAPI Engine.
    4. Invocación real Flask /api/copilot/suggest-controls -> HTTP -> FastAPI Engine (ISO 27002).
    5. Persistencia de Evaluación Inherente + Residual + Tratamiento en BD (/api/evaluacion-riesgos/evaluar).
    6. Verificación de Fallback controlado cuando el Motor IA no está disponible.
    """
    from app.routes import copilot as copilot_route_mod

    app, client, headers, riesgo_id = flask_app_and_auth
    evidence = {
        "execution_timestamp": time.strftime("%Y-%m-%d %H:%M:%S"),
        "engine_endpoint": live_engine_server["api_v1"],
        "steps": [],
    }

    # Apuntar RAGClientV2 del backend hacia el Engine vivo local
    copilot_route_mod.rag_client.base_url = live_engine_server["api_v1"]
    copilot_route_mod.rag_client.api_key = live_engine_server["api_key"]

    # Paso 1: Healthcheck y barrera X-API-KEY del Motor IA
    r_health = requests.get(f"{live_engine_server['api_v1']}/health", timeout=5)
    assert r_health.status_code == 200
    r_unauth = requests.post(
        f"{live_engine_server['api_v1']}/copilot/suggest-controls",
        json={"asset_name": "Test", "asset_type": "Base de Datos"},
        timeout=5,
    )
    assert r_unauth.status_code == 403
    evidence["steps"].append({
        "step": "1. Engine Health & Security Barrier (X-API-KEY)",
        "health_status": r_health.status_code,
        "health_body": r_health.json(),
        "unauthorized_status": r_unauth.status_code,
        "passed": True,
    })

    # Paso 2: Crear Activo sintético en Flask Core API
    t0 = time.perf_counter()
    res_activo = client.post(
        "/api/activos/",
        data=json.dumps({
            "Nombre": "Servidor MariaDB Matrículas Sintético",
            "Descripcion": "Base de datos relacional sintética para validación de integración TI3",
            "Tipo_Activo": "Base de Datos",
            "Nivel_Clasificacion_Confidencialidad": "Alto",
            "Nivel_Clasificacion_Integridad": "Alto",
            "Nivel_Clasificacion_Disponibilidad": "Alto",
            "nivel_criticidad_negocio": "Alto",
            "macroproceso": "Gestión Académica",
            "proceso": "Administración de Matrículas",
        }),
        headers=headers,
    )
    assert res_activo.status_code in (200, 201), res_activo.data
    activo_data = res_activo.get_json()
    activo_id = activo_data.get("ID_Activo") or activo_data.get("id")
    assert activo_id is not None
    evidence["steps"].append({
        "step": "2. Crear Activo en Flask Core API -> BD",
        "http_status": res_activo.status_code,
        "activo_id": activo_id,
        "latency_ms": round((time.perf_counter() - t0) * 1000, 2),
        "passed": True,
    })

    # Paso 3: Evaluar vector de riesgo Flask -> HTTP -> FastAPI Engine
    t1 = time.perf_counter()
    res_eval_ai = client.post(
        "/api/copilot/evaluate-risk",
        data=json.dumps({
            "asset_name": "Servidor MariaDB Matrículas Sintético",
            "asset_type": "Base de Datos",
            "cia_levels": {"confidencialidad": "Alto", "integridad": "Alto", "disponibilidad": "Alto"},
            "criticidad": "Alto",
        }),
        headers=headers,
    )
    assert res_eval_ai.status_code == 200, res_eval_ai.data
    eval_ai_json = res_eval_ai.get_json()
    assert "amenaza_sugerida" in eval_ai_json
    assert "action_chips" in eval_ai_json
    evidence["steps"].append({
        "step": "3. Evaluación Vector de Riesgo (Flask -> HTTP -> Engine FastAPI)",
        "http_status": res_eval_ai.status_code,
        "latency_ms": round((time.perf_counter() - t1) * 1000, 2),
        "amenaza_sugerida": eval_ai_json.get("amenaza_sugerida"),
        "nivel_riesgo_sugerido": eval_ai_json.get("nivel_riesgo_sugerido"),
        "chips_count": len(eval_ai_json.get("action_chips", [])),
        "passed": True,
    })

    # Paso 4: Sugerir Controles ISO 27002:2022 Flask -> HTTP -> FastAPI Engine
    t2 = time.perf_counter()
    res_ctrl_ai = client.post(
        "/api/copilot/suggest-controls",
        data=json.dumps({
            "asset_name": "Servidor MariaDB Matrículas Sintético",
            "asset_type": "Base de Datos",
            "threat": eval_ai_json.get("amenaza_sugerida", "Acceso no autorizado"),
            "vulnerability": eval_ai_json.get("vulnerabilidad_sugerida", "Credenciales débiles"),
            "risk_level": "ALTO",
        }),
        headers=headers,
    )
    assert res_ctrl_ai.status_code == 200, res_ctrl_ai.data
    ctrl_ai_json = res_ctrl_ai.get_json()
    controles = ctrl_ai_json.get("controles_sugeridos", [])
    assert len(controles) >= 3
    assert ctrl_ai_json.get("service_origin") == "smartauditoria_engine_cag", f"Expected live engine response, got fallback: {ctrl_ai_json}"
    control_ids = [c["id"] for c in controles]
    evidence["steps"].append({
        "step": "4. Sugerencia Controles ISO 27002 (Flask -> HTTP -> Engine FastAPI)",
        "http_status": res_ctrl_ai.status_code,
        "latency_ms": round((time.perf_counter() - t2) * 1000, 2),
        "controles_sugeridos": control_ids,
        "confidence": ctrl_ai_json.get("confidence"),
        "passed": True,
    })

    # Paso 5: Persistir evaluación inherente + residual + tratamiento en BD
    t3 = time.perf_counter()
    res_persist = client.post(
        "/api/evaluacion-riesgos/evaluar",
        data=json.dumps({
            "id_riesgo": riesgo_id,
            "id_activo": activo_id,
            "probabilidad_inherente": 4,
            "impacto_inherente": 4,
            "justificacion_inherente": f"Vector sugerido por IA: {eval_ai_json.get('amenaza_sugerida')}",
            "probabilidad_residual": 2,
            "impacto_residual": 3,
            "justificacion_residual": f"Controles ISO aplicados: {', '.join(control_ids)}",
        }),
        headers=headers,
    )
    assert res_persist.status_code == 201, res_persist.data
    persist_json = res_persist.get_json()
    eval_id = persist_json["id"]

    res_trat = client.post(
        "/api/evaluacion-riesgos/guardar-tratamiento",
        data=json.dumps({
            "id_evaluacion": eval_id,
            "tratamiento": {
                "opcion": "Mitigar",
                "responsable": "Líder de Seguridad SGSI",
                "fechaInicio": "2026-12-15",
                "fechaFin": "2027-01-30",
                "presupuesto": "0",
            },
        }),
        headers=headers,
    )
    assert res_trat.status_code in (200, 201), res_trat.data
    evidence["steps"].append({
        "step": "5. Persistencia Evaluación Inherente/Residual y Tratamiento en BD",
        "eval_status": res_persist.status_code,
        "eval_id": eval_id,
        "nivel_inherente": persist_json.get("nivel_riesgo_inherente"),
        "nivel_residual": persist_json.get("nivel_riesgo_residual"),
        "tratamiento_status": res_trat.status_code,
        "latency_ms": round((time.perf_counter() - t3) * 1000, 2),
        "passed": True,
    })

    # Paso 6: Verificar comportamiento ante caída del Motor IA (Fallback controlado)
    copilot_route_mod.rag_client.base_url = "http://127.0.0.1:19999/api/v1"
    t4 = time.perf_counter()
    res_fallback = client.post(
        "/api/copilot/suggest-controls",
        data=json.dumps({
            "asset_name": "Servidor MariaDB Matrículas Sintético",
            "asset_type": "Base de Datos",
            "threat": "Fuga de datos",
        }),
        headers=headers,
    )
    assert res_fallback.status_code == 200
    fb_json = res_fallback.get_json()
    assert len(fb_json.get("controles_sugeridos", [])) >= 3
    evidence["steps"].append({
        "step": "6. Contingencia / Fallback con Engine Inaccesible (Puerto 19999)",
        "http_status": res_fallback.status_code,
        "latency_ms": round((time.perf_counter() - t4) * 1000, 2),
        "fallback_controls": [c["id"] for c in fb_json.get("controles_sugeridos", [])],
        "passed": True,
    })

    EVIDENCE_OUT.parent.mkdir(parents=True, exist_ok=True)
    with open(EVIDENCE_OUT, "w", encoding="utf-8") as f:
        json.dump(evidence, f, indent=2, ensure_ascii=False)
