# GUION PRIVADO DE SUSTENTACIÓN — AVANCE 2 TI3 (MÁXIMO 15 MINUTOS)
**DOCUMENTO PRIVADO DEL EXPOSITOR — NO PUBLICAR EN GITHUB PAGES**  
**Sesión:** Martes 15 de diciembre de 2026, 6:30 PM – 10:00 PM (COT)  
**Estrategia:** 9 minutos de sustentación guiada por diapositivas + 6 minutos de demostración real en vivo (Jira Cloud + GitHub + Pruebas/Integración Vertical + Evidencia RAG/CAG).

---

## Pacing Exacto (15:00 Minutos Totales)

| Bloque | Tiempo | Recurso en Pantalla | Peso Rúbrica que Cubre |
|---|---:|---|---|
| **Diapositivas 1–3:** Continuidad TI2→TI3, Estado real Sprints y Backlog | 00:00 – 02:45 | Portal `ti3/avance2/presentacion.html` | Prácticas ágiles (45%) |
| **Diapositivas 4–5:** Arquitectura C4 integrada y Proceso SGSI AS-IS vs TO-BE | 02:45 – 04:45 | Portal + Diagramas C4/Secuencia | Integración servicios (50%) |
| **Diapositivas 6–7:** Implementaciones verificadas y Evaluación empírica RAG/CAG | 04:45 – 07:15 | Portal + JSON benchmark real | Integración servicios + IA (50%) |
| **Diapositivas 8–10:** 135 pruebas, Jira/GitHub DoD y Plan Avance 3 | 07:15 – 09:00 | Portal `presentacion.html` | Calidad + Ágil |
| **Demo en Vivo 1:** Tablero Jira Cloud real (`SCRUM-49..61`, comentarios y estados) | 09:00 – 11:00 | `smartauditoria.atlassian.net` | Prácticas ágiles (45%) |
| **Demo en Vivo 2:** Rama `feature/ti3-avance2-integracion` en GitHub (8 Smart Commits) | 11:00 – 12:30 | GitHub `backend`/`frontend`/`engine` | Trazabilidad Git–Jira |
| **Demo en Vivo 3:** Ejecución real `test_vertical_service_integration.py` + `benchmark_rag_cag` | 12:30 – 15:00 | Terminal + App local | Integración real (50%) |

---

## Notas Clave por Diapositiva

1. **Diapositiva 1 (0:45):** Enmarcar el objetivo del Avance 2 (Semana 6): demostrar integración funcional verificable de servicios (Frontend ↔ Flask ↔ MariaDB ↔ Engine IA) y gestión ágil honesta basada en evidencia real, sin inflar estados ni tocar producción sin aprobación.
2. **Diapositiva 2 (1:00):** Mostrar transparencia total sobre Scrum: Sprint 7 quedó administrativamente activo con 12/12 Done (0 pendientes); Sprints 8–11 en estado `future` al inicio del corte y regularizados hoy sin falsear fechas. Mostrar la distribución real: **28 SP en `Testing`**, **21 SP en `Code Review`** (nota: `5+5+8=18 SP`), **13 SP en `Backlog`**, **0 SP `Done`** porque exigimos validación en staging/operadores para declarar DoD.
3. **Diapositiva 3 (1:00):** Recorrer el Product Backlog `V4.0-TI3` (3 épicas `SCRUM-49/50/51`, 10 HU Must = 59 SP + 3 tareas condicionadas = 18 SP) y explicar la cadena de trazabilidad completa (`HU → Criterio → Código → Test → Evidencia → DoD`).
4. **Diapositiva 4 (1:00):** Explicar la arquitectura C4 real y el recorrido vertical vivo probado hoy contra el FastAPI Engine real en puerto local `:18001`: creación de activo (`5.90 ms`), evaluación de vector (`11.18 ms`), sugerencia de controles ISO (`18.37 ms`), persistencia en BD (`5.25 ms`) y contingencia controlada cuando el Engine cae (`:19999`).
5. **Diapositiva 5 (1:00):** Diferenciar estrictamente el proceso operativo SGSI (BPMN 2.0 `proceso_sgsi_operativo.bpmn`) del proceso Scrum, mostrando qué ya funciona en código (AS-IS: ETL `.xlsm` sin macros 500 activos, Dashboard `Promise.allSettled`, API Auditorías RBAC) y qué queda para TO-BE.
6. **Diapositiva 6 (1:15):** Destacar el valor de ingeniería real ejecutado hoy:
   - `SCRUM-55`: descubrimos que la plantilla real de Cauca tiene **27 columnas** y usa `"Nombre de ACtivo"`; probamos carga de **500 activos sintéticos** sin 413, sin macros, con reporte de fila/columna y anti-duplicados.
   - `SCRUM-56`: `Dashboard.tsx` migrado a `Promise.allSettled` con 8 categorías homologadas y botón de reintento.
   - `SCRUM-57` / `SCRUM-59`: tabla canónica DAFP V7 5×5 (11 tests) y `GET/PUT /api/auditorias/<id>` con bloqueo `403` a `CONSULTOR`.
7. **Diapositiva 7 (1:15) — PUNTO FUERTE IA:** Explicar con honestidad científica qué es CAG (`GeminiCAGService`, catálogo 93/93 controles, modo autónomo local) vs RAG (ChromaDB `langchain`, 85 chunks, cobertura medida **36/93 = 38.71%**). Mostrar las cifras reales (`n=10`): RAG `P@3=0.1667` (`p50=40.27ms`, `p95=340.02ms`) vs CAG `P@3=0.4333` (`p50=1.61ms`, `p95=4.94ms`). Destacar el bug real de contrato `suggest_controls(trd, ley_1712)` encontrado y corregido hoy (`1d4546c`), los 3 casos borde (`Evidence Lock`, `PromptSanitizer`, OOD `0.3111`), y que `SCRUM-47` (RAGAS) permanece pendiente.
8. **Diapositiva 8 (0:45):** Mostrar las **135 pruebas automatizadas en verde** (51 Backend, 35 Engine, 49 Frontend + Build Vite limpio en 24.10 s) y las pruebas negativas/seguridad (401 sesión revocada, 403 RBAC auditorías, 403 X-API-KEY engine, 400 archivo corrupto).
9. **Diapositiva 9 (0:30):** Evidencia real de sincronización GitHub–Jira (`8 Smart Commits` en `feature/ti3-avance2-integracion` sin tocar producción, y comentarios con SHA/pruebas en 10 tickets Jira; Confluence reportado honestamente como HTTP 404).
10. **Diapositiva 10 (0:30):** Riesgos detectados hoy (discrepancia de nombres `nivelesprobabilidad`, CI remota `ci.yml`, cobertura RAG 38.71%) y hoja de ruta clara hacia el Avance 3 y despliegue final en la nube.

## Comandos Listos para la Demo en Vivo (Minutos 12:30 – 15:00)
```powershell
# 1. Demostrar flujo vertical vivo Flask <-> FastAPI Engine <-> BD + Fallback
Push-Location smartauditoria_backend
.\.venv\Scripts\python.exe -m pytest tests/integration/test_vertical_service_integration.py tests/integration/test_bulk_upload_xlsm_cauca.py tests/integration/test_auditorias_crud_rbac_api.py -v
Pop-Location

# 2. Demostrar pruebas Frontend (Dashboard resiliente, Matriz DAFP 5x5, Sesión, UTF-8)
Push-Location smartauditoria_frontend
npx vitest run
Pop-Location
```
