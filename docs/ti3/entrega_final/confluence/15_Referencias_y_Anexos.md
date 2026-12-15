# 15. Anexos, Inventario de Repositorios y Referencias Bibliográficas

| Metadato Confluence | Valor |
|---|---|
| **Documento Fuente Canónico** | `docs/ti3/entrega_final/SMARTAUDITORIA_MEMORIA_TECNICA_FINAL.md` |
| **Versión** | `1.0.0-RC` |
| **Fecha de Actualización** | `2026-12-15` |
| **Responsable Técnico** | Ing. Leonardo Javier Bastidas Moreno |
| **Docente Trabajo Integrador III** | Luis Yovany Romo Portilla (Universidad del Valle) |
| **Estado de Publicación Confluence** | Lista para importación *(espacio `smartauditoria.atlassian.net/wiki` responde `HTTP 404` al corte)* |
| **Referencias Jira / GitHub** | Repositorios `frontend`, `backend`, `engine` y portal `gh-pages` |
| **Evidencias Asociadas** | `REFERENCIAS_BIBLIOGRAFICAS.md`, `CATALOGO_DIAGRAMAS_Y_FUENTES.md`, `MATRIZ_CUMPLIMIENTO_GUIA_FLORIAN.md` |

---

## CAPÍTULO 10. ANEXOS Y REFERENCIAS

### 10.1 Inventario de Repositorios de Código y Commits Verificados

| Repositorio GitHub | Rama Activa Avance 2 | Commits Atómicos Verificados (15/12/2026) | Enlace Público |
|---|---|---|---|
| **Frontend SPA** | `feature/ti3-avance2-integracion` (código) · `gh-pages` (portal) | `a93c865`, `503b7b8`, `b1e84b2`, `63d1816`, `f12efb1`, `1605d25`, `edf4060`, `1a93970`, `f67b275` | https://github.com/lejabamo/smartauditoria_frontend |
| **Backend Core API** | `feature/ti3-avance2-integracion` | `a93c865`, `833c7fd`, `b948e0d`, `1d4546c`, `1605d25`, `edf4060`, `1a93970`, `f67b275` | https://github.com/lejabamo/smartauditoria_backend |
| **Motor Inteligente IA** | `feature/ti3-avance2-integracion` | `1d4546c`, `1605d25`, `edf4060`, `1a93970`, `f67b275` | https://github.com/lejabamo/smartauditoria_engine |
| **Portal Académico GitHub Pages** | `gh-pages` (commit `76bb111`) | Portales históricos TI2 (`/`), TI3 Avance 1 (`/ti3/avance1/`) y TI3 Avance 2 (`/ti3/avance2/`) verificados `200 OK` | https://lejabamo.github.io/smartauditoria_frontend/ti3/avance2/index.html |

### 10.2 Identificadores Jira Oficiales y Evidencias Verificadas

* **Tablero Jira Cloud:** https://smartauditoria.atlassian.net/jira/software/projects/SCRUM/boards/1
* **Release oficial:** `V4.0-TI3` (`ID 10037`, estado: no liberado).
* **Épicas TI3:** `SCRUM-49` (`EP-07`), `SCRUM-50` (`EP-08`), `SCRUM-51` (`EP-09`).
* **Historias Must-Have TI3 (59 SP):** `SCRUM-52` a `SCRUM-61` (todas con `1` comentario consolidado sin duplicados y `32` Remote Web Links activos, verificado en `docs/ti3/avance_2/evidencias/jira_doc_links_2026_12_15.json`).
* **Historias Heredadas Condicionadas (18 SP):** `SCRUM-46` (`Ready`), `SCRUM-47` (`Backlog`), `SCRUM-48` (`Backlog`).
* **Confluence:** Espacio wiki no aprovisionado al corte (`HTTP 404` en `/wiki/api/v2/spaces`); paquete completo de 16 páginas preparado en `docs/ti3/entrega_final/confluence/`.

### 10.3 Catálogo de Evidencias, Datasets Autorizados, Licencias y Anexos

* **Evidencias JSON verificables:**
  * `docs/ti3/avance_2/evidencias/benchmark_rag_cag_2026_12_15.json` (benchmark `n = 10` RAG vs CAG + 3 casos borde).
  * `docs/ti3/avance_2/evidencias/vertical_integration_2026_12_15.json` (prueba vertical viva 6 pasos Flask↔Engine↔BD + fallback).
  * `docs/ti3/avance_2/evidencias/jira_doc_links_2026_12_15.json` (verificación de 10 historias Jira, 0 duplicados y 18/18 URLs en `200 OK`).
* **Datasets y fuentes estructuradas autorizadas:**
  * `smartauditoria_engine/app/data/iso_27002_2022_catalog.json` (catálogo taxonómico estructurado de 93 controles ISO/IEC 27002:2022 para uso académico).
  * Lotes sintéticos generados en memoria durante `test_bulk_upload_xlsm_cauca.py` (500 activos sintéticos replicando las 27 cabeceras reales de la Gobernación del Cauca, sin datos personales reales).
