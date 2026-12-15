# SmartAuditorIA V4.0 — Arquitectura de Servicios Integrados, Procesos Funcionales y Contratos API
**Trabajo Integrador 3 — Segundo Avance (Semana 6)**  
**Fecha de corte:** 15 de diciembre de 2026  
**Programa:** Maestría en Computación para el Desarrollo de Aplicaciones Inteligentes — Universidad del Valle

---

## 1. Arquitectura de Software C4 (Estado Actual Verificado — AS-IS)

La arquitectura técnica se mantiene separada de los procesos de negocio (BPMN) y del proceso de gestión ágil (Scrum).

### Nivel 1 — Diagrama de Contexto del Sistema

![C4 Nivel 1 — Diagrama de Contexto SmartAuditorIA](diagramas/c4_nivel1_contexto.svg)

<details>
<summary>Ver fuente editable Mermaid (C4 Nivel 1)</summary>

```mermaid
graph TD
    Op["Operador / Evaluador SGSI<br/>(Secretaría de Educación del Cauca)"]
    Aud["Auditor SGSI / Control Interno"]
    Adm["Administrador del Sistema"]
    Sys["SmartAuditorIA SGSI (V4.0)<br/>Plataforma de Activos, Riesgos y Auditoría TI"]
    Plantilla["Plantilla Institucional .xlsm<br/>(27 columnas reales Cauca)"]
    Normas["Marco Normativo<br/>ISO/IEC 27001/27002:2022, ISO 27005, DAFP V7"]

    Op -->|Registra activos y evalúa riesgos| Sys
    Aud -->|Consulta informes, SoA y auditorías| Sys
    Adm -->|Gestiona usuarios RBAC y configuración| Sys
    Sys -->|Importa sin ejecutar macros| Plantilla
    Sys -->|Aplica controles y matriz de decisión| Normas
```

</details>

### Nivel 2 — Diagrama de Contenedores de Servicios

![C4 Nivel 2 — Contenedores de Software Integrados](diagramas/c4_nivel2_contenedores.svg)

<details>
<summary>Ver fuente editable Mermaid (C4 Nivel 2)</summary>

```mermaid
graph TB
    subgraph Cliente["Navegador Web"]
        SPA["Frontend SPA<br/>React 18 + TypeScript + Vite 7<br/>AuthContext, Dashboard, Wizard, Activos"]
    end

    subgraph Servicios["Servicios SmartAuditorIA"]
        Proxy["Reverse Proxy / HTTPS<br/>Nginx :443"]
        API["Backend Core API<br/>Python 3.12 / Flask / SQLAlchemy :5000<br/>RBAC JWT, ETL openpyxl, Evaluaciones, Auditorías"]
        Engine["Motor Inteligente IA<br/>Python 3.12 / FastAPI / Uvicorn :8001<br/>Middleware X-API-KEY, GeminiCAGService, RAGPipeline"]
        VDB[("ChromaDB Vector Store<br/>chroma.sqlite3 / colección 'langchain'<br/>85 chunks ISO 27001/27002")]
        DB[("Base de Datos Relacional<br/>MariaDB 10.11 :3306 / SQLite en tests<br/>activos, riesgos, evaluaciones, sesiones, auditorias")]
    end

    SPA -->|HTTPS / REST JSON + Bearer JWT| Proxy
    Proxy -->|/api/*| API
    API -->|SQLAlchemy ORM & SQL| DB
    API -->|HTTP JSON + X-API-KEY<br/>RAGClientV2 con Fallback| Engine
    Engine -->|Búsqueda vectorial coseno| VDB
    Engine -.->|Opcional si GEMINI_API_KEY activa| LLM["Google Gemini 2.0 Flash<br/>(Desactivado en pruebas locales; modo autónomo activo)"]
```

</details>

---

## 2. Diagramas de Secuencia de Integración Verificados

### 2.1 Recorrido Vertical Completo (Probado en Vivo el 15/12/2026)

Verificado mediante `smartauditoria_backend/tests/integration/test_vertical_service_integration.py` (commit `1d4546c`, evidencia en `evidencias/vertical_integration_2026_12_15.json`):

![Secuencia 2.1 — Recorrido Vertical Flask, BD y FastAPI Engine](diagramas/secuencia_flujo_vertical.svg)

<details>
<summary>Ver fuente editable Mermaid (Secuencia 2.1)</summary>

