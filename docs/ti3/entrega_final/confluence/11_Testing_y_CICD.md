# 11. Estrategia de Testing (135 Pruebas Locales), Trazabilidad y CI/CD

| Metadato Confluence | Valor |
|---|---|
| **Documento Fuente Canónico** | `docs/ti3/entrega_final/SMARTAUDITORIA_MEMORIA_TECNICA_FINAL.md` |
| **Versión** | `1.0.0-RC` |
| **Fecha de Actualización** | `2026-12-15` |
| **Responsable Técnico** | Ing. Leonardo Javier Bastidas Moreno |
| **Docente Trabajo Integrador III** | Luis Yovany Romo Portilla (Universidad del Valle) |
| **Estado de Publicación Confluence** | Lista para importación *(espacio `smartauditoria.atlassian.net/wiki` responde `HTTP 404` al corte)* |
| **Referencias Jira / GitHub** | `SCRUM-52..61`, `SCRUM-48` (`ci.yml` remota pendiente) |
| **Evidencias Asociadas** | `docs/ti3/avance_2/MATRIZ_TRAZABILIDAD_Y_PRUEBAS_AVANCE2.md`, suites Pytest y Vitest |

---

## CAPÍTULO 7. PRUEBAS, VALIDACIÓN Y CALIDAD

### 7.1 Estrategia y Plan de Pruebas (SDD / TDD Multi-Servicio)

La estrategia de aseguramiento de la calidad de SmartAuditorIA combina seis niveles de verificación alineados con la arquitectura orientada a servicios:

1. **Pruebas unitarias de lógica de dominio:** Validan algoritmos puros sin dependencias externas —tabla canónica DAFP V7 (`risk_matrix_dafp.test.ts`, 11 casos parametrizados), sanitización de *prompts* (`PromptSanitizer`), validación anti-alucinación (`Validator`), normalización de cabeceras ETL y cálculo de criticidad CIA.
2. **Pruebas de componentes y guardianes de interfaz (Frontend Vitest):** Verifican el comportamiento real en DOM virtual (`jsdom`) de `IdleTimeoutModal`, `RouteErrorBoundary`, `Dashboard` bajo fallos parciales simulados (`Promise.allSettled`) y el guardián automático `utf8_orthography.test.ts` que escanea archivos fuente contra mojibake.
3. **Pruebas de integración de API y seguridad RBAC (Backend Pytest):** Ejercitan blueprints Flask reales con base de datos transaccional aislada verificando códigos HTTP positivos y negativos (`200`, `201`, `400`, `401 SESSION_REVOKED`, `403 Forbidden` para `CONSULTOR`, `413` por exceso de tamaño en carga `.xlsm`).
4. **Pruebas de contrato e integración vertical viva (Flask ↔ FastAPI ↔ BD):** Levantan una instancia real de FastAPI/Uvicorn (`127.0.0.1:18001`) y validan el intercambio HTTP/JSON con cabecera `X-API-KEY`, verificando explícitamente `service_origin == "smartauditoria_engine_cag"` para impedir que un fallback oculte defectos de contrato, además de validar la degradación controlada apuntando a un puerto inactivo (`:19999`).
5. **Pruebas experimentales del motor IA:** Evaluación cuantitativa de cobertura del corpus, `Precision@3`, `Recall@3`, latencias `p50`/`p95` y tres escenarios adversarios (colección vacía, *prompt injection* y consulta fuera de dominio).
6. **Pruebas funcionales y de aceptación con operadores (Pendiente de cierre TI3):** Validación guiada en staging con la Secretaría de Educación del Cauca a resolución `1366×768` usando datos sintéticos antes de promover la versión `V4.0-TI3`.

### 7.2 Resultados Verificados de Ejecución (Corte 15 de diciembre de 2026)

| Suite / Verificación Ejecutada | Entorno Real | Pruebas Ejecutadas | Aprobadas | Fallidas | Tiempo | Estado |
|---|---|---:|---:|---:|---:|---|
| **Backend Core API** (`smartauditoria_backend/tests`) | Pytest `9.1.0` · Python `3.12` (`.venv`) | **51** | **51** | 0 | `12,03 s` | **Aprobado (Local)** |
| **Motor Inteligente IA** (`smartauditoria_engine/tests`) | Pytest · Python `3.12` (`.venv`) | **35** | **35** | 0 | `7,79 s` | **Aprobado (Local)** |
| **Frontend SPA** (`smartauditoria_frontend/src`, 8 suites) | Vitest `4.1.5` · Node `v24.14.0` | **49** | **49** | 0 | `9,27 s` | **Aprobado (Local)** |
| **Total Pruebas Automatizadas Locales** | **3 repositorios integrados** | **135** | **135** | **0** | **`29,09 s`** | **100 % Local Verde** |
| **Compilación Producción Frontend** | `tsc -b && vite build` (Vite `7.3.1`) | Build completo | OK | 0 err / 0 warn | `24,10 s` | **Limpio** |
| **Integración Vertical Viva** (`test_vertical_service_integration.py`) | Flask + FastAPI `:18001` + BD + `:19999` | 6 pasos | 6/6 | 0 | `3,22 s` | **Verificado en Vivo** |
| **CI Remota en GitHub Actions (`ci.yml`)** | Runners remotos GitHub | — | — | — | — | **Pendiente (`SCRUM-48`)** |

