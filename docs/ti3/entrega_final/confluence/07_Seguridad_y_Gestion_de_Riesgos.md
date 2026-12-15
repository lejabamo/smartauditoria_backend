# 7. Seguridad de la Información, Marco Normativo y Gestión de Riesgos

| Metadato Confluence | Valor |
|---|---|
| **Documento Fuente Canónico** | `docs/ti3/entrega_final/SMARTAUDITORIA_MEMORIA_TECNICA_FINAL.md` |
| **Versión** | `1.0.0-RC` |
| **Fecha de Actualización** | `2026-12-15` |
| **Responsable Técnico** | Ing. Leonardo Javier Bastidas Moreno |
| **Docente Trabajo Integrador III** | Luis Yovany Romo Portilla (Universidad del Valle) |
| **Estado de Publicación Confluence** | Lista para importación *(espacio `smartauditoria.atlassian.net/wiki` responde `HTTP 404` al corte)* |
| **Referencias Jira / GitHub** | `SCRUM-52` (`a93c865`), `SCRUM-57` (`f12efb1`), `SCRUM-59` (`b948e0d`) |
| **Evidencias Asociadas** | `diagramas/secuencia_sesiones_rbac.svg`, `riskMatrixDafp.ts`, `decorators.py` |

---

### 9.1 Marco Normativo y de Referencia (Verificado contra Fuentes Oficiales)

Para evitar confusiones jurídicas o técnicas frecuentes en proyectos SGSI, la tabla siguiente clasifica cada referente según su naturaleza —**norma obligatoria colombiana**, **guía metodológica oficial**, **estándar internacional voluntario** o **decisión de implementación**— y verifica su vigencia al cierre de 2026 sin reproducir texto protegido por derechos de autor de las normas ISO:

| Referente Normativo / Técnico | Naturaleza | Vigencia y Alcance Verificado | Aplicación Concreta en SmartAuditorIA |
|---|---|---|---|
| **ISO/IEC 27001:2022** | Estándar internacional | Vigente (3.ª ed., oct. 2022). Establece requisitos del SGSI y ciclo de mejora continua (Cláusulas 4–10). | Estructura los módulos de contexto, activos, riesgos, auditoría interna (Cláusula 9.2) y acciones correctivas (Cláusula 10.2). *No implica certificación institucional automática.* |
| **ISO/IEC 27002:2022** | Estándar internacional (guía de controles) | Vigente (feb. 2022). Reorganiza los controles en **93 controles** bajo 4 temas (Cl. 5 Organizacional, Cl. 6 Personas, Cl. 7 Físico, Cl. 8 Tecnológico). | Fuente taxonómica del catálogo estructurado `iso_27002_2022_catalog.json` (93/93) y de la tabla `controles_seguridad` (Migración 004). |
| **ISO/IEC 27005:2022** | Estándar internacional (gestión de riesgos SI) | Vigente (oct. 2022). Define identificación de riesgos basados en activos/eventos, valoración, tratamiento y aceptación. | Fundamenta la secuencia del Wizard de 8 pasos (activo → amenaza/vulnerabilidad → riesgo inherente → controles → riesgo residual → tratamiento). |
| **ISO 31000:2018** | Estándar internacional (marco general riesgos) | Vigente (2.ª ed., feb. 2018). Principios, marco de referencia y proceso general de gestión del riesgo. | Sustenta el enfoque transversal de apetito, seguimiento, revisión y mejora continua integrado con DAFP. |
| **Resolución MinTIC 500 de 2021** | **Norma obligatoria** (sector público CO) | Vigente como marco base. Adopta el **MSPI** y lineamientos de seguridad digital como habilitador de Gobierno Digital. | Inspira la estructura de seguridad digital pública, inventarios de activos y registro de incidentes. |
| **Resolución MinTIC 2277 de 2025** | **Norma obligatoria** (actualización) | Expedida el **3 de junio de 2025**. Actualiza el Anexo 1 de la Res. 500/2021 alineando el MSPI a **ISO/IEC 27001:2022**, gestión de obsolescencia tecnológica, seguridad en nube e Infraestructuras Críticas Cibernéticas. | Justifica directamente la migración del catálogo de SmartAuditorIA a los 93 controles 2022, la trazabilidad de activos tecnológicos y las salvaguardas de despliegue en contenedores/nube. |
| **Guía DAFP Gestión Integral del Riesgo V7 (2025)** | **Guía metodológica oficial** (DAFP / MIPG) | Vigente (Versión 7, 2025). Incorpora elementos COSO-ERM 2017, SIGRIP, estructura *causa → evento → consecuencia*, riesgos de seguridad de la información, indicadores KRI y caja de herramientas de mapa de riesgos. | Orienta la redacción estructurada de riesgos, la evaluación de diseño/eficacia de controles y la homologación de la matriz 5×5 (`riskMatrixDafp.ts`). |
| **MIPG (Decreto 1499 de 2017)** | **Norma obligatoria** | Vigente. Articula planeación, gestión, control interno y evaluación del desempeño en entidades públicas. | Fundamenta las 8 categorías homologadas del Dashboard y la trazabilidad documental por macroproceso y proceso. |
| **Ley 1581 de 2012** y Decreto 1377 de 2013 | **Norma obligatoria** | Vigente. Régimen general de protección de datos personales (*habeas data*). | Exige clasificación de confidencialidad de activos con datos personales, control RBAC, prohibición de usar datos reales en pruebas y operación local offline del motor IA para evitar fugas. |
| **Ley 1712 de 2014** | **Norma obligatoria** | Vigente. Ley de Transparencia y Derecho de Acceso a la Información Pública Nacional. | Incorporada explícitamente en las columnas 22–25 del ETL (`Clasificación Legal`, `Objeto Legítimo de Excepción`, `Fundamento Legal`, `Excepción Total/Parcial`) y en el parámetro `ley_1712` del Copilot. |
| **Decreto 767 de 2022** *(Política Gobierno Digital)* | **Norma obligatoria** | Vigente. Establece lineamientos generales de la Política de Gobierno Digital en Colombia. | Enmarca el principio de seguridad y privacidad desde el diseño y la interoperabilidad basada en servicios REST. |

