# 14. Decisiones de Arquitectura (ADR) y Lecciones Aprendidas

| Metadato Confluence | Valor |
|---|---|
| **Documento Fuente Canónico** | `docs/ti3/entrega_final/SMARTAUDITORIA_MEMORIA_TECNICA_FINAL.md` |
| **Versión** | `1.0.0-RC` |
| **Fecha de Actualización** | `2026-12-15` |
| **Responsable Técnico** | Ing. Leonardo Javier Bastidas Moreno |
| **Docente Trabajo Integrador III** | Luis Yovany Romo Portilla (Universidad del Valle) |
| **Estado de Publicación Confluence** | Lista para importación *(espacio `smartauditoria.atlassian.net/wiki` responde `HTTP 404` al corte)* |
| **Referencias Jira / GitHub** | `SCRUM-46`, `SCRUM-47`, `SCRUM-57`, `SCRUM-60` |
| **Evidencias Asociadas** | `evidencias/benchmark_rag_cag_2026_12_15.json`, `evidencias/vertical_integration_2026_12_15.json` |

---

### 5.5 Decisiones Técnicas Sustentadas en la Evidencia

| Paradigma Evaluado | Fortalezas Comprobadas | Debilidades / Riesgos | Costo / Latencia | Decisión Arquitectónica Adoptada |
|---|---|---|---|---|
| **RAG Vectorial (estado actual)** | Trazabilidad por `chunk_id` y `page_label`; defensa *Evidence Lock*. | Cobertura limitada (`38,71 %`), embeddings anglófonos (`all-MiniLM-L6-v2`), `P@3 = 0,1667`. | Bajo costo; `p95 = 340 ms`. | **Mantener como ruta secundaria** hasta ejecutar re-indexación estructurada 93/93 con embeddings multilingües (`SCRUM-46`). |
| **CAG en memoria + Motor Determinístico** | Cobertura `93/93` (100 %), reproducible, offline, privado, `P@3 = 0,4333` (2,6× RAG). | Dependiente de palabras clave y reglas `priority_map` para lenguaje no estructurado. | Costo cero; `p95 = 4,94 ms`. | **Designar como ruta primaria activa del Copilot** en V4.0, eliminando el fallback silencioso mediante verificación de `service_origin`. |
| **LLM Externo (`Gemini 2.0 Flash` con CAG)** | Mayor comprensión semántica en español jurídico y redacción adaptada. | Costo por token, dependencia de red, privacidad de datos públicos y riesgo residual de alucinación. | Variable; `~1–3 s`. | **Conservar como capacidad opcional opt-in** (activable solo con `GEMINI_API_KEY` y políticas de privacidad aprobadas). |
| **Arquitectura Híbrida + Operación Degradada** | Equilibra disponibilidad 24/7, privacidad institucional y evolución futura hacia RAG multilingüe + RAGAS. | Mayor complejidad de pruebas de contrato entre servicios. | Predecible y auditable. | **Arquitectura oficial adoptada**, respaldada por prueba vertical viva obligatoria en cada release. |

---

---

### 9.5 Lecciones Aprendidas, Consideraciones Éticas y Mejora Continua

En articulación con los criterios de mejora continua de Trabajo Integrador III y la estructura de referencia documental del Capítulo 9, se sintetiza la reflexión crítica del proceso:

1. **Dificultades técnicas y organizativas enfrentadas:**
   * *Fallo silencioso enmascarado por fallback:* La arquitectura resiliente de `RAGClientV2` ocultaba un `TypeError` real en `suggest_controls(trd, ley_1712)` al devolver controles de contingencia con `HTTP 200`. La lección clave fue que **todo patrón de fallback debe emitir un marcador explícito de origen (`service_origin`) y probarse sin mocks** en integración vertical.
   * *Degradación real de RAG frente a supuestos iniciales:* Confiar en un PDF genérico fragmentado por página con embeddings anglófonos produjo apenas `38,71 %` de cobertura y `Precision@3 = 0,1667`. Medir empíricamente antes de optimizar permitió evitar decisiones a ciegas y priorizar el catálogo estructurado CAG.
   * *Higiene de ramas y sincronización administrativa:* Mantener temporalmente abierto Sprint 7 al concluir TI2 y mezclar código en una rama documental obligó a ejecutar una regularización rigurosa (`feature/ti3-avance2-integracion` en Git y cierre administrativo de Sprint 7 / apertura efectiva de Sprint 11 el 15/12/2026 a las 11:38 COT en Jira, dejando constancia en `SCRUM-44`), reforzando la necesidad de gobernanza estricta en cada iteración.

2. **Consideraciones éticas, legales, económicas, de latencia, privacidad y sostenibilidad (énfasis en IA):**
   * *Propiedad intelectual y normativa ISO:* Las normas ISO/IEC 27001/27002/27005 están protegidas por derechos de autor; SmartAuditorIA debe citar identificadores y principios sin redistribuir texto normativo propietario de forma no autorizada.
   * *Privacidad de datos públicos y soberanía:* Enviar inventarios de activos críticos de una entidad pública hacia APIs de LLM externas conlleva riesgos de exposición bajo Ley 1581 y reserva legal Ley 1712. La operación **autónoma local determinística (`has_gemini = False`)** elimina la transmisión de datos fuera del perímetro institucional y hace opcional el uso de LLM en la nube.
   * *Supervisión humana (*Human-in-the-Loop*) y sesgo:* El motor IA actúa estrictamente como **asistente de recomendación con *Action Chips***; ningún control ni calificación de riesgo se persiste sin confirmación explícita del operador humano, mitigando riesgos de automatización indebida o sesgos léxicos.
   * *Eficiencia económica, latencia y consumo energético:* Operar inferencia local en `1,61 ms` (`p50`) frente a llamadas a LLMs remotos reduce drásticamente el costo financiero recurrente para entidades territoriales con presupuestos limitados y minimiza la huella energética por evaluación.

3. **Cambios en la planificación, fortalezas y debilidades:**
   * Se ajustó el alcance realista del Avance 2 priorizando evidencia profunda de integración vertical, pruebas multi-repositorio y medición IA (P0–P3) en lugar de forzar cierres superficiales de las 10 historias. Como fortaleza destaca la disciplina de verificación empírica y trazabilidad; como debilidad principal, la dependencia de un único desarrollador para cubrir desarrollo, DevOps, QA y gestión de tablero, lo cual impactó el cierre oportuno de ceremonias en Jira y la estabilización remota de GitHub Actions.

4. **Proyecciones de mejora del sistema y aprendizajes profesionales:**
   * **Corto plazo (Avance 3):** Cerrar UI de `SCRUM-57` a `SCRUM-61`, unificar migración Alembic de tablas de probabilidad, estabilizar `ci.yml` (`SCRUM-48`), validar en staging con operadores y re-indexar los 93 controles ISO 27002 en ChromaDB con embeddings multilingües (`SCRUM-46`) más suite automatizada RAGAS (`SCRUM-47`).
   * **Mediano plazo:** Integración con inventarios CMDB/GLPI (`/api/activos/sync-glpi`), flujo electrónico de aprobación por Custodio del activo, bitácora inmutable de auditoría y ampliación del corpus normativo al anexo completo de la Resolución MinTIC 2277 de 2025.
   * **Aprendizaje profesional clave:** En ingeniería de aplicaciones inteligentes para el sector público, el valor diferencial no reside únicamente en conectar un modelo de lenguaje, sino en **construir evidencia verificable, tolerancia a fallos, trazabilidad auditable y honestidad técnica** frente a las métricas reales.

---
