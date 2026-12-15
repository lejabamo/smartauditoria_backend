# 6. Ingeniería ETL e Inventario de Activos (27 Cabeceras Reales Cauca)

| Metadato Confluence | Valor |
|---|---|
| **Documento Fuente Canónico** | `docs/ti3/entrega_final/SMARTAUDITORIA_MEMORIA_TECNICA_FINAL.md` |
| **Versión** | `1.0.0-RC` |
| **Fecha de Actualización** | `2026-12-15` |
| **Responsable Técnico** | Ing. Leonardo Javier Bastidas Moreno |
| **Docente Trabajo Integrador III** | Luis Yovany Romo Portilla (Universidad del Valle) |
| **Estado de Publicación Confluence** | Lista para importación *(espacio `smartauditoria.atlassian.net/wiki` responde `HTTP 404` al corte)* |
| **Referencias Jira / GitHub** | `SCRUM-55` (`HU-034`, commit `833c7fd`), `SCRUM-58` (`HU-037`) |
| **Evidencias Asociadas** | `diagramas/flujo_etl_activos_cauca.svg`, `test_bulk_upload_xlsm_cauca.py` |

---

### 4.6 Ingeniería de Datos y Pipeline ETL Institucional

La carga masiva de activos representa uno de los flujos de mayor impacto operativo para la Secretaría de Educación del Cauca. A diferencia de prototipos genéricos basados en CSV planos, la entidad opera sobre un libro Excel con macros denominado `Levantamiento de Activos de Información y Riesgos - Prueba.xlsm`, compuesto por **6 hojas** (`1. ACTIVOS DE INFORMACIÓN`, `3. TRATAMIENTO Y CONTROLES`, `4. MÉTRICAS Y CATÁLOGOS`, `DATOS`, `BÁSICOS` y `1CR8190FF9`).

#### Aclaración Técnica Obligatoria: 27 Cabeceras Reales vs. Referencia Histórica de 28 Columnas

En el hallazgo `ACT-01` del informe de operadores (noviembre de 2026) se mencionó informalmente una plantilla de *"28 columnas"*. Sin embargo, la auditoría directa ejecutada el 15 de diciembre de 2026 con `openpyxl` (`read_only=True, data_only=True`) sobre la fila de encabezados de la hoja `1. ACTIVOS DE INFORMACIÓN` demostró que la plantilla institucional contiene exactamente **27 cabeceras reales con contenido** (listadas íntegramente en la siguiente tabla). Todas las piezas de arquitectura, ETL y BPMN de esta memoria se alinean con el dato real verificado de **27 cabeceras**:

| # | Cabecera Exacta en `.xlsm` Cauca | Campo Destino / Mapeo en `bulk_activos_service.py` | Regla de Transformación y Validación |
|---:|---|---|---|
| 01 | `Serial Activo` | `identificador_trd` / clave auxiliar | Normalización de espacios y apoyo en deduplicación. |
| 02 | `Tipo de Activo` | `Tipo_Activo` | Homologación hacia las 8 categorías MIPG/Cauca. |
| 03 | `Secretaria` | `macroproceso` | Normalización de acentos (`Secretaría` / `Secretaria`). |
| 04 | `Grupo Interno / Área` | `proceso` | Normalización UTF-8 y recorte de espacios. |
| 05 | `Serie Documental (TRD)` | `serie_documental` | Preservación textual para contexto Ley 1712 / TRD. |
| 06 | `Subserie Documental (TRD)` | `subserie_documental` | Preservación textual TRD. |
| 07 | `Nombre de ACtivo` *(sic)* | `Nombre` *(obligatorio)* | Mapeo *case-insensitive* que absorbe la mayúscula irregular `"ACtivo"`; error fila/columna si viene vacío. |
| 08 | `Marca` | `subtipo_activo` | Atributo físico/tecnológico del activo. |
| 09 | `Nombre de la Maquina / Modelo` | `subtipo_activo` / metadato | Conservado en ficha extendida (`SCRUM-58`). |
| 10 | `Descripción del Activo` | `Descripcion` | Saneamiento UTF-8 y recorte seguro. |
| 11 | `Propietario del Activo` | `oficina_responsable` / `ID_Propietario` | Asociación textual (AS-IS) y selector `<Autocomplete>` (TO-BE `SCRUM-58`). |
| 12 | `Custodio del Activo` | `ID_Custodio` / metadato | Referencia al custodio operativo. |
| 13 | `Fecha de Generación` | `fecha_creacion` / metadato | Parseo ISO-8601 y fechas seriales de Excel. |
| 14 | `Medio de Conservación` | `medio_conservacion` | Clasificación Digital / Físico / Híbrido. |
| 15 | `Formato` | `formato` | Tipo de formato documental o digital. |
| 16 | `Idioma` | `idioma` | Valor por defecto `Español`. |
| 17 | `Confidencialidad (C)` | `Confidencialidad` | Normalización de escala numérica `1..5` y equivalentes textuales. |
| 18 | `Integridad (I)` | `Integridad` | Normalización de escala numérica `1..5`. |
| 19 | `Disponibilidad (D)` | `Disponibilidad` | Normalización de escala numérica `1..5`. |
| 20 | `Promedio CIA` | Cálculo derivado | Recalculado de forma determinística `(C + I + D) / 3` sin ejecutar fórmulas VBA. |
| 21 | `Criticidad General` | `Criticidad` | Derivada y validada según promedio CIA (Crítico, Alto, Medio, Bajo). |
| 22 | `Clasificación Legal` | `es_clasificada_reservada` | Clasificación Ley 1712 de 2014 (Pública, Clasificada, Reservada). |
| 23 | `Objeto Legítimo de Excepción` | `objeto_legitimo_excepcion` | Justificación legal cuando aplica reserva. |
| 24 | `Fundamento Legal / Constitucional` | `fundamento_legal` | Referencia normativa específica. |
| 25 | `Excepción Total o Parcial` | `excepcion_alcance` | Alcance de la restricción de acceso. |
| 26 | `Lugar de Consulta / Ubicación` | `ubicacion` | Ruta física o repositorio digital institucional. |
| 27 | `Frecuencia de Actualización` | `frecuencia_actualizacion` | Periodicidad de mantenimiento del inventario. |

La **Figura 7** resume las seis etapas del pipeline ETL implementado en `smartauditoria_backend/app/services/bulk_activos_service.py` y `app/routes/activos.py` (commit `833c7fd`).

![Figura 7. Pipeline ETL de Carga Masiva Institucional .xlsm](../diagramas/flujo_etl_activos_cauca.svg)

*Figura 7. Pipeline ETL institucional para libros `.xlsm` de 27 cabeceras reales sin ejecución de macros, con evidencia experimental sobre lote sintético de 500 activos.*

---

### 9.2 Gestión de Activos de Información

El ciclo de vida de los activos de información en SmartAuditorIA comprende seis etapas: (1) **identificación e ingesta** individual o masiva desde la plantilla de 27 cabeceras reales; (2) **asignación de propiedad y custodia** (`ID_Propietario`, `ID_Custodio` en `usuarios_sistema`); (3) **clasificación tripartita CIA (1 a 5)** junto con clasificación legal Ley 1712 y serie/subserie TRD; (4) **valoración de criticidad general** derivada del promedio CIA; (5) **vinculación de riesgos e incidentes** (`riesgo_activo`, `incidentes`); y (6) **actualización periódica y disposición**. La homologación completa del formulario web a las 27 columnas y el selector `<Autocomplete>` de responsables permanece programada en `SCRUM-58` (`Backlog`).