---

### 9.3 Gestión de Riesgos, Fórmulas de Cálculo y Contraste Honesto con DAFP V7

El cálculo de riesgo inherente implementado como tabla de decisión canónica compartida en `smartauditoria_frontend/src/utils/riskMatrixDafp.ts` (commit `f12efb1`, `11/11` tests parametrizados) utiliza la escala discreta $P \in \{1, 2, 3, 4, 5\}$ (*Rara vez*, *Improbable*, *Posible*, *Probable*, *Casi seguro*) e impacto $I \in \{1, 2, 3, 4, 5\}$ (*Insignificante*, *Menor*, *Moderado*, *Mayor*, *Catastrófico*), computando la severidad multiplicativa $S = P \times I \in [1, 25]$ y asignando cuatro zonas de decisión:

| Probabilidad ($P$) \ Impacto ($I$) | 1 — Insignificante | 2 — Menor | 3 — Moderado | 4 — Mayor | 5 — Catastrófico |
|---|---:|---:|---:|---:|---:|
| **5 — Casi seguro** | `5` MODERADO | `10` ALTO | `15` ALTO | `20` EXTREMO | `25` EXTREMO |
| **4 — Probable** | `4` BAJO | `8` MODERADO | `12` ALTO | `16` EXTREMO | `20` EXTREMO |
| **3 — Posible** | `3` BAJO | `6` MODERADO | `9` MODERADO | `12` ALTO | `15` ALTO |
| **2 — Improbable** | `2` BAJO | `4` BAJO | `6` MODERADO | `8` MODERADO | `10` ALTO |
| **1 — Rara vez** | `1` BAJO | `2` BAJO | `3` BAJO | `4` BAJO | `5` MODERADO |

