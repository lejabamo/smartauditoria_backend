# Índice Documental y Guía de Importación para Confluence — SmartAuditorIA V4.0

**Proyecto:** SmartAuditorIA V4.0 — Trabajo Integrador III  
**Fecha de corte:** 15 de diciembre de 2026  
**Documento Canónico Origen:** [`SMARTAUDITORIA_MEMORIA_TECNICA_FINAL.md`](SMARTAUDITORIA_MEMORIA_TECNICA_FINAL.md)

## 1. Estado Real de Confluence Cloud

Al **15 de diciembre de 2026**, la verificación directa contra la API de Atlassian (`smartauditoria.atlassian.net/wiki/api/v2/spaces`) continúa devolviendo **`HTTP 404`**, confirmando que el espacio Confluence no se encuentra aprovisionado en la instancia. En estricto cumplimiento de la política de transparencia documental, **no se declara ninguna publicación en Confluence**; en su lugar, se entregan las **16 páginas independientes en Markdown** derivadas directamente del documento canónico dentro de `docs/ti3/entrega_final/confluence/`, listas para importación inmediata (manual vía *Import Markdown* o automatizada vía `twg confluence page create`) en cuanto se active el servicio wiki.

## 2. Árbol Jerárquico Listo para Importación

```text
SmartAuditorIA — Ingeniería y conocimiento del producto  [00_INICIO_SmartAuditorIA_Ingenieria_y_Conocimiento.md]
├── 01. Arquitectura                                     [01_Arquitectura.md]
├── 02. Ingeniería del software y metodología            [02_Ingenieria_del_Software_y_Metodologia.md]
├── 03. Modelo espiral y Scrum                           [03_Modelo_Espiral_y_Scrum.md]
├── 04. BPMN y procesos operativos                       [04_BPMN_y_Procesos_Operativos.md]
├── 05. Modelo de datos                                  [05_Modelo_de_Datos.md]
├── 06. ETL e inventario de activos                      [06_ETL_e_Inventario_de_Activos.md]
├── 07. Seguridad y gestión de riesgos                   [07_Seguridad_y_Gestion_de_Riesgos.md]
├── 08. RAG                                              [08_RAG.md]
├── 09. CAG y motor determinístico                       [09_CAG_y_Motor_Deterministico.md]
├── 10. Evaluación experimental del motor IA             [10_Evaluacion_Experimental_del_Motor_IA.md]
├── 11. Testing y CI/CD                                  [11_Testing_y_CICD.md]
├── 12. Manuales de operación                            [12_Manuales_de_Operacion.md]
├── 13. Sprints y releases                               [13_Sprints_y_Releases.md]
├── 14. Decisiones de arquitectura                       [14_Decisiones_de_Arquitectura.md]
└── 15. Referencias y anexos                             [15_Referencias_y_Anexos.md]
```

## 3. Regla de Sincronización Canónica (Cero Divergencia)

Todas las páginas de `confluence/`, así como las exportaciones `SMARTAUDITORIA_MEMORIA_TECNICA_FINAL.docx` y `SMARTAUDITORIA_MEMORIA_TECNICA_FINAL.pdf`, se generan desde `SMARTAUDITORIA_MEMORIA_TECNICA_FINAL.md`. Cualquier actualización posterior del proyecto debe editarse primero en el documento canónico y regenerarse mediante el flujo automatizado para garantizar trazabilidad e integridad entre formatos.
