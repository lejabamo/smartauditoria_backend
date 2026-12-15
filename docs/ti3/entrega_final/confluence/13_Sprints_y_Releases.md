# 13. Gestión Ágil Scrum: Sprints, Velocidad y Release Plan V4.0-TI3

| Metadato Confluence | Valor |
|---|---|
| **Documento Fuente Canónico** | `docs/ti3/entrega_final/SMARTAUDITORIA_MEMORIA_TECNICA_FINAL.md` |
| **Versión** | `1.0.0-RC` |
| **Fecha de Actualización** | `2026-12-15` |
| **Responsable Técnico** | Ing. Leonardo Javier Bastidas Moreno |
| **Docente Trabajo Integrador III** | Luis Yovany Romo Portilla (Universidad del Valle) |
| **Estado de Publicación Confluence** | Lista para importación *(espacio `smartauditoria.atlassian.net/wiki` responde `HTTP 404` al corte)* |
| **Referencias Jira / GitHub** | Tablero Jira `SCRUM` (`ID 1`), Release `V4.0-TI3` (`ID 10037`), Sprints `112, 145..148` |
| **Evidencias Asociadas** | `diagramas/scrum_roadmap_ti2_ti3.svg`, `evidencias/jira_doc_links_2026_12_15.json` |

---

## CAPÍTULO 6. GESTIÓN ÁGIL — SCRUM

### 6.1 Prácticas Ágiles Aplicadas y Estructura del Product Backlog

La gestión del proyecto SmartAuditorIA utiliza **Scrum** soportado por **Jira Cloud** (`smartauditoria.atlassian.net`, tablero `SCRUM` ID `1`) y trazabilidad técnica hacia **GitHub** (`smartauditoria_frontend`, `smartauditoria_backend`, `smartauditoria_engine`). En lugar de declarar prácticas ceremoniales inexistentes, se audita el estado real verificado el **15 de diciembre de 2026** mediante consulta directa a la API oficial de Jira.

#### Lista de Chequeo de Prácticas Ágiles Verificadas

| Práctica Ágil Scrum | Estado Real | Evidencia Verificable |
|---|---|---|
| Product Backlog priorizado (MoSCoW) | **Aplicada** | Épicas `EP-01..06` (TI2) y `EP-07..09` (`SCRUM-49..51`, TI3) en Jira Cloud + `PRODUCT_BACKLOG_TI3.md`. |
| Historias con criterios de aceptación, tareas, SP y DoD | **Aplicada** | 10 historias Must-Have (`SCRUM-52..61`, 59 SP) + 3 condicionadas (`SCRUM-46..48`, 18 SP) con campos completos en Jira. |
| Planificación de Release y Sprints | **Aplicada** | Release `V4.0-TI3` (`ID 10037`) y Sprints 8–11 (`IDs 145..148`) creados en Jira. |
| Smart Commits y vinculación Jira–GitHub | **Aplicada** | 8 Smart Commits atómicos en `feature/ti3-avance2-integracion` + 32 Remote Web Links en `SCRUM-52..61`. |
| Definition of Done (DoD) estricta sin falsa declaración `Done` | **Aplicada** | Ninguna historia TI3 se marcó `Done` sin staging ni aceptación de operadores (`0 SP Done` TI3). |
| Ejecución formal semanal de Sprints 8–10 en tablero Jira (Burndown en tiempo real) | **Parcial / Brecha documentada** | Sprint 7 (`ID 112`, TI2) permaneció administrativamente `active`, por lo que Sprints 8–11 permanecen en estado `future` y no existe burndown semanal automático en Jira para esas fechas. |
| Reuniones diarias (*Daily*) formales de equipo multifuncional | **Adaptada (equipo individual)** | Seguimiento diario mediante bitácora técnica de commits, checklist operativo e informes de avance; no aplica *Daily* tradicional multi-desarrollador. |

#### Épicas e Historias Oficiales de TI3 (Fuente Oficial: Jira Cloud)

| Épica / Clave Jira | Historias Vinculadas | Story Points | Prioridad MoSCoW | Objetivo de Negocio |
|---|---|---:|---|---|
| **EP-07** (`SCRUM-49`) | `SCRUM-52` (5), `53` (5), `54` (5), `55` (8), `56` (5) | **28 SP** | **Must-Have** | Estabilidad operativa, seguridad de sesiones, UTF-8, navegación SPA, carga `.xlsm` y Dashboard resiliente. |
| **EP-08** (`SCRUM-50`) | `SCRUM-58` (8), `SCRUM-60` (8) | **16 SP** | **Must-Have** | Homologación institucional de activos (27 columnas Cauca) y Wizard integral conectado al motor IA. |
| **EP-09** (`SCRUM-51`) | `SCRUM-57` (5), `SCRUM-59` (5), `SCRUM-61` (5) | **15 SP** | **Must-Have** | Consistencia de matriz de riesgos DAFP 5×5, módulo de auditorías con RBAC y reportes con filtros/porcentajes. |
| **EP-06** *(Heredada TI2)* | `SCRUM-46` (5), `SCRUM-47` (8), `SCRUM-48` (5) | **18 SP** | **Should-Have (Cond.)** | Cobertura ChromaDB 93/93, evaluación automatizada RAGAS y estabilización CI/CD remota + integraciones. |

### 6.2 Estado Real de Sprints, Velocidad y Regularización Administrativa