```mermaid
sequenceDiagram
    participant UI as Cliente / Test Integración
    participant Flask as Flask Core API (:5000)
    participant DB as Base de Datos Relacional
    participant Eng as FastAPI Engine (:18001)

    UI->>Flask: POST /api/activos/ (JWT Bearer)
    Flask->>DB: INSERT activo sintético (CID + TRD)
    DB-->>Flask: ID_Activo = 1 (5.90 ms)
    Flask-->>UI: 201 Created

    UI->>Flask: POST /api/copilot/evaluate-risk
    Flask->>Eng: POST /api/v1/copilot/evaluate-risk (X-API-KEY)
    Eng-->>Flask: 200 OK — amenaza_sugerida, nivel ALTO, 4 chips (11.18 ms)
    Flask-->>UI: 200 OK

    UI->>Flask: POST /api/copilot/suggest-controls (trd, ley_1712)
    Flask->>Eng: POST /api/v1/copilot/suggest-controls (X-API-KEY)
    Eng-->>Flask: 200 OK — A.8.11, A.5.15, A.5.18, A.8.2 (18.37 ms, service_origin=smartauditoria_engine_cag)
    Flask-->>UI: 200 OK

    UI->>Flask: POST /api/evaluacion-riesgos/evaluar + /guardar-tratamiento
    Flask->>DB: INSERT evaluacion_riesgo_activo + JSON tratamiento (5.25 ms)
    DB-->>Flask: eval_id = 1 (Inherente=3, Residual=2)
    Flask-->>UI: 201 Created

    Note over Flask,Eng: Prueba de Resiliencia (Engine inaccesible :19999)
    UI->>Flask: POST /api/copilot/suggest-controls
    Flask-xEng: Connection refused
    Flask-->>UI: 200 OK (Fallback local controlado: A.5.15, A.8.24, A.5.12)
```

</details>

### 2.2 Secuencia de Seguridad de Sesiones (`SCRUM-52` / `HU-031`)

![Secuencia 2.2 — Seguridad de Sesiones y Revocación BD](diagramas/secuencia_sesiones_rbac.svg)

<details>
<summary>Ver fuente editable Mermaid (Secuencia 2.2)</summary>

```mermaid
sequenceDiagram
    participant Op as Operador (Navegador)
    participant Auth as AuthContext + IdleTimeoutModal
    participant Tab as Otras Pestañas (BroadcastChannel)
    participant API as Flask @require_auth
    participant DB as Tabla sesiones_usuario

    Op->>Auth: 14 min sin eventos DOM (click/keydown/mousemove)
    Auth-->>Op: Abre modal con cuenta regresiva 60 s
    alt Usuario confirma continuar
        Auth->>API: POST /api/auth/refresh-session
        API->>DB: Extiende fecha_expiracion
        API-->>Auth: 200 OK + nuevo token
    else Expiración o cierre voluntario
        Auth->>API: POST /api/auth/logout
        API->>DB: UPDATE SesionUsuario SET activa = False
        Auth->>Tab: BroadcastChannel("smartauditoria_auth") -> LOGOUT
        Op->>API: Request posterior con token revocado
        API->>DB: Verifica SesionUsuario.activa == True
        API-->>Op: 401 Unauthorized (SESSION_REVOKED)
    end
```

</details>

---

## 3. Proceso Funcional del Aplicativo (AS-IS vs. TO-BE)

El modelo formal del proceso operativo SGSI en formato BPMN 2.0 validable se conserva en [`../avance_1/proceso_sgsi_operativo.bpmn`](../avance_1/proceso_sgsi_operativo.bpmn). A continuación se distingue estrictamente qué opera hoy en código (**AS-IS**) y qué permanece como objetivo (**TO-BE**):

| Etapa Funcional del SGSI | Estado Real Implementado (AS-IS verificado 15/12/2026) | Meta Objetivo (TO-BE — Avance 3 / Cierre V4.0) |
|---|---|---|
| **1. Acceso y Sesión** | JWT + RBAC (`ADMIN`, `OPERADOR`, `CONSULTOR`) + revocación server-side y modal 15 min verificados en pruebas locales (`SCRUM-52`, `Testing`). | Despliegue en staging/VPS y validación multi-navegador con operadores. |
| **2. Carga Masiva de Activos (ETL)** | Parser `BulkActivosService` soporta `.xlsx`/`.xlsm` multi-hoja sin macros (`read_only=True, data_only=True`), detecta `1. ACTIVOS DE INFORMACIÓN` y 27 cabeceras Cauca, valida 50 MB, reporta `{fila, columna, error}` y bloquea duplicados (`SCRUM-55`, `Testing`, probado con 500 activos sintéticos). | Barra de progreso incremental por lotes en la vista `Activos.tsx` y aceptación con operadores. |
| **3. Inventario y Ficha de Activos** | CRUD de activos con atributos Función Pública V7 y Ley 1712 (`test_activos_funcion_publica_api.py`). | Incorporar en UI las 27 columnas exactas verificadas en plantilla Cauca, `<Autocomplete>` de responsables y botón directo "Evaluar Activo" (`SCRUM-58`, `Backlog`). |
| **4. Monitoreo Dashboard y Matriz** | `Dashboard.tsx` desacoplado con `Promise.allSettled`, reintentos individuales y 8 categorías homologadas (`SCRUM-56`, `Testing`). Tabla canónica `riskMatrixDafp.ts` 5×5 probada (`SCRUM-57`, `Code Review`). | Reemplazar completamente el render heredado `RiskMatrix4x5.tsx` (20 celdas) por grilla 5×5 responsiva a 1366×768 (`SCRUM-57`). |
| **5. Evaluación de Riesgos (Wizard 8 Pasos) + IA** | Stepper de 8 pasos con `RouteErrorBoundary`, `getEvaluacionEstado` puro, bloqueo Paso 0 (`SCRUM-54`, `Testing`) e integración HTTP verificada Flask ↔ FastAPI Engine (`SCRUM-60`, `Code Review`). | Bloqueo estricto pasos 1–6, buscador por `Nombre`, eliminación de auto-scroll y persistencia atómica integral (`SCRUM-60`). Flujo formal de aprobación por Custodio. |
| **6. Auditorías y Reportes** | Endpoints `GET/PUT /api/auditorias/<id>` con RBAC (`CONSULTOR` → 403) y filtros (`SCRUM-59`, `Code Review`). SoA de 93 controles operativa. | Modales UI Ver Detalle / Editar + bitácora persistente (`SCRUM-59`), paginación y gráficas con porcentajes sin recorte (`SCRUM-61`, `Backlog`). |

