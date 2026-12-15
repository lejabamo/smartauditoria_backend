# 2. Ingeniería del Software y Metodología

| Metadato Confluence | Valor |
|---|---|
| **Documento Fuente Canónico** | `docs/ti3/entrega_final/SMARTAUDITORIA_MEMORIA_TECNICA_FINAL.md` |
| **Versión** | `1.0.0-RC` |
| **Fecha de Actualización** | `2026-12-15` |
| **Responsable Técnico** | Ing. Leonardo Javier Bastidas Moreno |
| **Docente Trabajo Integrador III** | Luis Yovany Romo Portilla (Universidad del Valle) |
| **Estado de Publicación Confluence** | Lista para importación *(espacio `smartauditoria.atlassian.net/wiki` responde `HTTP 404` al corte)* |
| **Referencias Jira / GitHub** | `SCRUM-49..61` · `AGENTS.md` |
| **Evidencias Asociadas** | `docs/ti3/avance_2/MATRIZ_TRAZABILIDAD_Y_PRUEBAS_AVANCE2.md` |

---

### 4.1 Enfoque de Ingeniería y Atributos de Calidad

La ingeniería de SmartAuditorIA se sustenta en la articulación pragmática de diez prácticas formales de ingeniería del software, contrastadas contra la evidencia verificable de los repositorios:

1. **Ingeniería de requisitos trazable:** Todos los requisitos de TI3 nacen de fuentes documentales primarias (30 hallazgos de operadores y marco normativo vigente) y se descomponen en épicas, historias de usuario con formato ágil (*Como / Quiero / Para*), criterios de aceptación verificables y Definition of Done (DoD) en Jira Cloud.
2. **Arquitectura orientada a servicios:** Separación estricta de responsabilidades entre presentación (Frontend SPA), lógica de negocio y persistencia transaccional (Backend Flask Core API) e inferencia normativa/vectorial (Motor FastAPI), comunicados exclusivamente por contratos HTTP/JSON versionados.
3. **Desarrollo incremental y vertical:** Priorización de cortes verticales probables extremo a extremo (como la integración viva Flask↔Engine↔BD de `SCRUM-60` y la carga `.xlsm` de `SCRUM-55`) antes que el avance horizontal superficial de pantallas sin respaldo de API.
4. **Diseño guiado por riesgos técnicos y de seguridad:** Los riesgos de mayor criticidad —revocación de sesiones JWT, inyección de *prompts* en IA, ejecución involuntaria de macros `.xlsm` y fallo silencioso entre microservicios— recibieron mitigación arquitectónica prioritaria y pruebas negativas explícitas.
5. **Especificación previa (SDD — *Specification-Driven Development*):** Antes de escribir código en cada bloque de TI3, se definieron contratos de entrada/salida, códigos HTTP esperados (`200`, `201`, `400`, `401`, `403`, `413`), esquema de datos y tablas de decisión (como `riskMatrixDafp.ts`).
6. **Desarrollo guiado por pruebas (TDD):** Cada corrección e incremento del Avance 2 incorpora pruebas automatizadas positivas, negativas y de regresión (`test_auth_session_revocation.py`, `utf8_orthography.test.ts`, `RouteErrorBoundary.test.tsx`, `test_bulk_upload_xlsm_cauca.py`, `dashboard_resilience.test.tsx`, `risk_matrix_dafp.test.ts`, `test_auditorias_crud_rbac_api.py`, `test_vertical_service_integration.py`).
7. **Control de versiones y gestión de cambios con Smart Commits:** Toda modificación en código o documentación aplica ramas aisladas (`feature/ti3-avance2-integracion`) y mensajes normalizados `[SCRUM-XX][HU-YYY] <tipo>(<alcance>): <descripción>`, manteniendo la rama principal y producción protegidas hasta aprobación de Pull Request.
8. **CI/CD y verificación automatizada:** Existen workflows declarados en `.github/workflows/` (`ci.yml`, `pr_title_checker.yml`) y despliegue automatizado de documentación estática en `gh-pages`. En honor a la transparencia técnica, la estabilización completa de los runners remotos de `ci.yml` en GitHub Actions permanece registrada como pendiente explícito en `SCRUM-48`.

#### Requerimientos No Funcionales (RNF) Verificados y Objetivo

| Atributo de Calidad | Especificación Técnica | Mecanismo Implementado / Estado |
|---|---|---|
| **Seguridad** | Contraseñas con `bcrypt`, tokens JWT `HS256` revocables en `sesiones_usuario`, RBAC en 3 roles, `X-API-KEY` entre backend y engine, `PromptSanitizer` y lectura sin macros `.xlsm`. | Implementado y verificado en pruebas unitarias e integración (`SCRUM-52`, `55`, `59`, `60`). |
| **Eficiencia / Latencia** | Respuestas del Motor IA local `< 500 ms` en `p95` y procesamiento de 500 activos sin timeout ni `413`. | Medido: CAG `p95 = 4,94 ms`, RAG `p95 = 340,02 ms`, vertical Engine `18,37 ms`, lote 500 activos OK. |
| **Usabilidad** | Legibilidad UTF-8 sin mojibake, navegación SPA sin pantalla blanca y visualización sin desbordamiento horizontal a `1366×768`. | UTF-8 y `RouteErrorBoundary` en `Testing`; ajuste visual 5×5 a `1366×768` pendiente en `RiskMatrix4x5.tsx`. |
| **Resiliencia / Disponibilidad** | Degradación controlada ante caída del motor IA (`HTTP 200` fallback) y aislamiento de fallos por tarjeta en Dashboard (`Promise.allSettled`). | Verificado en `test_vertical_service_integration.py` (`:19999`) y `dashboard_resilience.test.tsx`. |
| **Portabilidad y Mantenibilidad** | Empaquetamiento en 5 contenedores Docker (`docker-compose.yml`), usuario no-root en Engine, tipado estricto TypeScript (`tsc -b`) y arquitectura modular. | Verificado (`tsc -b && vite build` con `0` errores y `0` warnings). |
