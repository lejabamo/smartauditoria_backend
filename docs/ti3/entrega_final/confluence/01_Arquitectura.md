# 1. Arquitectura de Software (C4, Stack y Despliegue)

| Metadato Confluence | Valor |
|---|---|
| **Documento Fuente Canónico** | `docs/ti3/entrega_final/SMARTAUDITORIA_MEMORIA_TECNICA_FINAL.md` |
| **Versión** | `1.0.0-RC` |
| **Fecha de Actualización** | `2026-12-15` |
| **Responsable Técnico** | Ing. Leonardo Javier Bastidas Moreno |
| **Docente Trabajo Integrador III** | Luis Yovany Romo Portilla (Universidad del Valle) |
| **Estado de Publicación Confluence** | Lista para importación *(espacio `smartauditoria.atlassian.net/wiki` responde `HTTP 404` al corte)* |
| **Referencias Jira / GitHub** | `SCRUM-49`, `SCRUM-50`, `SCRUM-51`, `SCRUM-48` · Rama `feature/ti3-avance2-integracion` |
| **Evidencias Asociadas** | `diagramas/c4_nivel1_contexto.svg`, `c4_nivel2_contenedores.svg`, `arquitectura_despliegue.svg` |

---

### 4.3 Arquitectura de Software (Modelo C4 y Stack Tecnológico Verificado)

La arquitectura de SmartAuditorIA se documenta siguiendo el **modelo C4 (Contexto, Contenedores y Componentes)**, manteniéndola estrictamente separada de los procesos de negocio (BPMN) y del proceso de desarrollo (Scrum).

#### 4.3.1 Nivel 1 — Contexto del Sistema

La **Figura 2** ilustra las fronteras del sistema SmartAuditorIA V4.0, sus tres perfiles de usuarios activos y sus interacciones con insumos institucionales (plantilla `.xlsm` de 27 cabeceras) y marcos normativos.

![Figura 2. C4 Nivel 1 — Diagrama de Contexto del Sistema SmartAuditorIA](../diagramas/c4_nivel1_contexto.svg)

*Figura 2. Diagrama C4 Nivel 1 (Contexto del Sistema): actores institucionales, frontera de SmartAuditorIA V4.0 e insumos externos.*

#### 4.3.2 Nivel 2 — Contenedores de Software

La **Figura 3** detalla los contenedores tecnológicos verificados contra los repositorios, sus protocolos de comunicación y la frontera de seguridad entre la SPA cliente, el Core API transaccional, el Motor IA y los motores de persistencia relacional y vectorial.

![Figura 3. C4 Nivel 2 — Contenedores de Software Integrados](../diagramas/c4_nivel2_contenedores.svg)

*Figura 3. Diagrama C4 Nivel 2 (Contenedores): desacople de servicios React/Vite, Flask Core API, FastAPI Engine, MariaDB 10.11 y ChromaDB 0.5.3.*

#### 4.3.3 Caracterización Exacta de Tecnologías (Verificada en Repositorios)

| Capa / Contenedor | Tecnología y Versión Exacta Verificada | Archivo Fuente de Verificación | Rol Arquitectónico |
|---|---|---|---|
| **Frontend SPA** | React `19.1.1`, TypeScript `~5.8.3`, Vite `7.1.2`, React Router `7.8.2` | `smartauditoria_frontend/package.json` | Interfaz de usuario modular bajo *Feature-Sliced Design* (`entities/`, `features/`, `pages/`, `shared/`). |
| **UI, Estado y Gráficos** | MUI `@mui/material 7.3.2`, `@mui/x-data-grid 8.11.1`, Tailwind CSS `4.1.13`, TanStack React Query `5.87.1`, Recharts `3.2.1`, Axios `1.11.0`, `xlsx 0.18.5`, `jspdf 3.0.2` | `smartauditoria_frontend/package.json` | Componentes responsivos, gestión de caché asíncrona, tableros KPI y exportación cliente. |
| **Pruebas Frontend** | Vitest `4.1.5`, Testing Library React `16.3.2`, `jsdom 29.1.0`, ESLint `9.33.0` | `smartauditoria_frontend/package.json` | Pruebas unitarias, de componentes y guardianes de ortografía UTF-8 (`49` tests verdes). |
| **Backend Core API** | Python `3.12`, Flask `3.0.0`, Flask-SQLAlchemy `3.1.1`, SQLAlchemy `2.0.44`, Flask-CORS `4.0.0`, Gunicorn `21.2.0` | `smartauditoria_backend/requirements.txt` | API REST transaccional con separación en `routes/`, `application/`, `domain/`, `infrastructure/` y `services/`. |
| **Seguridad y ETL Backend** | PyJWT `2.8.0`, `bcrypt 4.0.1`, `cryptography 41.0.7`, `marshmallow 3.20.1`, `openpyxl 3.1.5`, `PyMySQL 1.1.0` | `smartauditoria_backend/requirements.txt` | Autenticación JWT HS256, revocación en BD, RBAC, validación y parsing seguro `.xlsm`/`.xlsx`. |
| **Motor Inteligente IA** | Python `3.12`, FastAPI `>=0.110.0`, Uvicorn `>=0.27.0`, Pydantic `>=2.6.0`, `pydantic-settings >=2.2.0`, `httpx >=0.27.0` | `smartauditoria_engine/pyproject.toml` | Microservicio de inferencia CAG/Determinístico y pipeline RAG blindado protegido por `X-API-KEY`. |
| **Vector Store e IA** | ChromaDB `0.5.3`, `sentence-transformers >=2.7.0`, `langchain >=0.1.12`, `google-generativeai >=0.8.0` *(opcional)* | `smartauditoria_engine/pyproject.toml` | Almacenamiento vectorial (`chroma.sqlite3`), embeddings locales y conector opcional Gemini 2.0 Flash. |
| **Persistencia y Contenedores** | MariaDB `10.11` (Docker/Producción), SQLite en memoria (Pytest), Docker Compose (`5` servicios) | `docker-compose.yml` | Persistencia relacional transaccional `sgsri_db` y despliegue portable en contenedores aislados. |

