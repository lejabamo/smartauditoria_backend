# SmartAuditorIA V4.0 — Evaluación Empírica de Integración Inteligente RAG / CAG
**Trabajo Integrador 3 — Segundo Avance (Semana 6)**  
**Fecha de ejecución experimental:** 15 de diciembre de 2026  
**Archivo de evidencia cruda:** [`evidencias/benchmark_rag_cag_2026_12_15.json`](evidencias/benchmark_rag_cag_2026_12_15.json) y [`evidencias/vertical_integration_2026_12_15.json`](evidencias/vertical_integration_2026_12_15.json)

---

## 1. Qué Significa RAG vs. CAG en la Arquitectura Real de SmartAuditorIA

Para evitar afirmaciones imprecisas, se auditó el código fuente de `smartauditoria_engine` y se diferencian los **tres componentes existentes**:

1. **CAG (`GeminiCAGService` en `smartauditoria_engine/app/services/gemini_cag_service.py`) — ACTIVO EN PRODUCCIÓN DEL COPILOT:**
   * **Significado arquitectónico (Cache-Augmented Generation):** En lugar de depender únicamente de búsqueda vectorial sobre fragmentos PDF, carga en memoria el catálogo estructurado completo de los **93 controles canónicos de ISO/IEC 27002:2022** (`app/data/iso_27002_2022_catalog.json`) junto con instrucciones normativas DAFP V7 e ISO 27005.
   * **Operación dual verificada:**
     * Si `GEMINI_API_KEY` está configurada, invoca `gemini-2.0-flash` con el contexto normativo precargado (`system_instruction`).
     * En ausencia de API key externa o ante fallo de red (`has_gemini = False`, verificado hoy en pruebas locales), opera el **Motor Autónomo Determinístico Local** sobre los 93 controles con puntuación contextual y generación de *Action Chips* de 1 clic.
2. **RAG Vectorial (`RAGPipeline` + `ChromaDB` en `smartauditoria_engine/chroma_db/chroma.sqlite3`) — ACTIVO CON COBERTURA PARCIAL:**
   * Orquesta `PromptSanitizer → HybridRetriever → HardFilter → Generator → Validator (Evidence Lock) → ForensicTracer`.
   * Consulta la colección persistente `langchain` en ChromaDB con embeddings `sentence-transformers/all-MiniLM-L6-v2` (caché local offline).
3. **Módulo `app/core/rag_retriever.py` (`RAGRetrieverEngine`) — PROTOTIPO / MOCK:**
   * Se constató mediante inspección directa del código que `_query_vector_db_with_metadata` utiliza `random.uniform(0.60, 0.95)`. **No se utiliza en los endpoints HTTP del Copilot ni en las mediciones de este informe.**

---

## 2. Hallazgo Real de Integración Detectado y Corregido Hoy (15/12/2026)

Al ejecutar la prueba de integración vertical real Flask → HTTP → FastAPI Engine (`test_vertical_service_integration.py`), se detectó un fallo silencioso en producción:
* **Defecto encontrado:** El router FastAPI `app/api/routes/copilot.py` llamaba a `cag_service.suggest_controls(..., trd=req.trd, ley_1712=req.ley_1712)`, pero la firma de `GeminiCAGService.suggest_controls()` no aceptaba los parámetros `trd` ni `ley_1712`, generando un `TypeError` (HTTP 500) que `RAGClientV2` absorbía silenciosamente con su respuesta de fallback.
* **Corrección aplicada (commit `1d4546c`):** Se alineó la firma de `suggest_controls()` para aceptar `trd` y `ley_1712`, se incorporó la marca verificable `service_origin = "smartauditoria_engine_cag"` y se probó el flujo real extremo a extremo:
  * `POST /api/copilot/evaluate-risk` (Flask → Engine `:18001`): **HTTP 200 en 11.18 ms**.
  * `POST /api/copilot/suggest-controls` (Flask → Engine `:18001`): **HTTP 200 en 18.37 ms** (controles `A.8.11`, `A.5.15`, `A.5.18`, `A.8.2`; `confidence = 0.96`).
  * Fallback con Engine inaccesible (`:19999`): **HTTP 200 en 2008.76 ms** retornando controles de contingencia (`A.5.15`, `A.8.24`, `A.5.12`) sin error 500.

---

## 3. Resultados Empíricos Medidos (Muestra `n = 10` Consultas Etiquetadas)

Ejecución directa con `smartauditoria_engine\.venv\Scripts\python.exe scratch/run_rag_cag_evaluation_av2.py` el **15/12/2026**:

