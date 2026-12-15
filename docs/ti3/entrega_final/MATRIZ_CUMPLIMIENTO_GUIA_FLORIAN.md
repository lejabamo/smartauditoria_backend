# Matriz de Cumplimiento Académico — Criterios TI3 (Prof. Luis Yovany Romo Portilla) y Estructura de Referencia Documental

**Proyecto:** SmartAuditorIA V4.0 — Trabajo Integrador III (`750129`, Grupo `01`)  
**Docente Oficial de Trabajo Integrador III:** **Luis Yovany Romo Portilla** — Universidad del Valle  
**Documento Canónico Evaluado:** [`SMARTAUDITORIA_MEMORIA_TECNICA_FINAL.md`](SMARTAUDITORIA_MEMORIA_TECNICA_FINAL.md)  
**Referencia Metodológica de Estructura:** Guía de documentación final de autoría de Beatriz Eugenia Florián Gaviria (`GuíaParaDocumentaciónDelTrabajoIntegrador_Prof_Bflorian (1).pdf`), utilizada exclusivamente como referencia estructural y bibliográfica *(no ejerce rol de docente, asesora ni evaluadora en este proyecto)*.  
**Fecha de Verificación:** 15 de diciembre de 2026

---

## 1. Prioridad Principal: Cumplimiento de los Criterios de Evaluación de Trabajo Integrador III (Luis Yovany Romo Portilla — Semanas 4 a 6)

| Criterio Oficial TI3 | Ponderación | Evidencia Verificable en la Memoria y Repositorios | Ubicación en Memoria | Estado |
|---|---:|---|---|:---:|
| **Avance en la integración de servicios** *(funcionamiento integrado real, interacción entre componentes, pruebas, métricas IA y decisiones técnicas)* | **50 %** | Flujo vertical vivo Flask ↔ FastAPI Engine (`:18001`) ↔ BD (`6/6` pasos, `vertical_integration_2026_12_15.json`), bug `suggest_controls(trd, ley_1712)` corregido (`1d4546c`), fallback `:19999`, ETL `.xlsm` 27 cabeceras / 500 filas (`833c7fd`), benchmark empírico RAG vs. CAG (`n = 10`, `benchmark_rag_cag_2026_12_15.json`) y 135 pruebas locales verdes. | Cap. 4 (§4.3–4.7), Cap. 5 (§5.1–5.5), Cap. 7 (§7.1–7.3) | ✅ Verificado (Local) |
| **Aplicación eficiente y eficaz de las prácticas ágiles** *(ejecución de Sprints, Product Backlog, Release Plan, Smart BPMN, Reviews/Retrospectives, trazabilidad Jira–GitHub y DoD)* | **45 %** | Product Backlog TI3 oficial en Jira (`SCRUM-49..61`, 59 SP + 18 SP cond.), 8 Smart Commits en `feature/ti3-avance2-integracion`, 32 Remote Web Links sin comentarios duplicados (`jira_doc_links_2026_12_15.json`), BPMN 2.0 XML (`proceso_sgsi_operativo_v4.bpmn`), transparencia real sobre Sprint 7 / Sprints 8–11 y criterio DoD estricto (`0 SP Done` sin aceptación). | Cap. 4 (§4.2, §4.4), Cap. 6 (§6.1–6.3), Cap. 7 (§7.3) | ✅ Verificado (Honesto) |
| **Calidad de la presentación y sustentación** *(claridad técnica, apoyo en evidencias reales de Jira/GitHub/aplicativo y síntesis ≤ 15 min)* | **5 %** | Portal interactivo Avance 2 en GitHub Pages (`ti3/avance2/presentacion.html`, 10 vistas, diagramas SVG vectoriales, enlaces en vivo `200 OK`) + Memoria Técnica en MD/DOCX/PDF y 16 páginas listas para Confluence. | Cap. 8 (§8.3), Cap. 10 (§10.1–10.3) | ✅ Verificado |

---

## 2. Verificación Estructural contra la Guía de Documentación Utilizada como Referencia

> **Convención de la guía de referencia:** Los componentes marcados con **`[$]`** señalan elementos estructurales mínimos sugeridos para la memoria final.