#### 4.3.4 Contratos REST Principales y Seguridad JWT / RBAC

El acceso a la API transaccional se controla mediante decoradores composicionales en `smartauditoria_backend/app/auth/decorators.py`: `@require_auth` decodifica el token `Bearer` con algoritmo `HS256`, verifica que el usuario exista y permanezca activo, y consulta la tabla `sesiones_usuario` rechazando con `HTTP 401` (`SESSION_REVOKED` o `SESSION_EXPIRED`) cualquier sesión cerrada o vencida. Sobre esta base se aplican `@admin_required` (`ADMIN`), `@operator_required` (`ADMIN` + `OPERADOR`) y `@consultant_required` (`ADMIN` + `OPERADOR` + `CONSULTOR`).

| Grupo de Endpoints | Rutas REST Verificadas | Seguridad / Rol | Propósito Funcional |
|---|---|---|---|
| **Autenticación y Sesiones** | `POST /api/auth/login`, `POST /api/auth/logout`, `POST /api/auth/refresh-session`, `GET /api/auth/me` | Público en login; `@require_auth` en sesión | Emisión JWT, renovación por actividad, cierre y revocación inmediata en `sesiones_usuario`. |
| **Activos e Ingesta ETL** | `GET/POST /api/activos/`, `GET/PUT/DELETE /api/activos/<id>`, `POST /api/activos/bulk-upload` | `@consultant_required` (lectura); `@operator_required` (escritura) | Gestión del inventario institucional y carga masiva segura `.xlsm`/`.xlsx`/`.csv` hasta 50 MB. |
| **Evaluación de Riesgos** | `GET /api/evaluacion-riesgos/`, `POST /api/evaluacion-riesgos/evaluar`, `POST /api/evaluacion-riesgos/guardar-tratamiento` | `@consultant_required` / `@operator_required` | Persistencia de valoraciones inherente/residual, controles aplicados y planes de tratamiento. |
| **Copilot e Integración IA** | `POST /api/copilot/evaluate-risk`, `POST /api/copilot/suggest-controls`, `POST /api/v1/copilot/*` (Engine) | `@require_auth` (Flask) + `X-API-KEY` (Engine) | Evaluación de vectores de riesgo y sugerencia normativa ISO 27002:2022 con fallback automático. |
| **Auditorías y Reportes** | `GET/POST /api/auditorias/`, `GET/PUT /api/auditorias/<id>`, `GET /api/dashboard/*`, `GET /api/reportes/*` | `@consultant_required` (GET); `@operator_required` (PUT/POST) | Gestión de auditorías con `403` estricto para Consultor, filtros `?estado=&q=`, KPIs y reportes. |

#### 4.3.5 Arquitectura de Despliegue por Ambientes

La **Figura 4** diferencia rigurosamente los tres ambientes del ciclo de vida: el ambiente **local de desarrollo y pruebas** donde corren las 135 pruebas verificadas del Avance 2, la **orquestación Docker Compose** preparada para staging autorizado y el **servidor VPS de producción**, actualmente congelado en la línea base TI2 V3.x conforme a la política de no alterar sistemas productivos sin aprobación previa.

![Figura 4. Arquitectura de Despliegue por Ambientes](../diagramas/arquitectura_despliegue.svg)

*Figura 4. Arquitectura de despliegue diferenciando entorno local verificado (TI3), staging Docker Compose (5 contenedores) y producción VPS (congelado TI2).*

---

### 4.7 Diagramas de Secuencia de Integración

Para validar los contratos entre interfaces reales se documentan gráficamente los dos flujos de mayor complejidad y se especifican de forma trazable las nueve interacciones críticas del sistema:

![Figura 8. Secuencia de Seguridad de Sesiones, Expiración y Revocación en BD](../diagramas/secuencia_sesiones_rbac.svg)

