# Catálogo de Diagramas, Modelos Fuente y Evidencias Visuales

**Proyecto:** SmartAuditorIA V4.0 — Entrega Final TI3  
**Documento Canónico:** [`SMARTAUDITORIA_MEMORIA_TECNICA_FINAL.md`](SMARTAUDITORIA_MEMORIA_TECNICA_FINAL.md)  
**Fecha de corte:** 15 de diciembre de 2026

## 1. Diagramas Técnicos Vectoriales y Fuentes Editables (`diagramas/`)

Todos los diagramas técnicos disponen de archivo vectorial **SVG** (para renderizado nítido en Markdown, Web y PDF), rasterización **PNG 2×** (para incrustación directa en Microsoft Word `.docx`) y trazabilidad hacia su código o especificación fuente.

| Figura | Título Académico | Archivo Vectorial (SVG) | Rasterización DOCX (PNG 2×) | Capítulo | Fuente Técnica Verificada |
|---:|---|---|---|---|---|
| **Fig. 1** | Complementariedad Metodológica: Enfoque Incremental Guiado por Riesgos y Scrum | `diagramas/metodologia_espiral_scrum.svg` | `diagramas/metodologia_espiral_scrum.png` | Cap. 4 (§4.2) | Jira Cloud API (`SCRUM-49..61`) + `GESTION_AGIL_SCRUM_Y_RELEASE_PLAN_AVANCE2.md` |
| **Fig. 2** | C4 Nivel 1 — Diagrama de Contexto del Sistema SmartAuditorIA | `diagramas/c4_nivel1_contexto.svg` | `diagramas/c4_nivel1_contexto.png` | Cap. 4 (§4.3.1) | Arquitectura del producto y actores institucionales Cauca |
| **Fig. 3** | C4 Nivel 2 — Contenedores de Software Integrados | `diagramas/c4_nivel2_contenedores.svg` | `diagramas/c4_nivel2_contenedores.png` | Cap. 4 (§4.3.2) | `package.json`, `requirements.txt`, `pyproject.toml`, `docker-compose.yml` |
| **Fig. 4** | Arquitectura de Despliegue por Ambientes (Local, Staging Docker, VPS) | `diagramas/arquitectura_despliegue.svg` | `diagramas/arquitectura_despliegue.png` | Cap. 4 (§4.3.5) / Cap. 8 | `docker-compose.yml`, `smartauditoria_engine/Dockerfile` |
| **Fig. 5** | Proceso Operativo SGSI en Notación BPMN 2.0 (4 Carriles AS-IS/TO-BE) | `diagramas/bpmn_proceso_sgsi_v4.svg` | `diagramas/bpmn_proceso_sgsi_v4.png` | Cap. 4 (§4.4) | **Fuente XML formal:** `diagramas/proceso_sgsi_operativo_v4.bpmn` (actualizado a 27 cols reales) |
| **Fig. 6** | Modelo Entidad-Relación Verificado desde SQLAlchemy (17 Tablas) | `diagramas/modelo_entidad_relacion.svg` | `diagramas/modelo_entidad_relacion.png` | Cap. 4 (§4.5) | Inspección AST de `smartauditoria_backend/app/models.py` + Migraciones `003` y `004` |
| **Fig. 7** | Pipeline ETL de Carga Masiva Institucional `.xlsm` (27 Cabeceras) | `diagramas/flujo_etl_activos_cauca.svg` | `diagramas/flujo_etl_activos_cauca.png` | Cap. 4 (§4.6) | `bulk_activos_service.py`, `activos.py`, `test_bulk_upload_xlsm_cauca.py` (`833c7fd`) |
| **Fig. 8** | Secuencia de Seguridad de Sesiones, Expiración y Revocación en BD | `diagramas/secuencia_sesiones_rbac.svg` | `diagramas/secuencia_sesiones_rbac.png` | Cap. 4 (§4.7) | `AuthContext.tsx`, `IdleTimeoutModal.tsx`, `decorators.py` (`a93c865`) |
| **Fig. 9** | Secuencia del Recorrido Vertical Completo Flask, BD y FastAPI Engine | `diagramas/secuencia_flujo_vertical.svg` | `diagramas/secuencia_flujo_vertical.png` | Cap. 4 (§4.7) / Cap. 5 | `test_vertical_service_integration.py` + `vertical_integration_2026_12_15.json` (`1d4546c`) |
| **Fig. 10** | Arquitectura Híbrida del Motor IA: CAG, Determinístico, RAG y Fallback | `diagramas/arquitectura_ia_rag_cag.svg` | `diagramas/arquitectura_ia_rag_cag.png` | Cap. 5 (§5.1) | `gemini_cag_service.py`, `rag_pipeline.py`, `sanitizer.py`, `validator.py`, `rag_client.py` |
| **Fig. 11** | Resultados Empíricos Comparativos RAG Vectorial vs. CAG Autónomo (`n = 10`) | `diagramas/benchmark_rag_cag_chart.svg` | `diagramas/benchmark_rag_cag_chart.png` | Cap. 5 (§5.4) | `evidencias/benchmark_rag_cag_2026_12_15.json` |
| **Fig. 12** | Evolución Scrum TI2 → TI3 y Estado Real de Historias al 15/12/2026 | `diagramas/scrum_roadmap_ti2_ti3.svg` | `diagramas/scrum_roadmap_ti2_ti3.png` | Cap. 6 (§6.2) | API Jira Cloud + `jira_doc_links_2026_12_15.json` |

## 2. Archivo Formal BPMN 2.0 XML

* **Ruta:** `docs/ti3/entrega_final/diagramas/proceso_sgsi_operativo_v4.bpmn`
* **Estándar:** OMG BPMN 2.0 (`http://www.omg.org/spec/BPMN/20100524/MODEL`), editable en Camunda Modeler, bpmn.io o Draw.io.
* **Corrección aplicada respecto a Avance 1:** Actualizada la etiqueta de la tarea del Custodio a **27 columnas reales Cauca** (conservando intacto el histórico en `docs/ti3/avance_1/proceso_sgsi_operativo.bpmn`).

## 3. Capturas Reales del Aplicativo (`capturas/`)

| Figura | Módulo Capturado | Archivo | Capítulo | Estado de Revisión de Confidencialidad |
|---:|---|---|---|---|
| **Fig. 13** | Dashboard Ejecutivo | `capturas/dashboard_fixed.png` | Cap. 8 (§8.3) | ✅ Apta para memoria académica (sin credenciales) |
| **Fig. 14** | Inventario de Activos | `capturas/activos_fixed.png` | Cap. 8 (§8.3) | ✅ Apta para memoria académica |
| **Fig. 15** | Wizard de Riesgos + Copilot | `capturas/wizard_fixed.png` | Cap. 8 (§8.3) | ✅ Apta para memoria académica |
| **Fig. 16** | Matriz de Riesgos | `capturas/riesgos_matrix_section.png` | Cap. 8 (§8.3) | ✅ Apta (nota explícita sobre migración pendiente 5×5) |
| **Fig. 17** | Reportes Analíticos | `capturas/reportes_section.png` | Cap. 8 (§8.3) | ✅ Apta para memoria académica |
| **Fig. 18** | Administración de Usuarios RBAC | `capturas/usuarios_fixed.png` | Cap. 8 (§8.3) | ✅ Apta para memoria académica |