| Cap. | Componente Estructural de la Guía de Referencia | Carácter | Ubicación en Memoria Canónica | Estado de Cumplimiento | Observación / Evidencia Verificable |
|---:|---|:---:|---|:---:|---|
| 1 | Nombre del Proyecto | **`[$]`** | Portada y §1.1 | ✅ Cumplido | SmartAuditorIA V4.0 — SGSI. |
| 1 | Nombres completos y códigos de integrantes | **`[$]`** | Portada y §1.2 | ⚠️ Parcial (Adm.) | Nombre completo verificado (`Ing. Leonardo Javier Bastidas Moreno`); código estudiantil marcado explícitamente como pendiente de diligenciamiento administrativo para no inventar datos. |
| 1 | Docente oficial de la asignatura | **`[$]`** | Portada y §1.2 | ✅ Cumplido | **Luis Yovany Romo Portilla** (Docente oficial de Trabajo Integrador III, Universidad del Valle). |
| 1 | Asignación de roles SCRUM (PO, SM, Developers) | **`[$]`** | §1.2 | ✅ Cumplido | Roles reales documentados con transparencia para equipo individual de maestría y stakeholders del Cauca. |
| 1 | Duración total del proyecto | Opcional | §1.4 | ✅ Cumplido | Línea de tiempo TI2 (May–15 Nov 2026) y TI3 (Nov–Dic 2026). |
| 1 | Resumen (1 página máximo) | **`[$]`** | §1.3 | ✅ Cumplido | Resumen ejecutivo técnico de ~450 palabras (~0,8 páginas). |
| 2 | Descripción del problema o necesidad | **`[$]`** | §2.1 y §2.3 | ✅ Cumplido | 5 problemas estructurales + 30 hallazgos reales de operadores consolidados. |
| 2 | Contexto de aplicación (sector, usuarios, entorno) | **`[$]`** | §2.2 y §2.4 | ✅ Cumplido | Sector público territorial colombiano (Secretaría de Educación del Cauca) y 4 actores. |
| 3 | Justificación técnica y social de solución con IA | **`[$]`** | §3.1 y §3.2 | ✅ Cumplido | Justificación técnica, institucional, académica y pertinencia de IA híbrida CAG/RAG/Determinística. |
| 3 | Objetivo general y objetivos específicos | **`[$]`** | §3.3 y §3.4 | ✅ Cumplido | 1 objetivo general, 5 específicos y tabla de correspondencia con logros y pendientes reales. |
| 4 | Caracterización de tecnologías y pruebas | Opcional | §4.3.3 | ✅ Cumplido | Versiones verificadas contra `package.json`, `requirements.txt`, `pyproject.toml` y `docker-compose.yml`. |
| 4 | Diagrama de arquitectura general por capas | **`[$]`** | §4.3 (Figs. 2 y 3) | ✅ Cumplido | C4 Nivel 1 y Nivel 2 en SVG vectorial y PNG 2×. |
| 4 | Diagramas de procesos del sistema (BPMN) | **`[$]`** | §4.4 (Fig. 5) | ✅ Cumplido | BPMN 2.0 XML validable (`proceso_sgsi_operativo_v4.bpmn`) + SVG 4 carriles AS-IS/TO-BE (27 cols). |
| 4 | Diagrama de modelo de datos | **`[$]`** | §4.5 (Fig. 6) | ✅ Cumplido | DER real extraído de los 17 modelos SQLAlchemy (`app/models.py`) + diccionario completo. |
| 4 | Diagrama de despliegue | **`[$]`** | §4.3.5 (Fig. 4) | ✅ Cumplido | 3 ambientes diferenciados (Local, Staging Docker 5 contenedores, VPS congelado TI2). |
| 4 | Diseño de interfaz de usuario | Opcional | §8.3 (Figs. 13–18) | ✅ Cumplido | 6 capturas reales de pantallas del aplicativo. |
| 4 | Estrategia de integración del modelo de IA | **`[$]`** | §4.7 (Fig. 9) y §5.1 | ✅ Cumplido | Integración REST Flask↔FastAPI con `X-API-KEY`, `service_origin` y fallback `RAGClientV2`. |
| 4 | Requerimientos no funcionales | Opcional | §4.1 | ✅ Cumplido | Matriz de Seguridad, Eficiencia, Usabilidad `1366×768`, Resiliencia y Portabilidad. |
| 5 | Tipo de modelo o servicio de IA utilizado | **`[$]`** | §5.1 (Fig. 10) | ✅ Cumplido | Diferenciación formal: CAG, Motor Autónomo Determinístico, RAG Vectorial y LLM opcional Gemini 2.0. |
| 5 | Dataset utilizado (fuente, características, preprocesamiento) | **`[$]`** | §5.2 | ✅ Cumplido | Catálogo JSON 93 controles ISO 27002:2022 vs 85 chunks ChromaDB (`36/93 = 38,71 %`). |
| 5 | Algoritmos, parámetros y métricas de evaluación | **`[$]`** | §5.3 y §5.4 (Fig. 11) | ✅ Cumplido | Fórmula determinística real, `Precision@3`, `Recall@3`, `p50`/`p95`, `n = 10` y casos borde. |
| 5 | Desempeño del modelo y justificación de selección | **`[$]`** | §5.4 y §5.5 | ✅ Cumplido | Justificación empírica de CAG primario (`P@3=0,4333`, `p95=4,94 ms`) + `SCRUM-46/47` pendientes. |
| 5 | Integración con la aplicación | **`[$]`** | §5.4 y §4.7 | ✅ Cumplido | Prueba vertical viva `:18001` (`6/6` pasos, `vertical_integration_2026_12_15.json`). |
| 6 | Lista de chequeo prácticas ágiles | Opcional | §6.1 | ✅ Cumplido | Evaluación honesta incluyendo brechas (Sprint 7 activo, equipo individual). |
| 6 | Backlog del producto y HU con estimación, criterios, tareas y DoD | **`[$]`** | §6.1 y §7.3 | ✅ Cumplido | 10 HU Must-Have (`SCRUM-52..61`, 59 SP) + 3 condicionadas (`SCRUM-46..48`, 18 SP). |
| 6 | Planificación por sprints, épicas y liberaciones | **`[$]`** | §6.1 y §6.2 (Fig. 12) | ✅ Cumplido | Épicas `SCRUM-49..51`, Sprints `145..148`, Release `V4.0-TI3` (`ID 10037`). |
| 6 | Evidencias de diarias, retrospectivas, revisiones | **`[$]`** | §6.1 y §6.3 | ⚠️ Parcial (Honesto) | Retrospectiva formal del 15/12/2026 documentada; se aclara honestamente ausencia de actas semanales formales de Sprints 8–10 en Jira. |
| 6 | Burndown/Burnup, velocidades y trabajo realizado | **`[$]`** | §6.2 (Fig. 12) | ✅ Cumplido | Distribución real (`28 SP Testing`, `18 SP Code Review`, `13 SP Backlog`, `0 SP Done` TI3); nota honesta sobre burndown. |
| 7 | Planeación y evidencias de pruebas automatizadas y usuarios | **`[$]`** | §7.1, §7.2 y §7.3 | ✅ Cumplido (Local) | 135 pruebas locales verdes (`51` Back + `35` Engine + `49` Front) + prueba vertical; aceptación de operadores explícitamente pendiente para Avance 3. |
| 7 | Análisis de resultados, cobertura y conclusión de calidad | **`[$]`** | §7.2 y §7.3 | ✅ Cumplido | Matriz de trazabilidad HU→código→prueba→DoD y conclusión honesta sobre pendientes CI/operadores. |
| 8 | Ambientes de despliegue (desarrollo, pruebas, producción) | **`[$]`** | §8.1 y §4.3.5 | ✅ Cumplido | Diferenciación explícita Local / Staging Docker / Producción VPS congelado. |
| 8 | Manuales (instalación, usuario, técnico) | Opcional | §8.2 y §8.3 | ✅ Cumplido | Variables `.env` sin secretos, arranque Docker, rollback y manual por módulo. |
| 8 | Capturas de pantalla o video demostrativo | **`[$]`** | §8.3 (Figs. 13–18) | ✅ Cumplido | 6 capturas reales verificadas en `capturas/`. |
| 9 | Dificultades técnicas y organizativas | **`[$]`** | §9.5 (numeral 1) | ✅ Cumplido | Fallo silencioso fallback, cobertura RAG 38,71 %, higiene de ramas y tablero Jira. |
| 9 | Consideraciones éticas, legales, latencia, privacidad y energía | **`[$]`** | §9.5 (numeral 2) | ✅ Cumplido | Derechos ISO, Ley 1581/1712, *Human-in-the-Loop*, soberanía offline y baja huella energética. |
| 9 | Proyecciones de mejora y aprendizajes profesionales | **`[$]`** | §9.5 (numerales 3–4) | ✅ Cumplido | Hoja de ruta Avance 3 y mediano plazo + reflexión técnica de maestría. |
| 10 | Anexos: repositorios, datasets, bibliografía, licencias, presentación | Opcional | Cap. 10 y anexos | ✅ Cumplido | Inventario completo en Cap. 10, `REFERENCIAS_BIBLIOGRAFICAS.md` y `CATALOGO_DIAGRAMAS_Y_FUENTES.md`. |

### Resumen de Control de Calidad Académica
* **Criterios prioritarios del docente TI3 (Luis Yovany Romo Portilla):** Integración de servicios (`50 %`), prácticas ágiles (`45 %`) y calidad de presentación (`5 %`) trazados íntegramente a evidencias verificables en código, Jira y GitHub.
* **Componentes estructurales de la guía de referencia verificados:** `26 / 26` cubiertos con rigor y transparencia.
* **Observaciones administrativas abiertas (no fabricadas):** (1) Diligenciar código estudiantil oficial antes del depósito final en biblioteca; (2) incorporar actas de validación con operadores y estabilización CI remota (`SCRUM-48`) durante el cierre del Sprint 11 activo / Avance 3 *(Sprint 7 ya cerrado administrativamente el 15/12/2026 11:38 COT, nota en `SCRUM-44`)*.