* **Anexos complementarios del paquete `docs/ti3/entrega_final/`:**
  * `MATRIZ_CUMPLIMIENTO_GUIA_FLORIAN.md` (verificación prioritaria frente a los criterios de evaluación de TI3 del docente Luis Yovany Romo Portilla y chequeo estructural de la guía de documentación utilizada como referencia).
  * `CATALOGO_DIAGRAMAS_Y_FUENTES.md` (inventario completo de los 12 diagramas vectoriales, archivo BPMN 2.0 XML y 6 capturas reales).
  * `REFERENCIAS_BIBLIOGRAFICAS.md` (bibliografía formal completa en formato APA 7.ª edición).
  * `INDICE_DOCUMENTAL_CONFLUENCE.md` y carpeta `confluence/` (página de inicio + 15 páginas técnicas jerarquizadas listas para importación).
* **Licencias de software y propiedad académica:** Las dependencias de terceros empleadas operan bajo licencias permisivas de código abierto (MIT para React, Vite, MUI, TypeScript, FastAPI, SQLAlchemy, openpyxl; BSD-3-Clause para Flask; Apache-2.0 para ChromaDB, Sentence-Transformers y Google Generative AI SDK). El código fuente y la memoria técnica de SmartAuditorIA se destinan a evaluación académica de la Universidad del Valle y transferencia tecnológica controlada conforme a los acuerdos de propiedad intelectual universitarios aplicables.

### 10.4 Referencias Bibliográficas Principales (Resumen — Ver Anexo Completo en `REFERENCIAS_BIBLIOGRAFICAS.md`)

1. Boehm, B. W. (1988). A spiral model of software development and enhancement. *Computer*, 21(5), 61–72. https://doi.org/10.1109/2.59
2. Brown, S. (2024). *The C4 model for visualising software architecture*. https://c4model.com/
3. Chan, B. J., Chen, C.-T., Cheng, J.-H., & Huang, H.-H. (2024). *Don't Do RAG: When Cache-Augmented Generation is All You Need for Knowledge Tasks* (arXiv:2412.15605). https://arxiv.org/abs/2412.15605
4. Congreso de la República de Colombia. (2012). *Ley Estatutaria 1581 de 2012: Por la cual se dictan disposiciones generales para la protección de datos personales*. Diario Oficial No. 48.587.
5. Congreso de la República de Colombia. (2014). *Ley 1712 de 2014: Por medio de la cual se crea la Ley de Transparencia y del Derecho de Acceso a la Información Pública Nacional*. Diario Oficial No. 49.084.
6. Departamento Administrativo de la Función Pública (DAFP). (2025). *Guía para la Gestión Integral del Riesgo en Entidades Públicas — Versión 7*. Presidencia de la República de Colombia. https://www.funcionpublica.gov.co/
7. Florián Gaviria, B. E. (2026). *Guía para realizar la documentación final del proyecto — Maestría para el Desarrollo de Aplicaciones Inteligentes (CODING), Asignaturas 750128 y 750129*. Universidad del Valle, Facultad de Ingeniería.
8. International Organization for Standardization (ISO) & International Electrotechnical Commission (IEC). (2022a). *ISO/IEC 27001:2022 Information security, cybersecurity and privacy protection — Information security management systems — Requirements*. ISO.
9. International Organization for Standardization (ISO) & International Electrotechnical Commission (IEC). (2022b). *ISO/IEC 27002:2022 Information security, cybersecurity and privacy protection — Information security controls*. ISO.
10. International Organization for Standardization (ISO) & International Electrotechnical Commission (IEC). (2022c). *ISO/IEC 27005:2022 Information security, cybersecurity and privacy protection — Guidance on managing information security risks*. ISO.
11. International Organization for Standardization (ISO). (2018). *ISO 31000:2018 Risk management — Guidelines*. ISO.
12. Lewis, P., Perez, E., Piktus, A., Petroni, F., Karpukhin, V., Goyal, N., et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. *Advances in Neural Information Processing Systems (NeurIPS)*, 33, 9459–9474.
13. Ministerio de Tecnologías de la Información y las Comunicaciones (MinTIC). (2021). *Resolución 500 de 2021: Lineamientos y estándares para la estrategia de seguridad digital y adopción del MSPI*. República de Colombia.
14. Ministerio de Tecnologías de la Información y las Comunicaciones (MinTIC). (2025). *Resolución 2277 del 3 de junio de 2025: Por la cual se actualiza el Anexo 1 de la Resolución 500 de 2021 (MSPI alineado a ISO/IEC 27001:2022, obsolescencia tecnológica, nube e ICC)*. República de Colombia.
15. Object Management Group (OMG). (2011). *Business Process Model and Notation (BPMN) Version 2.0*. OMG Document formal/2011-01-03.
16. Presidencia de la República de Colombia. (2017). *Decreto 1499 de 2017: Modelo Integrado de Planeación y Gestión (MIPG)*.
17. Presidencia de la República de Colombia. (2022). *Decreto 767 de 2022: Lineamientos generales de la Política de Gobierno Digital*.
18. Schwaber, K., & Sutherland, J. (2020). *The Scrum Guide: The Definitive Guide to Scrum*. https://scrumguides.org/