---

## 4. Flujo ETL de Activos y Contratos API Principales

### 4.1 Flujo ETL Institucional (`SCRUM-55` / `HU-034`)
1. **Validación de entrada (`POST /api/activos/bulk-upload`):** Verifica tamaño máximo `50 MB` (`HTTP 413` si se excede) y formato `.xlsx`, `.xlsm`, `.csv`.
2. **Lectura segura sin macros:** `openpyxl.load_workbook(BytesIO, read_only=True, data_only=True)` garantiza que ningún código VBA se ejecute.
3. **Detección estructural:** Selecciona automáticamente la hoja `1. ACTIVOS DE INFORMACIÓN` (aunque `INSTRUCCIONES` esté activa) y detecta la fila de cabeceras (27 columnas reales confirmadas en la plantilla de la Gobernación del Cauca).
4. **Normalización y validación:** Limpia espacios/saltos de línea, normaliza escala CIA numérica `1–5` (`1-2→Bajo`, `3→Medio`, `4→Alto`, `5→Crítico`), y registra errores con `{fila, columna, error}` sin abortar el lote válido.
5. **Anti-duplicados y persistencia:** Compara `(Nombre, identificador_trd)` normalizados intra-lote y contra BD existente, omitiendo duplicados y reportándolos en `total_duplicados` y `errores`. Conserva 100% de los datos cuando `enriquecer_con_ia=false` o si el motor IA falla.

### 4.2 Hallazgo Real de Modelo de Datos (Deuda Técnica Detectada Hoy)
Durante la prueba de integración vertical (`test_vertical_service_integration.py`) se comprobó una discrepancia real entre el esquema ORM (`smartauditoria_backend/app/models.py`) y las consultas SQL crudas (`smartauditoria_backend/app/routes/evaluacion_riesgos.py`):
* En `models.py`: tablas `niveles_probabilidad` y `niveles_impacto` con columna `Valor`.
* En `evaluacion_riesgos.py` (líneas 153, 169, 243, 244): SQL directo contra `nivelesprobabilidad` y `nivelesimpacto` con columna `Valor_Numerico` (esquema heredado en MariaDB).
* **Decisión técnica:** No modificar tablas de producción hoy; se documenta como hallazgo de deuda técnica a unificar mediante migración Alembic controlada antes de liberar `V4.0`.

### 4.3 Contratos API Verificados en Pruebas Automatizadas
| Endpoint | Método | Seguridad | Respuesta Verificada | Prueba Asociada |
|---|---|---|---|---|
| `/api/auth/logout` y rutas protegidas | `POST`/`GET` | `@require_auth` | `401 SESSION_REVOKED` tras logout | `test_auth_session_revocation.py` |
| `/api/activos/bulk-upload` | `POST` | `@write_required` | `201` (500 activos), `400` (corrupto), `413` (>50MB) | `test_bulk_upload_xlsm_cauca.py` |
| `/api/copilot/evaluate-risk` | `POST` | `@require_auth` + `X-API-KEY` | `200` JSON vector riesgo + 4 chips | `test_vertical_service_integration.py` |
| `/api/copilot/suggest-controls` | `POST` | `@require_auth` + `X-API-KEY` | `200` controles ISO 27002 (`service_origin=smartauditoria_engine_cag`) | `test_vertical_service_integration.py` |
| `/api/evaluacion-riesgos/evaluar` | `POST` | `@write_required` | `201` cálculo inherente + residual | `test_vertical_service_integration.py` |
| `/api/auditorias/<id>` | `GET`/`PUT` | `@consultant_required` / `@write_required` | `200` detalle+hallazgos; `403` para `CONSULTOR` en `PUT` | `test_auditorias_crud_rbac_api.py` |
| `/api/auditorias/soa` | `GET`/`PUT` | `@require_auth` | `200` 93 controles ISO 27002 | `test_soa_api.py` |
| `/api/v1/health` (Engine) | `GET` | Bypass healthcheck | `200 {"status":"ok","engine":"RAG-Certified"}` | `test_vertical_service_integration.py` |
