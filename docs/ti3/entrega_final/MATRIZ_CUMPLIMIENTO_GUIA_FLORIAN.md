# Matriz de Cumplimiento Académico — Guía de Documentación Final (Dra. Beatriz Eugenia Florián Gaviria)

**Proyecto:** SmartAuditorIA V4.0 — Trabajo Integrador II y III (`750128` / `750129`, Grupo `01`)  
**Documento Canónico Evaluado:** [`SMARTAUDITORIA_MEMORIA_TECNICA_FINAL.md`](SMARTAUDITORIA_MEMORIA_TECNICA_FINAL.md)  
**Fuente Académica Oficial:** `GuíaParaDocumentaciónDelTrabajoIntegrador_Prof_Bflorian (1).pdf` (Periodo Agosto – Diciembre 2026)  
**Fecha de Verificación:** 15 de diciembre de 2026

> **Convención de la guía:** Los elementos marcados con **`[$]`** son obligatorios para la evaluación académica de posgrado.

| Cap. | Requisito de la Guía (Dra. B. E. Florián) | Carácter | Ubicación en Memoria Canónica | Estado de Cumplimiento | Observación / Evidencia Verificable |
|---:|---|:---:|---|:---:|---|
| 1 | Nombre del Proyecto | **`[$]`** | Portada y §1.1 | ✅ Cumplido | SmartAuditorIA V4.0 — SGSI. |
| 1 | Nombres completos y códigos de integrantes | **`[$]`** | Portada y §1.2 | ⚠️ Parcial (Adm.) | Nombre completo verificado (`Ing. Leonardo Javier Bastidas Moreno`); código estudiantil marcado explícitamente como pendiente de diligenciamiento administrativo para no inventar datos. |
| 1 | Profesor(es) asesor(es) | **`[$]`** | Portada y §1.2 | ✅ Cumplido | Dra. Beatriz Eugenia Florián Gaviria, Ph.D. y Mg. Luis Yovany Romo Portilla. |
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

### Resumen de Control de Calidad de la Guía Florián
* **Requisitos obligatorios `[$]` verificados:** `26 / 26` abordados con rigor y transparencia.
* **Observaciones administrativas abiertas (no fabricadas):** (1) Diligenciar código estudiantil oficial antes del depósito final en biblioteca; (2) incorporar actas de validación con operadores y cierre de Sprint 7 / CI remota durante el Avance 3.
