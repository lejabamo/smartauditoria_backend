# 7. Auditoría de Releases V1.0 a V4.0-TI3

Se verificaron las **6 versiones registradas en Jira Cloud** contrastándolas con los commits reales de GitHub y el estado efectivo del servidor VPS de producción.

| Versión Jira | Estado Jira | Fecha Objetivo / Release | Ítems Asociados | SP | Alcance Funcional | Coherencia con Código Desplegado |
|---|---|---|---:|---:|---|---|
| **V1.0** | `Released` | 2026-03-18 | 10 | 42 SP | Gobernanza inicial de activos, matriz 5x5, JWT y RBAC (S1, S2, S6). | Línea base histórica superada por V3.0 en VPS. |
| **V1.5** | `Released` | 2026-04-25 | 7 | 39 SP | Motor RAG/CAG inicial e interfaz Wizard (S3, S4). | Integrado en línea base V3.0. |
| **V2.0** | `Released` | 2026-05-08 | 13 | 48 SP | Dashboard ejecutivo, Hardening MLOps y primer despliegue VPS (S5, S6). | Ramas `main` 2026-06-16; despliegue backend vía SSH. |
| **V3.0** | `Released` | 2026-11-12 | 10 | 60 SP | Homologación Cauca, SoA 93 controles, DAFP V7 y cierre TI2 (S7). | **Versión actualmente desplegada y congelada en VPS.** |
| **V4.0-Backlog** | `Unreleased` | — | 3 | 18 SP | Deuda técnica post-retrospectiva (`SCRUM-46, 47, 48`). | Condicionada a capacidad; 0 SP completados. |
| **V4.0-TI3** | `Unreleased` | 2026-12-20 | 10 | 59 SP | Estabilidad sesiones, .xlsm 27 cols, matriz 5x5, auditorías y Wizard IA (`SCRUM-52..61`). | **En validación local (`feature/ti3-avance2-integracion`), NO desplegada a VPS.** |

## 7.1 Control de Separación de Ambientes

* **Producción VPS:** Conserva la línea base `V3.0` (TI2) sin modificaciones no autorizadas durante TI3.
* **Desarrollo y Pruebas Locales (`feature/ti3-avance2-integracion`):** Aloja el código verificado de `V4.0-TI3` (`135/135` pruebas locales verdes y prueba vertical viva Flask–BD–FastAPI `:18001`).
* **Portal Académico (`gh-pages`):** Publica exclusivamente artefactos estáticos académicos y evidencias saneadas, preservando intactos los portales históricos TI2 y TI3 Avance 1.