* **Reglas de corte implementadas (`classifyDafpRisk5x5`):** `1–4 → BAJO` (Aceptar y monitorear), `5–9 → MODERADO` (Revisar controles y planificar tratamiento), `10–15 → ALTO` (Plan de mitigación prioritario), `16–25 → EXTREMO` (Intervención inmediata y escalamiento directivo).
* **Ejemplo numérico verificable (extraído de `test_vertical_service_integration.py`):** Un activo sintético con alta confidencialidad recibe una valoración inherente $P = 4, I = 3 \Rightarrow S_{\text{inh}} = 12$ (**ALTO**, nivel BD `3`). Tras aplicar controles ISO 27002:2022 sugeridos por el motor (`A.8.11`, `A.5.15`, `A.5.18`, `A.8.2`) con eficacia evaluada como alta, la valoración residual se reduce a $P_{\text{res}} = 2, I_{\text{res}} = 3 \Rightarrow S_{\text{res}} = 6$ (**MODERADO**, nivel BD `2`), quedando trazada la transición `nivel_inherente = 3 → nivel_residual = 2` junto con su plan de tratamiento JSON en `evaluacion_riesgo_activo`.
* **Contraste crítico con la Guía DAFP V7 (honestidad metodológica):** Si bien `riskMatrixDafp.ts` unifica la geometría 5×5 y 4 zonas con umbrales determinísticos claros, **no debe asumirse que una regla multiplicativa genérica $P \times I$ sustituye automáticamente la parametrización completa de la Guía DAFP V7**, la cual contempla tablas diferenciadas de calificación de diseño/ejecución de controles para desplazar cuadrantes en probabilidad e impacto según el tipo de control (preventivo o correctivo), así como la diferenciación por apetito de riesgo de cada entidad. Además, en la interfaz gráfica aún coexiste el componente heredado `RiskMatrix4x5.tsx`, cuya migración completa a `riskMatrixDafp.ts` queda registrada como pendiente explícito de `SCRUM-57`.

---

### 9.4 Seguridad de la Plataforma y Defensa del Componente de IA

| Dominio de Seguridad | Control Implementado en Código | Evidencia / Brecha Abierta |
|---|---|---|
| **Autenticación y Sesiones** | `bcrypt` para contraseñas; JWT `HS256`; validación de `sesiones_usuario.activa` y `fecha_expiracion` en `@require_auth`; aviso de inactividad 14+1 min y sincronización multipestaña. | Verificado (`test_auth_session_revocation.py`, `auth_idle.test.tsx`). Pendiente validación en staging. |
| **Autorización RBAC** | Decoradores `@admin_required`, `@operator_required`, `@consultant_required` aplicados en rutas críticas; bloqueo `HTTP 403` para `CONSULTOR` en mutaciones. | Verificado en `test_auditorias_crud_rbac_api.py` y suite de auth. |
| **Validación de Entradas y ETL** | `marshmallow`, validación de estados permitidos (`400`), límite `MAX_BULK_UPLOAD_BYTES = 50 MB` (`413`), lectura `openpyxl read_only=True` sin ejecución de macros. | Verificado (`test_bulk_upload_xlsm_cauca.py`, `macros_executed=False`). |
| **Seguridad Servicio-a-Servicio** | Middleware `security_barrier` en FastAPI exige `X-API-KEY` válido; rechazo estricto `HTTP 403`. | Verificado en Paso 1 de `test_vertical_service_integration.py`. |
| **Defensa contra Ataques a IA** | `PromptSanitizer` (9 patrones de *jailbreak/prompt injection* → `status = "ATACADO"`), `HardFilter` (*Evidence Lock*) y `Validator` anti-alucinación contra códigos ISO inventados. | Verificado en `benchmark_rag_cag_2026_12_15.json` y `35/35` tests engine. |
| **Secretos, Despliegue y Datos** | Variables de entorno fuera de Git (`.gitignore`), contenedor Engine con usuario no-root (`UID 1000`), prohibición de datos reales en pruebas y retiro del guion privado del repositorio (`1a93970`). | Verificado; pendiente escaneo automatizado de dependencias (`pip-audit` / `npm audit`) en CI remota (`SCRUM-48`). |