*Figura 8. Diagrama de secuencia de autenticación, control de inactividad (14 min + aviso 60 s), sincronización multipestaña (`BroadcastChannel`) y revocación server-side (`HTTP 401 SESSION_REVOKED`).*

![Figura 9. Secuencia del Recorrido Vertical Completo Flask, BD y FastAPI Engine](../diagramas/secuencia_flujo_vertical.svg)

*Figura 9. Diagrama de secuencia del recorrido vertical verificado en vivo (15/12/2026) entre Flask Core API, Base de Datos Relacional y FastAPI Engine (`:18001`), incluyendo escenario de resiliencia ante caída del motor (`:19999`).*

#### Catálogo de las 9 Secuencias Operativas Verificables en Código

1. **Inicio de sesión, inactividad y revocación (`SCRUM-52`):** `AuthContext.tsx` → `POST /api/auth/login` → inserción en `sesiones_usuario` → monitoreo de eventos DOM (`14 min`) → `IdleTimeoutModal` (`60 s`) → `POST /api/auth/refresh-session` o `POST /api/auth/logout` (`activa = False`) + `BroadcastChannel` → `@require_auth` retorna `HTTP 401 SESSION_REVOKED`.
2. **Importación masiva de activos (`SCRUM-55`):** `POST /api/activos/bulk-upload` (`@operator_required`) → validación `MAX_BULK_UPLOAD_BYTES` (50 MB / `413`) → `openpyxl.load_workbook(..., read_only=True, data_only=True)` → detección hoja `1. ACTIVOS DE INFORMACIÓN` → normalización 27 cabeceras → deduplicación intra-lote y contra `activos` → `db.session.commit()` → reporte JSON con `creados`, `omitidos`, `errores[{fila, columna}]` y `macros_executed=False`.
3. **Evaluación de riesgos guiada (Wizard):** Selección de activo en Paso 0 (bloqueo si no hay activo, `SCRUM-54`) → identificación de vector amenaza/vulnerabilidad → calificación inherente 5×5 (`classifyDafpRisk5x5`) → recomendación y selección de controles ISO → valoración residual → estrategia de tratamiento → confirmación final.
4. **Consulta del motor IA servicio-a-servicio:** Flask `copilot.py` → `RAGClientV2` adjunta cabecera `X-API-KEY` → middleware `security_barrier` en `smartauditoria_engine/app/main.py` valida clave (`403` si falla) → enruta a `app/api/routes/copilot.py`.
5. **Recuperación RAG vectorial blindada:** `RAGPipeline.process()` → `ForensicTracer.start_trace()` → `PromptSanitizer.sanitize()` (`ATACADO` si detecta patrón prohibido) → `HybridRetriever.retrieve(quota=5)` contra ChromaDB → `HardFilter.filter()` (si vacío → *Evidence Lock*) → `Generator.generate()` → `Validator.validate_integrity()` (verificación de códigos `A.X.Y`, umbral `0,8`) → `ForensicTracer.finalize_trace()`.
6. **Recomendación CAG y Motor Determinístico (`SCRUM-60`):** `POST /api/v1/copilot/suggest-controls` → `GeminiCAGService.suggest_controls(..., trd, ley_1712)` → si `has_gemini=True` invoca `gemini-2.0-flash` con catálogo ISO precargado; si `has_gemini=False` o error de red ejecuta `_autonomous_suggest_controls()` sobre los 93 controles → retorna Top-4 controles, *Action Chips* y `service_origin="smartauditoria_engine_cag"`.
7. **Persistencia de evaluación y tratamiento:** `POST /api/evaluacion-riesgos/evaluar` → `INSERT evaluacion_riesgo_activo` (retorna `eval_id`, `nivel_inherente`, `nivel_residual`) → `POST /api/evaluacion-riesgos/guardar-tratamiento` → persiste controles seleccionados y plan de acción JSON (`HTTP 201`, `4,93 ms` medidos).
8. **Auditoría con control RBAC (`SCRUM-59`):** `GET /api/auditorias/<id>` (`@consultant_required`, `200 OK` para los 3 roles) vs. `PUT /api/auditorias/<id>` (`@write_required`, `403 Forbidden` para `CONSULTOR`, validación de estados permitidos retornando `400` ante estado inválido y `200 OK` para `ADMIN`/`OPERADOR`).
9. **Respuesta ante indisponibilidad de servicios:** Si FastAPI Engine no responde (ej. conexión rechazada en `:19999` o timeout), `RAGClientV2` captura la excepción de transporte, registra advertencia y devuelve `HTTP 200` con un conjunto mínimo seguro de controles ISO 27002 (`A.5.15`, `A.8.24`, `A.5.12`) sin interrumpir el Wizard; en el Frontend, `Dashboard.tsx` utiliza `Promise.allSettled` para aislar fallos parciales y ofrece reintento individual por tarjeta.

---
