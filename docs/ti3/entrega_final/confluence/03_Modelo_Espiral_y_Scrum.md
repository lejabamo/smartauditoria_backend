# 3. Modelo Espiral y Marco Scrum

| Metadato Confluence | Valor |
|---|---|
| **Documento Fuente Canónico** | `docs/ti3/entrega_final/SMARTAUDITORIA_MEMORIA_TECNICA_FINAL.md` |
| **Versión** | `1.0.0-RC` |
| **Fecha de Actualización** | `2026-12-15` |
| **Responsable Técnico** | Ing. Leonardo Javier Bastidas Moreno |
| **Docente Trabajo Integrador III** | Luis Yovany Romo Portilla (Universidad del Valle) |
| **Estado de Publicación Confluence** | Lista para importación *(espacio `smartauditoria.atlassian.net/wiki` responde `HTTP 404` al corte)* |
| **Referencias Jira / GitHub** | `SCRUM-49..61`, Release `V4.0-TI3` (`ID 10037`) |
| **Evidencias Asociadas** | `diagramas/metodologia_espiral_scrum.svg`, `diagramas/scrum_roadmap_ti2_ti3.svg` |

---

### 4.2 Análisis Metodológico: Modelo Espiral y Marco Scrum

El desarrollo de aplicaciones inteligentes con requisitos regulatorios evolutivos exige equilibrar la **gestión explícita de riesgos técnicos** —propia del modelo espiral de Barry Boehm— con la **adaptación empírica en iteraciones cortas** —propia del marco Scrum—. Con rigor histórico, debe declararse explícitamente que **SmartAuditorIA no ejecutó formalmente un modelo espiral clásico de Boehm con cuadrantes contractuales y análisis formal de prototipos por fase**, sino un **desarrollo incremental guiado por riesgos operacionalizado mediante Scrum** en Jira Cloud y GitHub.

La complementariedad observada entre ambos marcos se sintetiza en la **Figura 1**: en cada ciclo real del proyecto, la definición de objetivos y priorización MoSCoW alimenta el Product Backlog; el análisis de riesgos técnicos y normativos (por ejemplo, auditar la cobertura real de ChromaDB o la seguridad de tokens JWT) determina los criterios de aceptación críticos y las pruebas negativas; la construcción incremental aplica SDD/TDD y commits atómicos; y la revisión/retrospectiva evalúa los resultados contra una Definition of Done estricta para recalibrar el siguiente sprint.

![Figura 1. Complementariedad Metodológica: Enfoque Incremental Guiado por Riesgos y Marco Scrum](../diagramas/metodologia_espiral_scrum.svg)

*Figura 1. Complementariedad metodológica entre el ciclo incremental guiado por riesgos (referente espiral) y la operacionalización en Scrum sobre Jira Cloud y GitHub.*

| Ciclo / Iteración Real | Objetivo Central | Riesgo Principal Identificado y Mitigado | Evidencia Verificable del Ciclo |
|---|---|---|---|
| **Ciclo TI2 (Sprints 1–7)** | Construir línea base funcional SGSI V3.x y desplegar primer entorno operativo. | Complejidad de modelar ISO 27001/27002 y DAFP en una sola plataforma web + IA. | `12/12` issues `Done` en Sprint 7 (`ID 112`); despliegue VPS V3.x; portal TI2 publicado. |
| **Ciclo TI3 — Diagnóstico (Avance 1)** | Auditar los 30 hallazgos de operadores y formalizar el alcance `V4.0-TI3`. | Subestimación de deuda técnica heredada (`SCRUM-46..48`) y confusión entre AS-IS y TO-BE. | Matriz de 30 hallazgos; formalización Jira (`SCRUM-49..61`, 59 SP + 18 SP cond.); BPMN 2.0 XML. |
| **Ciclo TI3 — Integración (Avance 2)** | Demostrar integración real de servicios, pruebas multi-repo y evaluación empírica de IA. | Fallo silencioso Flask↔Engine (`suggest_controls`), baja cobertura RAG (`38,71 %`) y carga `.xlsm` de 27 cols. | 8 Smart Commits en `feature/ti3-avance2-integracion`; 135 pruebas verdes; benchmark `n = 10`; 32 Web Links Jira. |
| **Ciclo TI3 — Cierre (Avance 3 previsto)** | Completar capas UI pendientes, staging, CI remota y validación de operadores. | Promoción prematura a producción sin migración unificada de BD ni firma de aceptación. | Plan de cierre en Capítulo 6; control estricto de promoción a producción. |