> **Conclusión honesta de calidad:** La línea base local del 15 de diciembre de 2026 demuestra alta solidez técnica en las capas verificadas (`135/135` pruebas verdes, `0` errores de compilación y prueba vertical viva satisfactoria). No obstante, la calidad funcional global del release `V4.0-TI3` **no puede declararse cerrada** hasta habilitar la ejecución verde de `ci.yml` en GitHub Actions, cubrir las pantallas aún en desarrollo (`SCRUM-57` a `SCRUM-61`), medir métricas RAGAS (`SCRUM-47`) y obtener la validación de aceptación de los operadores.

### 7.3 Matriz de Trazabilidad Completa (HU → Criterios → Código/SHA → Pruebas → DoD)

| HU / Jira | SP | Rama y Commit Atómico | Pruebas Automatizadas Vinculadas | Esperado vs. Obtenido Real | Estado Jira | Veredicto DoD |
|---|---:|---|---|---|---|---|
| **HU-031** `SCRUM-52` | 5 | `a93c865` (`AuthContext`, `IdleTimeoutModal`, `decorators.py`) | `test_auth_session_revocation.py` (1), `auth_idle.test.tsx` (2) | Esperado: `401` tras logout y aviso 60 s. Obtenido: `3/3 passed`, `SESSION_REVOKED`. | `Testing` | **NO Done** *(falta staging + operadores)* |
| **HU-032** `SCRUM-53` | 5 | `503b7b8` (11 TSX, `ActivoDetailCard.tsx`) | `utf8_orthography.test.ts` (1), `vite build` | Esperado: 0 mojibake, 0 warnings esbuild. Obtenido: `1 passed`, `0` warnings. | `Testing` | **NO Done** *(falta revisión visual operadores)* |
| **HU-033** `SCRUM-54` | 5 | `b1e84b2` (`RouteErrorBoundary.tsx`, `App.tsx`, `Wizard`) | `RouteErrorBoundary.test.tsx` (2) | Esperado: captura de error por ruta sin pantalla blanca. Obtenido: `2/2 passed`. | `Testing` | **NO Done** *(falta E2E staging)* |
| **HU-034** `SCRUM-55` | 8 | `833c7fd` (`bulk_activos_service.py`, `activos.py`) | `test_bulk_upload_xlsm_cauca.py` (3) + 6 tests ETL | Esperado: 500 activos `.xlsm` sin `413`, `macros_executed=False`, error fila 5/col 7, `400` corrupto. Obtenido: `9/9 passed`. | `Testing` | **NO Done** *(falta barra progreso UI)* |
| **HU-035** `SCRUM-56` | 5 | `63d1816` (`Dashboard.tsx`) | `dashboard_resilience.test.tsx` (2) | Esperado: fallo parcial aislado con `Promise.allSettled`, reintento y 8 categorías. Obtenido: `2/2 passed`. | `Testing` | **NO Done** *(falta conciliación `Riesgos.tsx`)* |
| **HU-036** `SCRUM-57` | 5 | `f12efb1` (`src/utils/riskMatrixDafp.ts`) | `risk_matrix_dafp.test.ts` (11 parametrizados) | Esperado: 25 celdas 5×5 y 4 zonas DAFP V7 + alias. Obtenido: `11/11 passed`. | `Code Review` | **Parcial** *(falta migrar `RiskMatrix4x5.tsx`)* |
| **HU-037** `SCRUM-58` | 8 | Auditoría estructural (27 cols confirmadas) | `test_activos_funcion_publica_api.py` (2, base) | Esperado: estructura 27 cols verificada. Obtenido: línea base verde; UI/BD pendiente. | `Backlog` | **Pendiente** *(Avance 3)* |
| **HU-038** `SCRUM-59` | 5 | `b948e0d` (`app/routes/auditorias.py`) | `test_auditorias_crud_rbac_api.py` (1 integral) | Esperado: GET `200`, PUT `403` Consultor, PUT `200` Admin, `400` estado inválido, filtros. Obtenido: `1/1 passed`. | `Code Review` | **Parcial** *(faltan modales `AuditControl.tsx`)* |
| **HU-039** `SCRUM-60` | 8 | `1d4546c` (`gemini_cag_service.py`, test vertical) | `test_vertical_service_integration.py` (1) + 35 Engine | Esperado: flujo vivo Flask↔Engine↔BD + fallback `:19999`. Obtenido: `36/36 passed` (`18,37 ms`). | `Code Review` | **Parcial** *(falta bloqueo pasos 1–6 y buscador UI)* |
| **HU-040** `SCRUM-61` | 5 | Línea base backend verificada | `test_reportes_mapa_api.py` (3, base) | Esperado: API reportes estable. Obtenido: `3/3 passed`; UI filtros/Recharts pendiente. | `Backlog` | **Pendiente** *(Avance 3)* |

---