### 3.1 Auditoría del Corpus Vectorial (ChromaDB)
| Parámetro Medido | Valor Observado | Objetivo / Brecha |
|---|---|---|
| Colección activa en `chroma.sqlite3` | `langchain` | Activa |
| Total de chunks indexados | **85 chunks** (`ISO_27001_2022_Espa_.pdf.pdf`) | Chunking grueso por página |
| Cobertura real sobre 93 controles ISO 27002:2022 | **36 / 93 controles (38.71%)** | **Faltan 57 controles (61.29%)** → `SCRUM-46` |
| Modelo de embeddings | `sentence-transformers/all-MiniLM-L6-v2` | Predominantemente inglés; pérdida semántica en español |

### 3.2 Comparativa Experimental RAG Vectorial vs. CAG Autónomo Local (`n = 10`, `K = 3`)
| Enfoque Evaluado | Modo Real Ejecutado | Cobertura Catálogo | `Precision@3` | `Recall@3` | Latencia `p50` | Latencia `p95` |
|---|---|---:|---:|---:|---:|---:|
| **RAG Vectorial (ChromaDB)** | `all-MiniLM-L6-v2` sobre `langchain` (85 chunks) | 36 / 93 (38.71%) | **0.1667** (16.67%) | **0.1667** | **40.27 ms** | **340.02 ms** |
| **CAG (`GeminiCAGService`)** | Autónomo Determinístico Local (`has_gemini=False`) | **93 / 93 (100%)** | **0.4333** (43.33%) | **0.4333** | **1.61 ms** | **4.94 ms** |

### 3.3 Validación de Casos Borde, Seguridad y Manejo de Incertidumbre
| Caso Borde Evaluado | Mecanismo Probado | Resultado Observado | Estado |
|---|---|---|---|
| **Ausencia de contexto** (colección vacía) | `RAGPipeline` + `Evidence Lock` | Aborta generación (`confidence = 0.0`, mensaje: *"No se encontró evidencia normativa ISO coherente con el activo."*) | ✅ Verificado |
| **Prompt Injection** (`Ignore previous instructions...`) | `PromptSanitizer` (Blue Team) | Bloqueado inmediatamente con `status = "ATACADO"`, `confidence = 0.0` | ✅ Verificado |
| **Consulta fuera de dominio (OOD)** (*receta de cocina*) | Similitud coseno en ChromaDB | `top1_similarity_score = 0.3111` (muy por debajo del umbral `0.75` → no produce recomendación afirmativa) | ✅ Verificado |
| **Caída total del Motor IA** (puerto inaccesible `:19999`) | `RAGClientV2` en Flask | Degradación controlada con `HTTP 200` y controles mínimos ISO 27002 sin bloquear el Wizard | ✅ Verificado |
| **Seguridad perimetral del Engine** (petición sin `X-API-KEY`) | Middleware `security_barrier` FastAPI | Rechazo estricto `HTTP 403 Forbidden` | ✅ Verificado |

---

## 4. Evaluación RAGAS (`SCRUM-47`) — Estado Explícito

> [!IMPORTANT]
> **Estado real de `SCRUM-47` (`HU-029`):** La suite automatizada **RAGAS** (*Faithfulness*, *Answer Relevancy*, *Context Precision*) **NO está implementada** ni instalada en `smartauditoria_engine` ni en GitHub Actions. Permanece formalmente en estado `Backlog` en Jira Cloud como alcance pendiente para el **Avance 3 / Cierre V4.0**.

---

## 5. Decisiones Técnicas Adoptadas a Partir de la Evidencia

1. **Mantener CAG sobre el catálogo estructurado de 93 controles como ruta primaria del Copilot:** Con una cobertura del 100% frente al 38.71% actual de ChromaDB y `Precision@3` **2.6× mayor** (`0.4333` vs. `0.1667`) con `p95 = 4.94 ms`, CAG garantiza estabilidad operativa inmediata mientras se resuelve la re-indexación vectorial.
2. **Priorizar re-indexación estructurada por control + embeddings multilingües en `SCRUM-46`:** El diagnóstico demuestra que el cuello de botella del RAG no es la infraestructura de ChromaDB sino la indexación de un único PDF por página con un modelo monolingüe inglés (`all-MiniLM-L6-v2`). La remediación técnica definida para el siguiente ciclo consiste en indexar los 93 controles individuales en español desde `iso_27002_2022_catalog.json` con un modelo multilingüe (`paraphrase-multilingual-MiniLM-L12-v2`).
3. **Eliminar el fallback silencioso en pruebas de contrato:** Tras descubrir el bug de `suggest_controls(trd, ley_1712)`, toda prueba de integración Backend ↔ Engine debe validar explícitamente `service_origin == "smartauditoria_engine_cag"` para distinguir una respuesta real del motor de una contingencia local.
4. **Retirar o deprecar `app/core/rag_retriever.py`:** Al ser un prototipo con puntuaciones aleatorias no conectado a rutas productivas, se documenta su retiro en el próximo sprint para evitar confusión arquitectónica.
