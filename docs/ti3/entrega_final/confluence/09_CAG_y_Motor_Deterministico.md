# 9. Arquitectura CAG y Motor Autónomo Determinístico ISO 27002:2022

| Metadato Confluence | Valor |
|---|---|
| **Documento Fuente Canónico** | `docs/ti3/entrega_final/SMARTAUDITORIA_MEMORIA_TECNICA_FINAL.md` |
| **Versión** | `1.0.0-RC` |
| **Fecha de Actualización** | `2026-12-15` |
| **Responsable Técnico** | Ing. Leonardo Javier Bastidas Moreno |
| **Docente Trabajo Integrador III** | Luis Yovany Romo Portilla (Universidad del Valle) |
| **Estado de Publicación Confluence** | Lista para importación *(espacio `smartauditoria.atlassian.net/wiki` responde `HTTP 404` al corte)* |
| **Referencias Jira / GitHub** | `SCRUM-60` (`HU-039`, commit `1d4546c`) |
| **Evidencias Asociadas** | `smartauditoria_engine/app/services/gemini_cag_service.py`, `iso_27002_2022_catalog.json` |

---

### 5.3 Funcionamiento Interno del Motor Determinístico

Con el fin de garantizar auditabilidad total del código fuente, se documenta la mecánica exacta de puntuación implementada en `GeminiCAGService._autonomous_suggest_controls()` (`smartauditoria_engine/app/services/gemini_cag_service.py`, líneas 105–185):

1. **Normalización de entrada:** Concatena y convierte a minúsculas `asset_name`, `asset_type`, `threat` y `vulnerability` en una cadena `search_terms`.
2. **Mapa de prioridad contextual (`priority_map`):** Evalúa siete dominios vectoriales de alto riesgo (`ransomware`, `base de datos`, `servidor`, `acceso`, `nube`, `desarrollo`, `personal`), cada uno vinculado a cuatro controles canónicos prioritarios (por ejemplo, `ransomware → [A.8.7, A.8.13, A.8.24, A.8.16]`; `nube → [A.5.23, A.8.22, A.5.19, A.8.24]`).
3. **Función de puntuación aditiva por control $c \in \mathcal{C}_{93}$:**

$$Score(c) = 50 \cdot \mathbb{I}(c.\text{id} \in P_{\text{match}}) + 30 \cdot \mathbb{I}(c.\text{nombre} \subseteq q) + 15 \cdot \mathbb{I}(\text{tipo} \in c.\text{aplicables}) + 5 \cdot \sum_{w \in q,\, |w|>3} \mathbb{I}(w \in c.\text{nombre} \cup c.\text{propósito})$$

4. **Selección y enriquecimiento:** Ordena los 93 controles de mayor a menor puntuación, selecciona el **Top-4**, genera un *Action Chip* ejecutable (`APPLY_CONTROL`) por cada control y añade un chip de estrategia de tratamiento DAFP V7 (`APPLY_TREATMENT_STRATEGY`).
5. **Evaluación de vectores de riesgo (`evaluate_risk`):** Normaliza el tipo de activo hacia uno de siete dominios (`Información y datos`, `Documental`, `Software`, `Sistemas de Información`, `Hardware`, `Redes y comunicaciones`, `Servicios y personas`), selecciona amenazas y vulnerabilidades plausibles alineadas con DAFP V7 e ISO 27005:2022 y asigna la calificación inicial según criticidad CIA.

**Ventajas y limitaciones frente a LLMs generativos:** El motor determinístico ofrece reproducibilidad absoluta (misma entrada produce siempre idéntica salida), latencia sub-5 ms, operación 100 % offline sin filtración de datos públicos y cero costo por inferencia. Su limitación principal —reflejada en el benchmark con `Precision@3 = 0,4333`— radica en su sensibilidad a la coincidencia léxica de palabras clave: ante sinónimos complejos o redacciones jurídicas no contempladas en `priority_map`, un modelo semántico bien indexado con embeddings multilingües puede capturar relaciones conceptuales que el emparejamiento léxico omite.
