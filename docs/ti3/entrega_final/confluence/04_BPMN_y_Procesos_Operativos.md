# 4. BPMN 2.0 y Procesos Operativos SGSI (AS-IS vs. TO-BE)

| Metadato Confluence | Valor |
|---|---|
| **Documento Fuente Canónico** | `docs/ti3/entrega_final/SMARTAUDITORIA_MEMORIA_TECNICA_FINAL.md` |
| **Versión** | `1.0.0-RC` |
| **Fecha de Actualización** | `2026-12-15` |
| **Responsable Técnico** | Ing. Leonardo Javier Bastidas Moreno |
| **Docente Trabajo Integrador III** | Luis Yovany Romo Portilla (Universidad del Valle) |
| **Estado de Publicación Confluence** | Lista para importación *(espacio `smartauditoria.atlassian.net/wiki` responde `HTTP 404` al corte)* |
| **Referencias Jira / GitHub** | `SCRUM-52` a `SCRUM-61` |
| **Evidencias Asociadas** | `diagramas/proceso_sgsi_operativo_v4.bpmn`, `diagramas/bpmn_proceso_sgsi_v4.svg` |

---

### 4.4 Ingeniería de Procesos Operativos (BPMN 2.0 — AS-IS vs. TO-BE)

En cumplimiento de la separación estricta entre procesos de negocio e ingeniería de software, los modelos BPMN de SmartAuditorIA representan exclusivamente el **flujo operativo del SGSI** ejecutado por los funcionarios y servicios automatizados de la plataforma. El artefacto formal validable en XML BPMN 2.0 se versiona en `docs/ti3/entrega_final/diagramas/proceso_sgsi_operativo_v4.bpmn` (actualizado a las **27 cabeceras reales** verificadas en la plantilla del Cauca) y se representa visualmente en la **Figura 5**.

![Figura 5. Proceso Operativo SGSI en Notación BPMN 2.0](../diagramas/bpmn_proceso_sgsi_v4.svg)

*Figura 5. Modelo de proceso operativo SGSI en notación BPMN 2.0 con cuatro carriles (Operador SGSI, Custodio, Servicios Automatizados TI y Auditor SGSI), diferenciando explícitamente actividades AS-IS y objetivos TO-BE.*

#### Matriz de Separación AS-IS vs. TO-BE de los 9 Procesos Funcionales

| # | Proceso Operativo SGSI | Estado Actual Verificado (**AS-IS**) | Objetivo de Iteración (**TO-BE V4.0**) | Historias Jira |
|---|---|---|---|---|
| **1** | Registro y clasificación de activos | CRUD activo y cálculo CIA básico en `activos` (44 cols BD). | Ficha completa homologada a 27 columnas Cauca + `<Autocomplete>` responsables + validación por Custodio. | `SCRUM-58` |
| **2** | Importación institucional masiva | Parser `.xlsm` de 27 cols sin macros probado hasta 500 filas en backend (`Testing`). | Integración de barra de progreso incremental y vista previa de errores por celda en `Activos.tsx`. | `SCRUM-55` |
| **3** | Identificación de amenazas y vulnerabilidades | Catálogo de riesgos y sugerencia vía `POST /api/copilot/evaluate-risk` probada en vivo. | Buscador por `Nombre` corregido, eliminación de auto-scroll y bloqueo secuencial pasos 1–6 en Wizard. | `SCRUM-60` |
| **4** | Valoración de riesgo inherente | Coexistencia heredada en UI (`RiskMatrix4x5.tsx` vs `RiskMatrix.tsx`); tabla canónica 5×5 lista en utilitario. | Unificación visual 5×5 DAFP V7 en todos los módulos y visualización sin recorte a `1366×768`. | `SCRUM-57` |
| **5** | Selección y evaluación de controles | Sugerencia CAG sobre 93 controles ISO 27002:2022 verificada en vivo (`18,37 ms`) + Action Chips. | Re-indexación vectorial completa 93/93 en ChromaDB y evaluación automatizada RAGAS. | `SCRUM-60`, `46`, `47` |
| **6** | Determinación de riesgo residual | Cálculo y persistencia `nivel_inherente → nivel_residual` verificado en `evaluacion_riesgo_activo`. | Trazabilidad explícita de eficacia de controles por fase metodológica DAFP V7. | `SCRUM-60`, `57` |
| **7** | Plan de tratamiento y aceptación | Persistencia JSON de estrategia de tratamiento y compuerta de apetito en Wizard. | Flujo formal de revisión de factibilidad y aprobación electrónica por Custodio del activo. | `SCRUM-60` *(TO-BE)* |
| **8** | Auditoría interna y seguimiento | API REST `GET/PUT /api/auditorias/<id>` con `403` RBAC y filtros verificada en Pytest. | Modales UI Ver Detalle y Editar en `AuditControl.tsx`, paginación y bitácora persistente de cambios. | `SCRUM-59` |
| **9** | Generación de informes y KPIs | Dashboard resiliente (`Promise.allSettled`) con 8 categorías en `Testing`; línea base reportes OK. | Filtros combinados con chips activos, paginación y tooltips porcentuales Recharts en reportes. | `SCRUM-56`, `61` |
