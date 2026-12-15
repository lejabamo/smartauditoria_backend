# SmartAuditorIA — Ingeniería y conocimiento del producto

| Metadato Confluence | Valor |
|---|---|
| **Documento Fuente Canónico** | `docs/ti3/entrega_final/SMARTAUDITORIA_MEMORIA_TECNICA_FINAL.md` |
| **Versión** | `1.0.0-RC` |
| **Fecha de Actualización** | `2026-12-15` |
| **Responsable Técnico** | Ing. Leonardo Javier Bastidas Moreno |
| **Docente Trabajo Integrador III** | Luis Yovany Romo Portilla (Universidad del Valle) |
| **Estado de Publicación Confluence** | Lista para importación *(espacio `smartauditoria.atlassian.net/wiki` responde `HTTP 404` al corte)* |
| **Referencias Jira / GitHub** | Jira Cloud `SCRUM-46..61` · Release `V4.0-TI3` (`ID 10037`) · GitHub `feature/ti3-avance2-integracion` |
| **Evidencias Asociadas** | `SMARTAUDITORIA_MEMORIA_TECNICA_FINAL.md`, `benchmark_rag_cag_2026_12_15.json`, `vertical_integration_2026_12_15.json`, `jira_doc_links_2026_12_15.json` |

---

Bienvenido al espacio maestro de ingeniería y transferencia de conocimiento de **SmartAuditorIA V4.0** (Universidad del Valle — Maestría en Computación para el Desarrollo de Aplicaciones Inteligentes, Trabajo Integrador II y III).

> **Estado de Confluence al 15 de diciembre de 2026:** El endpoint de Confluence en `smartauditoria.atlassian.net` devuelve `HTTP 404` (`/wiki/api/v2/spaces` no aprovisionado). Esta estructura jerarquizada en Markdown estándar está derivada directamente de la Memoria Técnica Canónica y lista para importación inmediata en cuanto se habilite el espacio wiki.

## Mapa Jerárquico de Páginas de Conocimiento

| # | Página Confluence | Archivo Fuente | Dominio Principal |
|---:|---|---|---|
| 0 | **SmartAuditorIA — Ingeniería y conocimiento del producto** | [`00_INICIO_SmartAuditorIA_Ingenieria_y_Conocimiento.md`](00_INICIO_SmartAuditorIA_Ingenieria_y_Conocimiento.md) | Portada y navegación del espacio |
| 1 | Arquitectura | [`01_Arquitectura.md`](01_Arquitectura.md) | C4 (Niveles 1–2), Stack, REST, Despliegue y Secuencias |
| 2 | Ingeniería del software y metodología | [`02_Ingenieria_del_Software_y_Metodologia.md`](02_Ingenieria_del_Software_y_Metodologia.md) | SDD, TDD, RNF, Smart Commits y CI/CD |
| 3 | Modelo espiral y Scrum | [`03_Modelo_Espiral_y_Scrum.md`](03_Modelo_Espiral_y_Scrum.md) | Análisis metodológico y ciclos reales TI2–TI3 |
| 4 | BPMN y procesos operativos | [`04_BPMN_y_Procesos_Operativos.md`](04_BPMN_y_Procesos_Operativos.md) | BPMN 2.0 XML (`proceso_sgsi_operativo_v4.bpmn`) AS-IS vs. TO-BE |
| 5 | Modelo de datos | [`05_Modelo_de_Datos.md`](05_Modelo_de_Datos.md) | 17 tablas reales SQLAlchemy, FKs y migraciones |
| 6 | ETL e inventario de activos | [`06_ETL_e_Inventario_de_Activos.md`](06_ETL_e_Inventario_de_Activos.md) | Plantilla Cauca (27 cabeceras reales), `.xlsm` sin macros |
| 7 | Seguridad y gestión de riesgos | [`07_Seguridad_y_Gestion_de_Riesgos.md`](07_Seguridad_y_Gestion_de_Riesgos.md) | Marco normativo (ISO 27001/27002/27005, Res. 2277/2025, DAFP V7), Matriz 5×5 y RBAC |
| 8 | RAG | [`08_RAG.md`](08_RAG.md) | Pipeline RAG blindado, ChromaDB (36/93 controles) y defensas |
| 9 | CAG y motor determinístico | [`09_CAG_y_Motor_Deterministico.md`](09_CAG_y_Motor_Deterministico.md) | `GeminiCAGService`, catálogo 93 controles y fórmula de puntuación |
| 10 | Evaluación experimental del motor IA | [`10_Evaluacion_Experimental_del_Motor_IA.md`](10_Evaluacion_Experimental_del_Motor_IA.md) | Benchmark `n = 10` (15/12/2026), prueba vertical viva y límites |
| 11 | Testing y CI/CD | [`11_Testing_y_CICD.md`](11_Testing_y_CICD.md) | 135 pruebas locales verdes, matriz HU→DoD y estado `SCRUM-48` |
| 12 | Manuales de operación | [`12_Manuales_de_Operacion.md`](12_Manuales_de_Operacion.md) | Ambientes, Docker Compose, rollback y operación por módulo |
| 13 | Sprints y releases | [`13_Sprints_y_Releases.md`](13_Sprints_y_Releases.md) | Estado real Jira (`Sprint 7` closed 15/12 11:38 COT, `S8–S10` future, `Sprint 11` active), velocidad y Release Plan |
| 14 | Decisiones de arquitectura | [`14_Decisiones_de_Arquitectura.md`](14_Decisiones_de_Arquitectura.md) | ADRs basados en evidencia y lecciones aprendidas |
| 15 | Referencias y anexos | [`15_Referencias_y_Anexos.md`](15_Referencias_y_Anexos.md) | Repositorios, Jira, evidencias JSON, licencias y bibliografía |
