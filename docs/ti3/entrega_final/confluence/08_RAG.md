# 8. Pipeline RAG Vectorial Blindado y Corpus ChromaDB

| Metadato Confluence | Valor |
|---|---|
| **Documento Fuente Canónico** | `docs/ti3/entrega_final/SMARTAUDITORIA_MEMORIA_TECNICA_FINAL.md` |
| **Versión** | `1.0.0-RC` |
| **Fecha de Actualización** | `2026-12-15` |
| **Responsable Técnico** | Ing. Leonardo Javier Bastidas Moreno |
| **Docente Trabajo Integrador III** | Luis Yovany Romo Portilla (Universidad del Valle) |
| **Estado de Publicación Confluence** | Lista para importación *(espacio `smartauditoria.atlassian.net/wiki` responde `HTTP 404` al corte)* |
| **Referencias Jira / GitHub** | `SCRUM-46` (`HU-028`), `SCRUM-47` (`HU-029`) |
| **Evidencias Asociadas** | `diagramas/arquitectura_ia_rag_cag.svg`, `rag_pipeline.py`, `sanitizer.py`, `validator.py` |

---

### 5.1 Arquitectura Inteligente Híbrida y Diferenciación Conceptual

Uno de los principales aportes ingenieriles de SmartAuditorIA en TI3 consiste en desagregar con rigor científico los distintos mecanismos de inteligencia artificial presentes en `smartauditoria_engine`, evitando tratarlos como sinónimos o cajas negras. La **Figura 10** presenta la arquitectura interna verificada del motor inteligente.

![Figura 10. Arquitectura Híbrida del Motor Inteligente](../diagramas/arquitectura_ia_rag_cag.svg)

*Figura 10. Arquitectura híbrida real de `smartauditoria_engine`: Ruta A primaria (CAG sobre catálogo 93 controles + Motor Autónomo Determinístico + LLM opcional) y Ruta B (RAG Vectorial blindado con 6 etapas).*

A partir de la auditoría del código fuente se distinguen **cuatro mecanismos reales** y **un artefacto legado no productivo**:

1. **CAG (*Cache-Augmented Generation* — `GeminiCAGService`):** Carga integralmente en memoria RAM al arrancar el servicio el catálogo estructurado y depurado de los **93 controles canónicos de ISO/IEC 27002:2022** (`app/data/iso_27002_2022_catalog.json`). Cuando la variable `GEMINI_API_KEY` está habilitada, este contexto se inyecta como `system_instruction` del modelo `gemini-2.0-flash` para producir respuestas JSON enriquecidas con *Action Chips*.
2. **Motor Autónomo Determinístico Local (`_autonomous_suggest_controls` y `evaluate_risk`):** Opera dentro de `GeminiCAGService` cuando no existe clave de API externa (`has_gemini = False`, modo verificado en todas las pruebas locales del 15/12/2026) o cuando la llamada al LLM falla por red o cuota. Combina taxonomías de dominio DAFP V7 con una función de puntuación determinística sobre los 93 controles ISO 27002:2022, garantizando respuestas reproducibles, cero costo por token y privacidad total de los datos institucionales.
3. **RAG Vectorial Blindado (`RAGPipeline` + ChromaDB):** Implementa una cadena de seis etapas explícitas (`PromptSanitizer → HybridRetriever → HardFilter → Generator → Validator → ForensicTracer`) sobre una base vectorial persistente ChromaDB (`chroma.sqlite3`). Incorpora dos barreras críticas: el bloqueo por ausencia de evidencia (**Evidence Lock**) cuando `HardFilter` retorna lista vacía, y el verificador anti-alucinación (`Validator`), que contrasta mediante expresiones regulares cada código `A.X.Y` citado en la salida contra los metadatos de los fragmentos recuperados.
4. **Fallback Resiliente de Transporte (`RAGClientV2` en Flask):** Actúa como última línea de continuidad operativa en el cliente HTTP del backend si el microservicio FastAPI se encuentra caído o inalcanzable.
5. **Módulo legado `app/core/rag_retriever.py` (`RAGRetrieverEngine`):** La auditoría de código confirmó que este archivo antiguo contiene un método `_query_vector_db_with_metadata` con similitudes simuladas (`random.uniform(0.60, 0.95)`). **No está conectado a ninguna ruta HTTP del Copilot ni participó en ninguna medición experimental**; se documenta su retiro formal para el próximo ciclo de limpieza.

---

### 5.2 Ingeniería del Corpus y Gestión del Conocimiento Normativo

El conocimiento normativo del sistema se apoya en dos representaciones que hoy exhiben una asimetría crítica descubierta mediante auditoría empírica:

| Dimensión del Corpus | Catálogo Estructurado CAG (`iso_27002_2022_catalog.json`) | Índice Vectorial RAG (`chroma.sqlite3` — colección `langchain`) |
|---|---|---|
| **Fuente autorizada** | Taxonomía estructurada ISO/IEC 27002:2022 (4 temas: Cláusulas 5, 6, 7 y 8) + atributos CIA y tipos de activo aplicables. | Documento PDF `ISO_27001_2022_Espa_.pdf` fragmentado en bloques de texto. |
| **Granularidad / Chunking** | 1 objeto JSON canónico por control (`id`, `codigo`, `tema`, `nombre`, `tipo_control`, `propiedades_cia`, `proposito`, `eficacia_estimada`, `activo_tipos_aplicables`). | **85 chunks** de grano grueso por página PDF; varios controles quedan truncados o ausentes. |
| **Cobertura real sobre 93 controles** | **93 / 93 controles (100,00 %)** | **36 / 93 controles (38,71 %)** — faltan **57 controles (61,29 %)**. |
| **Modelo de embeddings** | N/A (búsqueda estructural en memoria + inyección contextual). | `sentence-transformers/all-MiniLM-L6-v2` (caché local offline, tiempo de carga `0,405 s`); modelo de orientación principalmente anglófona, con degradación semántica en español jurídico-técnico. |
| **Trazabilidad** | `version_norma = "ISO/IEC 27002:2022"`, `is_cag_grounded = True`, `service_origin = "smartauditoria_engine_cag"`. | `trace_id`, `chunk_id`, `page_label`, `cosine_distance` y `decision_path` en `ForensicTracer`. |
