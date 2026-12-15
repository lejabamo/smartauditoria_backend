# 5. Modelo de Datos Relacional (SQLAlchemy y Migraciones)

| Metadato Confluence | Valor |
|---|---|
| **Documento Fuente Canónico** | `docs/ti3/entrega_final/SMARTAUDITORIA_MEMORIA_TECNICA_FINAL.md` |
| **Versión** | `1.0.0-RC` |
| **Fecha de Actualización** | `2026-12-15` |
| **Responsable Técnico** | Ing. Leonardo Javier Bastidas Moreno |
| **Docente Trabajo Integrador III** | Luis Yovany Romo Portilla (Universidad del Valle) |
| **Estado de Publicación Confluence** | Lista para importación *(espacio `smartauditoria.atlassian.net/wiki` responde `HTTP 404` al corte)* |
| **Referencias Jira / GitHub** | `SCRUM-52`, `SCRUM-55`, `SCRUM-58`, `SCRUM-59`, `SCRUM-60` |
| **Evidencias Asociadas** | `diagramas/modelo_entidad_relacion.svg`, `smartauditoria_backend/app/models.py`, migraciones `003` y `004` |

---

### 4.5 Modelo de Datos Real (Extraído de SQLAlchemy y Migraciones)

El modelo de datos documentado a continuación fue extraído directamente mediante inspección AST del archivo `smartauditoria_backend/app/models.py` (17 clases ORM con `__tablename__`) y de las migraciones SQL `003_funcion_publica_v7_activos.sql` y `004_catalogo_iso27002_2022_soa.sql`. La **Figura 6** presenta el diagrama entidad-relación agrupado en sus cuatro dominios funcionales.

![Figura 6. Modelo Entidad-Relación Verificado desde SQLAlchemy](../diagramas/modelo_entidad_relacion.svg)

*Figura 6. Diagrama Entidad-Relación verificado desde los 17 modelos SQLAlchemy reales de `smartauditoria_backend/app/models.py`.*

#### Diccionario Consolidado de las 17 Tablas Reales

| Dominio | Tabla SQL (`Clase ORM`) | Columnas | Llave Primaria (PK) | Llaves Foráneas (FK) y Cardinalidad | Propósito Técnico |
|---|---|---:|---|---|---|
| **Seguridad** | `roles_auth` (`Rol`) | 6 | `id_rol` | — (`1:N` hacia `usuarios_auth`) | Catálogo de roles (`ADMIN`, `OPERADOR`, `CONSULTOR`) y matriz JSON de permisos. |
| **Seguridad** | `usuarios_auth` (`UsuarioAuth`) | 10 | `id_usuario_auth` | `id_rol → roles_auth`, `id_usuario_sistema → usuarios_sistema` | Credenciales `bcrypt`, estado activo y enlace entre identidad de acceso y perfil institucional. |
| **Seguridad** | `sesiones_usuario` (`SesionUsuario`) | 8 | `id_sesion` | `id_usuario_auth → usuarios_auth` (`N:1`) | Control server-side de tokens JWT emitidos, bandera `activa` y `fecha_expiracion` (`SCRUM-52`). |
| **Activos** | `usuarios_sistema` (`UsuarioSistema`) | 11 | `id_usuario` | — (`1:N` hacia activos, evaluaciones, auditorías) | Directorio de propietarios, custodios, evaluadores y auditores responsables. |
| **Activos** | `activos` (`Activo`) | 44 | `ID_Activo` | `ID_Propietario`, `ID_Custodio → usuarios_sistema` | Núcleo del inventario SGSI: atributos generales, CIA, criticidad, TRD, ICCN y Ley 1712 (Migración 003). |
| **Activos** | `incidentes` (`Incidente`) | 11 | `ID_Incidente` | `ID_Activo → activos` (`N:1`) | Registro histórico de incidentes de seguridad vinculados a activos afectados. |
| **Riesgos** | `riesgos` (`Riesgo`) | 13 | `ID_Riesgo` | — (`1:N` hacia `riesgo_activo` y evaluaciones) | Catálogo de escenarios de riesgo, amenaza, vulnerabilidad y tipología. |
| **Riesgos** | `riesgo_activo` (`RiesgoActivo`) | 8 | `id` | `id_riesgo → riesgos`, `ID_Activo → activos` | Tabla asociativa `N:M` entre activos de información y riesgos aplicables. |
| **Catálogos** | `niveles_probabilidad` | 6 | `ID_NivelProbabilidad` | — | Escala de probabilidad 1 a 5 (Rara vez a Casi seguro). |
| **Catálogos** | `niveles_impacto` | 6 | `ID_NivelImpacto` | — | Escala de impacto 1 a 5 (Insignificante a Catastrófico). |
| **Catálogos** | `nivelesriesgo` | 7 | `ID_NivelRiesgo` | — | Zonas de severidad de riesgo (BAJO, MODERADO, ALTO, EXTREMO) y rangos min/max. |
| **Catálogos** | `controles_seguridad` | 7 | `ID_Control` | — | Catálogo SoA de los 93 controles ISO/IEC 27002:2022 poblado vía Migración 004. |
| **Evaluación** | `evaluacion_riesgo_activo` | 17 | `ID_Evaluacion` | **10 FKs:** `ID_Riesgo`, `ID_Activo`, prob/imp/nivel inherente y residual, evaluadores inherente y residual | Tabla transaccional central del Wizard; persiste calificaciones, justificaciones, controles seleccionados y recomendaciones/tratamiento IA en campos estructurados JSON. |
| **Auditoría** | `auditorias` (`Auditoria`) | 11 | `id_auditoria` | `id_auditor_responsable → usuarios_sistema` | Planificación y ejecución de auditorías SGSI (`Planificada`, `En Curso`, `Finalizada`). |
| **Auditoría** | `hallazgos_auditoria` | 9 | `id_hallazgo` | `id_auditoria → auditorias` (`N:1`) | No conformidades mayores/menores y observaciones por cláusula ISO. |
| **Auditoría** | `planes_accion_correccion` | 8 | `id_plan` | `id_hallazgo → hallazgos_auditoria` (`N:1`) | Acciones correctivas, responsable, fecha compromiso y porcentaje de cierre. |
| **Evidencias** | `documentos_adjuntos` | 12 | `id_documento` | `subido_por → usuarios_auth` | Repositorio polimórfico de soportes y evidencias auditables (`entidad_tipo`, `entidad_id`). |

> **Discrepancia de esquema detectada y documentada (transparencia técnica):** Durante las pruebas de integración del 15 de diciembre de 2026 se identificó que algunas consultas SQL nativas en `smartauditoria_backend/app/routes/evaluacion_riesgos.py` consultan `nivelesprobabilidad.Valor_Numerico`, mientras que el modelo ORM en `models.py` declara la tabla `niveles_probabilidad` con la columna `Valor`. Esta divergencia histórica heredada de TI2 fue documentada como deuda técnica prioritaria para unificación mediante migración Alembic controlada antes del despliegue de `V4.0-TI3` a producción.
