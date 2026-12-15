# 10. Resumen Ejecutivo de Auditoría, Fecha de Corte y Limitaciones

**Fecha y hora exacta de corte:** 15 de diciembre de 2026 · 15:46 COT (`2026-12-15T20:46:03.970829+00:00`)  
**Docente TI3:** Luis Yovany Romo Portilla — Universidad del Valle  
**Autor:** Ing. Leonardo Javier Bastidas Moreno

## 10.1 Conclusiones Ejecutivas

1. **Conciliación total Jira Cloud:** Los **56 registros oficiales** (`9` épicas, `38` funcionalidades, `9` tareas), **13 contenedores de sprint** (incluyendo los tres registros del Sprint 5 sin duplicar SP) y **6 versiones** (`V1.0` a `V4.0-TI3`) están 100 % inventariados y cruzados con GitHub.
2. **Confluence operativo y enlazado:** A diferencia del bloqueo anónimo previo (`HTTP 404` sin sesión), la verificación autenticada confirmó que el espacio **[SAUD — SmartAuditorIA: Arquitectura y Auditoría](https://smartauditoria.atlassian.net/wiki/spaces/SAUD)** está activo con las 16 páginas técnicas, la página maestra de auditoría (`458753`) y las 5 subpáginas de auditoría creadas con macros nativas Jira JQL.
3. **Integridad documental y de ambientes:** Se entregaron los 16 documentos Word de ingeniería (`docs/ti3/entrega_final/word/` + ZIP), los 10 documentos Word y el PDF maestro de esta auditoría (`docs/ti3/auditoria_integral/`) y la sección interactiva **Auditoría y trazabilidad integral** en el portal académico, preservando sin cambios TI2, Avance 1, código funcional, Jira y el VPS de producción.

## 10.2 Limitaciones Explícitas al Corte

* **Velocidad TI3 bajo DoD estricto = 0 SP `Done`:** Aunque 8 de 10 historias TI3 (`46/59 SP`) cuentan con implementación y pruebas locales verdes (`5 Testing`, `3 Code Review`), ninguna se declara `Done` sin validación en staging y aceptación de operadores.
* **Tamaño muestral del benchmark IA (`n = 10`):** Diagnóstico exploratorio reproducible útil para decisiones arquitectónicas, no extrapolable como garantía estadística general; `RAGAS` (`SCRUM-47`) sigue pendiente.
* **CI remota en GitHub Actions:** Requiere estabilización en `backend` y `engine` (`SCRUM-48`); actualmente la validación automatizada verde corresponde a ejecución local controlada.
* **Datos públicos saneados:** El portal académico `gh-pages` consume únicamente snapshots fechados saneados y enlaces oficiales autenticados a Jira/Confluence/GitHub, sin credenciales ni datos personales institucionales.
