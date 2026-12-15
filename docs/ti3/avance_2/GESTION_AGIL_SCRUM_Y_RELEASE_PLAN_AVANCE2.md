# SmartAuditorIA V4.0 — Gestión Ágil Scrum, Regularización y Release Plan Actualizado
**Trabajo Integrador 3 — Segundo Avance (Semana 6)**  
**Fecha de corte y verificación Jira:** 15 de diciembre de 2026 (posterior a regularización administrativa de las 11:38 COT)  
**Tablero Jira Cloud:** [https://smartauditoria.atlassian.net/jira/software/projects/SCRUM/boards/1](https://smartauditoria.atlassian.net/jira/software/projects/SCRUM/boards/1)

---

## 1. Transparencia y Regularización del Estado Real de Sprints en Jira Cloud

Con rigor metodológico —**distinguiendo estrictamente la planificación original de la ejecución administrativa efectiva y sin alterar fechas históricas ni simular ceremonias no ocurridas**— se documenta el estado real verificado en la API de Jira Cloud el **15 de diciembre de 2026** (tras la regularización formal de las **11:38 COT**, registrada mediante nota en [`SCRUM-44`](https://smartauditoria.atlassian.net/browse/SCRUM-44)):

| Sprint en Jira | ID | Planificación Original | Ejecución Administrativa Efectiva | Estado Real en Jira | Contenido y Evidencia Real Comprobable |
|---|---|---|---|---|---|
| **Sprint 7 (TI2)** | `112` | 09 May – 15 Nov 2026 | **Cerrado administrativamente el 15/12/2026 a las 11:38 COT** *(sin alterar fechas históricas ni criterios)* | **`closed`** | **12 de 12 issues en `Done`** (`SCRUM-23..25, 36..42, 44, 45`), **0 pendientes**. Nota de regularización registrada en `SCRUM-44` (`11:39 COT`). |
| **Sprint 8 (TI3)** | `145` | 23 – 29 Nov 2026 | Sin inicio/cierre retroactivo en Jira | **`future`** | **3 historias (15 SP):** `SCRUM-52`, `53`, `54`. Avance técnico respaldado por commits atómicos (`a93c865`, `503b7b8`, `b1e84b2`) y pruebas en verde; estado en Jira **`Testing`** (no `Done` sin validación en staging/operadores). |
| **Sprint 9 (TI3)** | `146` | 30 Nov – 06 Dic 2026 | Sin inicio/cierre retroactivo en Jira | **`future`** | **2 historias (13 SP):** `SCRUM-55`, `56`. Implementadas y probadas (`833c7fd`, `63d1816`, lote de 500 activos `.xlsm` y Dashboard resiliente); estado en Jira **`Testing`**. |
| **Sprint 10 (TI3)** | `147` | 07 – 13 Dic 2026 | Sin inicio/cierre retroactivo en Jira | **`future`** | **3 historias (18 SP):** `SCRUM-57` en **`Code Review`** (`f12efb1`, tabla canónica DAFP 5×5 + 11 tests); `SCRUM-58` y `SCRUM-61` en **`Backlog`** (auditoría de 27 cabeceras reales completada). |
| **Sprint 11 (TI3)** | `148` | 14 – 20 Dic 2026 | **Iniciado efectivamente el 15/12/2026 a las 11:38 COT** · Fin previsto **20/12/2026** *(Sprint Goal original conservado)* | **`active`** | **2 historias (13 SP):** `SCRUM-59` en **`Code Review`** (`b948e0d`, API REST `GET/PUT` + RBAC + filtros) y `SCRUM-60` en **`Code Review`** (`1d4546c`, fix contrato Engine CAG + prueba vertical viva Flask↔Engine↔BD). |

### Velocidad Scrum Real (Criterio Estricto DoD)
* **Velocidad `Done` certificada (DoD 100% incluyendo staging/VPS + operadores):** **0 SP** (ninguna historia TI3 se declara `Done` sin validación operativa completa).
* **Avance Técnico Verificado en Pruebas Automatizadas (`Testing`):** **28 SP** (5 historias: `SCRUM-52`, `53`, `54`, `55`, `56`).
* **Avance Vertical Parcial Verificado (`Code Review`):** **18 SP** en curso (3 historias: `SCRUM-57`, `59`, `60`).
* **Pendiente por iniciar desarrollo (`Backlog` Must-Have):** **13 SP** (2 historias: `SCRUM-58`, `61`).
* **Condicionado Heredado (`Should-Have`):** **18 SP** (`SCRUM-46` en `Ready`, `SCRUM-47` y `SCRUM-48` en `Backlog`).

---

## 2. Sprint Review y Retrospectiva (Análisis Retrospectivo Realizado el 15/12/2026)

> **Distinción metodológica:** Los Sprints 8, 9 y 10 continúan en estado Jira `future` porque no fueron iniciados ni cerrados en sus fechas originales al permanecer abierto Sprint 7; **no se simulan inicios, cierres, ceremonias ni velocidades históricas**. El **15 de diciembre de 2026 a las 11:38 COT** se ejecutó la regularización administrativa oficial: cierre de **Sprint 7 (`ID 112`)** (`closed`, 12/12 `Done`, nota en `SCRUM-44`) e inicio efectivo de **Sprint 11 (`ID 148`)** (`active`, fin previsto `20/12/2026`). Este análisis corresponde a una revisión retrospectiva formal sobre hechos comprobables en GitHub, pruebas locales y Jira Cloud.

### Qué funcionó bien (Evidencias comprobables)
1. **Arquitectura desacoplada y verificable:** Las 3 suites independientes (`backend`, `engine`, `frontend`) alcanzan **135 pruebas automatizadas pasando al 100%** y compilación de producción limpia (`0` errores).
2. **Detección temprana de defectos silenciosos mediante integración vertical:** Probar Flask contra una instancia real de FastAPI Engine (`:18001`) descubrió el fallo de contrato `suggest_controls(trd, ley_1712)` que las pruebas unitarias aisladas con mocks no detectaban.
3. **Medición empírica honesta de IA:** Cuantificar la cobertura real de ChromaDB (`36/93 = 38.71%`) permitió tomar la decisión arquitectónica basada en datos de priorizar CAG (`93/93`, `P@3 = 0.4333`, `p95 = 4.94 ms`) mientras se corrige la indexación vectorial.

### Discrepancias e Impedimentos Detectados
1. **Regularización administrativa ejecutada hoy (15/12/2026, 11:38 COT):** El Sprint 7 (`ID 112`) quedó cerrado oficialmente (`closed`, nota de trazabilidad en `SCRUM-44`) y el Sprint 11 (`ID 148`) fue iniciado de forma efectiva (`active`, cierre previsto `20/12/2026`), manteniendo los Sprints 8–10 en `future` para no simular historia administrativa.
2. **Contaminación de rama documental:** El commit `5433e73` del 20/11 mezcló archivos de código del Sprint 8 dentro de `feature/github-pages-showcase`. **Acción correctiva ejecutada hoy:** creación de la rama dedicada `feature/ti3-avance2-integracion` con 8 Smart Commits atómicos y push verificado en los 3 repositorios remotos.
3. **Confluence no aprovisionado (`HTTP 404`):** El sitio `smartauditoria.atlassian.net` no tiene el servicio wiki activo. **Acción:** se documenta la limitación real y se prepara la documentación en Markdown estructurado lista para importación futura, publicando el portal académico en GitHub Pages (`ti3/avance2/`).
4. **Discrepancia de esquema BD (`nivelesprobabilidad` vs. `niveles_probabilidad`):** Detectada hoy en pruebas de integración; requiere migración Alembic controlada antes del despliegue final.

---

## 3. Ajustes al Release Plan hacia el Avance 3 y Despliegue Final en la Nube

Dado el estado real al **15 de diciembre de 2026**, el plan hacia la entrega final (**Avance 3 / Release `V4.0-TI3`**) se reajusta con metas realistas y verificables:

| Prioridad | Bloque de Cierre para Avance 3 | Historias / Claves Jira | Entregable y Criterio de Salida |
|---|---|---|---|
| **1 (Crítico)** | **Staging y Pull Requests en Sprint 11 activo** | Sprint 11 (`148`, `active`) + PRs hacia `main` | Sprint 7 (`112`) ya regularizado (`closed`, 15/12 11:38 COT) y Sprint 11 iniciado (`active`). Habilitar staging autorizado con datos sintéticos y revisión de PRs hacia `main`. |
| **2 (Crítico)** | **Cierre UI de historias en `Code Review` y `Testing`** | `SCRUM-52..57`, `SCRUM-59`, `SCRUM-60` | Barra de progreso `.xlsm` en `Activos.tsx`, reemplazo visual de `RiskMatrix4x5.tsx` a 5×5 responsivo 1366×768, modales RBAC en `AuditControl.tsx` y validaciones pasos 1–6 en `RiskAssessmentWizard.tsx`. |
| **3 (Alto)** | **Completar historias Must-Have restantes** | `SCRUM-58` (`HU-037`), `SCRUM-61` (`HU-040`) | Ficha de 27 columnas Cauca + `<Autocomplete>` responsables; paginación, chips de filtros y gráficos Recharts con porcentajes. |
| **4 (Alto)** | **Estabilización CI/CD + Despliegue controlado en la nube** | `SCRUM-48` (`HU-030`) + validación VPS | Workflows `ci.yml` en verde en GitHub Actions (`backend`/`engine`), migración Alembic unificada, despliegue aprobado en nube/VPS y validación E2E + firma de operadores. |
| **5 (Condicionado)** | **Cierre de brecha RAG y evaluación RAGAS** | `SCRUM-46` (`HU-028`), `SCRUM-47` (`HU-029`) | Re-indexación de los 93 controles ISO 27002 con embeddings multilingües (meta `P@3 ≥ 0.70`) y suite `ragas` automatizada. |
