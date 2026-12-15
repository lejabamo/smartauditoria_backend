# 1. Informe de Auditoría Integral Jira–GitHub–Confluence

**Proyecto:** SmartAuditorIA V4.0 — Trabajo Integrador III  
**Docente TI3:** Luis Yovany Romo Portilla (Universidad del Valle)  
**Responsable Técnico:** Ing. Leonardo Javier Bastidas Moreno  
**Fecha y Hora Exacta de Corte:** 15 de diciembre de 2026 · 15:46 COT (`2026-12-15T20:46:03.970829+00:00`)  
**Fuente Oficial de Estados:** [Jira Cloud — Proyecto SCRUM (Tablero ID 1)](https://smartauditoria.atlassian.net/jira/software/projects/SCRUM/boards/1)  
**Espacio Confluence Verificado:** [SAUD — SmartAuditorIA: Arquitectura y Auditoría](https://smartauditoria.atlassian.net/wiki/spaces/SAUD) *(operativo vía autenticación; 21 páginas existentes al corte + 5 subpáginas de auditoría)*

## 1.1 Propósito y Alcance de la Auditoría

Esta auditoría cubre la totalidad del ciclo de vida del proyecto SmartAuditorIA desde **Trabajo Integrador II (Sprint 1, febrero 2026)** hasta **Trabajo Integrador III (Sprint 11 activo, diciembre 2026)**. No se limita a las diez historias de V4.0 ni a los sprints finales: concilia los **56 registros oficiales de Jira Cloud**, los **13 contenedores de sprint** (incluidos los tres registros históricos del Sprint 5), las **6 versiones registradas** (`V1.0` a `V4.0-TI3`), los tres repositorios GitHub (`backend`, `frontend`, `engine`), las 135 pruebas locales automatizadas, el estado real de GitHub Actions y el espacio documental de Confluence (`SAUD`).

## 1.2 Resumen Cuantitativo Conciliado (Corte 15/12/2026)

| Dimensión Auditada | Resultado Verificado en API / Git | Conciliación con Línea Base |
|---|---|---|
| **Total de registros Jira `SCRUM`** | **56 registros** (`9` Épicas, `38` Funcionalidades, `9` Tareas) | **100 % conciliado** (0 exclusiones, 0 duplicados) |
| **Distribución de estados Jira** | **40 `Done`**, **5 `Testing`**, **3 `Code Review`**, **7 `Backlog`**, **1 `Ready`** | Exacto contra API Jira Cloud |
| **Contenedores de Sprint Jira** | **13 sprints** (`9 closed`, `3 future`, `1 active`) | Incluye `IDs 44, 78 y 111` (Sprint 5) sin doble conteo |
| **Versiones registradas (`fixVersions`)** | **6 versiones:** `V1.0`, `V1.5`, `V2.0`, `V3.0`, `V4.0-Backlog`, `V4.0-TI3` | Coherente con despliegue VPS (`V3.0`) y desarrollo local (`V4.0-TI3`) |
| **Esfuerzo único (Story Points)** | **266 SP únicos** (`189` TI2 + `18` Condicionado EP-06 + `59` TI3) | 0 SP duplicados por arrastres entre sprints |
| **Aceptación vs. `Done` histórico** | TI2: **136 SP aceptados** + **53 SP parciales** (`8` ítems). TI3: **0 SP `Done`** | Distinción estricta preservada sin maquillar cifras |
| **Commits TI3 verificados en Git local** | **10/10 commits** auditados existen como objetos `commit` válidos | `a93c865`, `503b7b8`, `b1e84b2`, `833c7fd`, `63d1816`, `f12efb1`, `b948e0d`, `1d4546c`, `7de495d`, `7cdd9bd` |
| **Pruebas locales automatizadas** | **135/135 aprobadas** (`51` backend + `35` engine + `49` frontend) | Ejecución local verificada; CI remota pendiente en `SCRUM-48` |
| **Estado Confluence Cloud** | **Operativo autenticado** (`SAUD`, `ID 360450`, 21 páginas previas) | La ruta anónima `/wiki/api/v2/spaces` devuelve 404 sin sesión; vía autenticación OAuth/TWG está activo |

## 1.3 Dictamen General de Integridad

1. **Trazabilidad Jira–GitHub:** Cada historia con desarrollo reportado en TI2 y TI3 cuenta con commit verificable en los repositorios oficiales. Ningún estado Jira fue alterado artificialmente para aparentar cumplimiento.
2. **Transparencia de brechas:** Persisten brechas abiertas documentadas en `06_HALLAZGOS_DESVIACIONES_PLAN_TRATAMIENTO.md` (`AUD-01` a `AUD-12`), destacando la cobertura ChromaDB (`36/93`), la ausencia de suite RAGAS (`SCRUM-47`), los fallos remotos de `ci.yml` (`SCRUM-48`), los 13 SP aún en `Backlog` (`SCRUM-58`, `SCRUM-61`) y la validación operativa pendiente en staging para cerrar DoD en TI3.
