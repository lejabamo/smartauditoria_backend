# 9. Evidencias de Integración, Seguridad, Pruebas y CI/CD

## 9.1 Pruebas Automatizadas Locales (135/135 Aprobadas — Corte 15/12/2026)

| Repositorio / Capa | Framework | Pruebas Ejecutadas | Resultado | Evidencia Principal |
|---|---|---:|---|---|
| **Backend Core API** | Pytest + SQLite en memoria | **51** | `51 passed` | `test_auth_session_revocation.py`, `test_bulk_upload_xlsm_cauca.py`, `test_auditorias_crud_rbac_api.py`, `test_vertical_service_integration.py` |
| **Motor Inteligente IA** | Pytest + FastAPI TestClient | **35** | `35 passed` | `test_api.py`, `test_pipeline.py`, `test_sanitizer.py`, `test_copilot_asset_assistant.py`, `test_rag_retriever.py` |
| **Frontend SPA** | Vitest + Testing Library + `vite build` | **49** | `49 passed` (0 errores build) | `auth_idle.test.tsx`, `utf8_orthography.test.ts`, `RouteErrorBoundary.test.tsx`, `dashboard_resilience.test.tsx`, `risk_matrix_dafp.test.ts` |
| **Total Local Verificado** | **3 suites independientes** | **135** | **135/135 (100 % local)** | *Nota: pruebas locales en datos sintéticos; no equivalen a CI remota verde ni a validación de operadores.* |

## 9.2 Contraste entre Workflow Configurado y CI/CD Ejecutada Exitosamente

| Repositorio | Workflow `ci.yml` Remoto | Workflow `deploy.yml` Remoto | Mecanismo Real de Despliegue Histórico (TI2 V3.0) |
|---|---|---|---|
| `smartauditoria_frontend` | Configurado; compilación local verificada | **4/5 ejecuciones exitosas** (incluye `9421a34` y `c11814f`) | GitHub Actions `deploy.yml` + `gh-pages` para portal académico |
| `smartauditoria_engine` | **7/7 fallos remotos** (`SCRUM-48` abierto) | **2/4 ejecuciones exitosas** (`bf30f33`, `182a901`) | `deploy.yml` + verificación local en puerto `:18001` |
| `smartauditoria_backend` | **7/7 fallos remotos** (`SCRUM-48` abierto) | **0/4 ejecuciones exitosas** en Actions | Sincronización directa vía scripts SSH en TI2 (`deploy_paso3_soa.py`, `deploy_paso4_mapa.py`); **congelado en TI3** |

## 9.3 Evidencia Empírica del Componente IA (Sin Presentar Metas como Resultados)

* **Benchmark reproducible (`benchmark_rag_cag_2026_12_15.json`, `n = 10` consultas):** RAG ChromaDB (`36/93 = 38,71 %`, `P@3 = 0,1667`, `p50 = 40,27 ms`, `p95 = 340,02 ms`) vs. CAG autónomo local sin Gemini (`93/93 = 100 %`, `P@3 = 0,4333`, `p50 = 1,61 ms`, `p95 = 4,94 ms`).
* **Integración vertical viva (`vertical_integration_2026_12_15.json`):** 6/6 pasos exitosos entre Flask (`:5000`), FastAPI Engine (`:18001`, `18,37 ms` en pytest) y BD (`4,93 ms`), más contingencia ante puerto caído (`:19999` → `HTTP 200`).
* **Defensa de seguridad IA:** Prompt Injection interceptado (`status = "ATACADO"`), *Evidence Lock* ante colección vacía y rechazo OOD (`score = 0,3111 < 0,75`).
* **Capacidades NO completadas:** Cobertura 93/93 en ChromaDB (`SCRUM-46`), evaluación automatizada RAGAS (`SCRUM-47`) e invocación remota de Gemini en benchmark (`has_gemini = False`).