La **Figura 12** refleja con exactitud el estado administrativo real de los sprints en Jira Cloud y la distribución efectiva de los **59 SP Must-Have** al corte del **15 de diciembre de 2026**, sin alterar retrospectivamente el historial ni fabricar ceremonias no ocurridas.

![Figura 12. Evolución Scrum TI2 a TI3 y Estado Real de Historias en Jira Cloud](../diagramas/scrum_roadmap_ti2_ti3.svg)

*Figura 12. Evolución Scrum verificada en Jira Cloud: línea base TI2 (`Sprint 7` 12/12 Done) y distribución real de los 59 SP Must-Have de TI3 (`28 SP Testing`, `18 SP Code Review`, `13 SP Backlog`, `0 SP Done` certificado).*

| Sprint Jira | ID Jira | Ventana Planificada | Estado Real Jira | Historias Asignadas | Estado Real Técnico (15/12/2026) |
|---|---|---|---:|---|---|
| **Sprint 7 (TI2)** | `112` | 09 May – 15 Nov 2026 | `active` *(adm.)* | 12 issues TI2 (`SCRUM-23..25, 36..42, 44, 45`) | **12/12 en `Done`**, 0 pendientes; pendiente cierre administrativo formal antes de activar sprints TI3. |
| **Sprint 8 (TI3)** | `145` | 23 – 29 Nov 2026 | `future` | `SCRUM-52` (5), `53` (5), `54` (5) — **15 SP** | 3/3 implementadas, regularizadas con commits atómicos y pruebas verdes → **`Testing`** en Jira. |
| **Sprint 9 (TI3)** | `146` | 30 Nov – 06 Dic 2026 | `future` | `SCRUM-55` (8), `56` (5) — **13 SP** | 2/2 implementadas y probadas (500 filas `.xlsm` + Dashboard resiliente) → **`Testing`** en Jira. |
| **Sprint 10 (TI3)** | `147` | 07 – 13 Dic 2026 | `future` | `SCRUM-57` (5), `58` (8), `61` (5) — **18 SP** | `SCRUM-57` en **`Code Review`** (tabla 5×5 + 11 tests); `58` y `61` en **`Backlog`** con auditoría base completa. |
| **Sprint 11 (TI3)** | `148` | 14 – 20 Dic 2026 | `future` | `SCRUM-59` (5), `60` (8) — **13 SP** | Ambas en **`Code Review`** (`GET/PUT` RBAC auditorías y prueba vertical viva Flask↔Engine↔BD). |

#### Métricas Reales de Velocidad y Avance (Criterio Estricto DoD)

* **Velocidad certificada `Done` (TI2 — Sprint 7):** `12/12` historias aceptadas y desplegadas en producción V3.x.
* **Velocidad certificada `Done` (TI3 — al 15/12/2026):** **`0 SP`** (ninguna historia TI3 se contabiliza como terminada sin staging y validación de operadores).
* **Trabajo en verificación técnica (`Testing`):** **`28 SP`** (`47,5 %` del alcance Must-Have — 5 historias con pruebas automatizadas en verde).
* **Trabajo vertical parcial en revisión (`Code Review`):** **`18 SP`** (`30,5 %` — 3 historias con núcleo técnico probado y UI pendiente).
* **Trabajo pendiente por iniciar desarrollo (`Backlog` Must-Have):** **`13 SP`** (`22,0 %` — 2 historias detalladas para Avance 3).
* **Trabajo heredado condicionado (`EP-06`):** **`18 SP`** (`SCRUM-46` en `Ready`, `SCRUM-47` y `48` en `Backlog`).

### 6.3 Revisión Retrospectiva Formal (15 de diciembre de 2026) y Reajuste del Release Plan

El 15 de diciembre de 2026 se realizó una revisión retrospectiva documentada sobre hechos verificables en Git, Pytest/Vitest y Jira Cloud:

* **Logros y fortalezas:** (1) Aislamiento limpio de desarrollo en la rama `feature/ti3-avance2-integracion` tras corregir la mezcla previa de código en rama documental (`5433e73`); (2) ejecución de 135 pruebas locales sin fallos; (3) detección de un defecto real de contrato Flask↔Engine (`suggest_controls`) gracias a pruebas de integración sin mocks; y (4) consolidación de un único comentario de evidencia por ticket en Jira (`0` duplicados) con 32 Remote Web Links activos.
* **Impedimentos resueltos y activos:** (1) **Confluence no aprovisionado (`HTTP 404`):** mitigado generando el paquete completo de 16 páginas Markdown listas para importación y publicando el portal académico en GitHub Pages (`ti3/avance2/`); (2) **Sprint 7 aún activo en Jira:** requiere cierre administrativo coordinado; (3) **Discrepancia SQL/ORM (`nivelesprobabilidad` vs `niveles_probabilidad`):** requiere migración Alembic antes de staging; y (4) **CI remota (`SCRUM-48`):** requiere corrección de runners en GitHub Actions.
* **Plan reajustado hacia Avance 3 (`V4.0-TI3`):** Prioridad 1: regularización administrativa Jira + ambiente staging con datos sintéticos; Prioridad 2: cierre UI de `SCRUM-52..57`, `59` y `60`; Prioridad 3: implementación de `SCRUM-58` y `61`; Prioridad 4: estabilización `ci.yml` (`SCRUM-48`) + validación E2E con operadores; Prioridad 5 (condicionada): re-indexación 93/93 ChromaDB (`SCRUM-46`) y suite RAGAS (`SCRUM-47`).

---
