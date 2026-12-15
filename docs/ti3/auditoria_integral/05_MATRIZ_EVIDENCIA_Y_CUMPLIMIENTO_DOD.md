# 5. Matriz de Evidencia y Cumplimiento de Definition of Done (DoD)

## 5.1 Distinción Rigurosa entre Estado Jira `Done` y Cumplimiento DoD Verificado

| Cohorte del Proyecto | Ítems | SP Únicos | Estado Jira | Clasificación Real de Cumplimiento DoD |
|---|---:|---:|---|---|
| **TI2 Completamente Aceptadas (S1–S7)** | 26 | 136 SP | `Done` | Cumplen evidencia técnica base TI2 en repositorios y despliegue V3.0. |
| **TI2 con Aceptación Parcial Auditada** | 8 | 53 SP | `Done` | `SCRUM-10, 18, 28, 34, 39, 40, 41, 42`: cerradas en TI2 pero con brechas arrastradas a `SCRUM-46..48` y `SCRUM-55..60`. |
| **Backlog Condicionado Post-Retrospectiva (`EP-06`)** | 3 | 18 SP | `1 Ready`, `2 Backlog` | `SCRUM-46` (RAG 93), `SCRUM-47` (RAGAS), `SCRUM-48` (CI/GLPI): **0 SP `Done`**. |
| **TI3 Avance 2 en Validación Técnica (`Testing`)** | 5 | 28 SP | `Testing` | `SCRUM-52..56`: commits y pruebas locales verdes; **pendiente staging y aceptación de operadores**. |
| **TI3 en Revisión Técnica (`Code Review`)** | 3 | 18 SP | `Code Review` | `SCRUM-57, 59, 60`: lógica/API probada en vivo; **pendiente componentes UI y validación operativa**. |
| **TI3 Pendientes de Implementación (`Backlog`)** | 2 | 13 SP | `Backlog` | `SCRUM-58` (Ficha 27 cols) y `SCRUM-61` (Reportes/paginación): **programadas para cierre V4.0**. |
| **Total Historias y Tareas Únicas** | **47** | **266 SP** | **34 Done · 5 Testing · 3 Review · 1 Ready · 4 Backlog** *(+9 Épicas = 56)* | **Velocidad estricta TI3 = 0 SP `Done` al 15/12/2026.** |

## 5.2 Verificación Detallada de Casos Pendientes (`SCRUM-46..48` y `SCRUM-52..61`)

| Clave | HU | SP | Estado Jira | Evidencia Ejecutada (Corte 15/12/2026) | Criterio Faltante para `Done` (DoD) |
|---|---|---:|---|---|---|
| [SCRUM-46](https://smartauditoria.atlassian.net/browse/SCRUM-46) | HU-028 | 5 | Ready | Benchmark 15/12: 36/93 controles (38,71 %) | Pendiente DoD (Ready — condicionado) |
| [SCRUM-47](https://smartauditoria.atlassian.net/browse/SCRUM-47) | HU-029 | 8 | Backlog | Suite RAGAS no implementada | Pendiente DoD (Backlog — condicionado) |
| [SCRUM-48](https://smartauditoria.atlassian.net/browse/SCRUM-48) | HU-030 | 5 | Backlog | Runners remotos ci.yml backend/engine fallidos | Pendiente DoD (Backlog — condicionado) |
| [SCRUM-52](https://smartauditoria.atlassian.net/browse/SCRUM-52) | HU-031 | 5 | Testing | test_auth_session_revocation (1) + auth_idle (2) = 3/3 locales | En Testing TI3 (pendiente staging y operadores) |
| [SCRUM-53](https://smartauditoria.atlassian.net/browse/SCRUM-53) | HU-032 | 5 | Testing | utf8_orthography.test.ts (1) + build Vite limpio | En Testing TI3 (pendiente validación operadores) |
| [SCRUM-54](https://smartauditoria.atlassian.net/browse/SCRUM-54) | HU-033 | 5 | Testing | RouteErrorBoundary.test.tsx (2/2 locales) | En Testing TI3 (pendiente E2E operadores) |
| [SCRUM-55](https://smartauditoria.atlassian.net/browse/SCRUM-55) | HU-034 | 8 | Testing | test_bulk_upload_xlsm_cauca (3) + 6 ETL = 9/9 locales | En Testing TI3 (pendiente barra progreso UI y operadores) |
| [SCRUM-56](https://smartauditoria.atlassian.net/browse/SCRUM-56) | HU-035 | 5 | Testing | dashboard_resilience.test.tsx (2/2 locales) | En Testing TI3 (pendiente conciliación Riesgos.tsx) |
| [SCRUM-57](https://smartauditoria.atlassian.net/browse/SCRUM-57) | HU-036 | 5 | Code Review | risk_matrix_dafp.test.ts (11/11 locales) | En Code Review TI3 (pendiente sustituir RiskMatrix4x5.tsx) |
| [SCRUM-58](https://smartauditoria.atlassian.net/browse/SCRUM-58) | HU-037 | 8 | Backlog | Auditoría 27 cabeceras + 2 tests línea base | Pendiente TI3 (Backlog — 8 SP) |
| [SCRUM-59](https://smartauditoria.atlassian.net/browse/SCRUM-59) | HU-038 | 5 | Code Review | test_auditorias_crud_rbac_api.py (1 integral 200/403/400) | En Code Review TI3 (pendiente modales UI AuditControl) |
| [SCRUM-60](https://smartauditoria.atlassian.net/browse/SCRUM-60) | HU-039 | 8 | Code Review | test_vertical_service_integration (6/6 vivo :18001) + 35 engine | En Code Review TI3 (pendiente bloqueo UI pasos 1–6) |
| [SCRUM-61](https://smartauditoria.atlassian.net/browse/SCRUM-61) | HU-040 | 5 | Backlog | test_reportes_mapa_api.py (3 línea base backend) | Pendiente TI3 (Backlog — 5 SP) |
