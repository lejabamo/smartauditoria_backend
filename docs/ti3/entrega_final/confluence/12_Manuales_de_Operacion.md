# 12. Despliegue, Operación y Manuales de Usuario y Mantenimiento

| Metadato Confluence | Valor |
|---|---|
| **Documento Fuente Canónico** | `docs/ti3/entrega_final/SMARTAUDITORIA_MEMORIA_TECNICA_FINAL.md` |
| **Versión** | `1.0.0-RC` |
| **Fecha de Actualización** | `2026-12-15` |
| **Responsable Técnico** | Ing. Leonardo Javier Bastidas Moreno |
| **Docente Trabajo Integrador III** | Luis Yovany Romo Portilla (Universidad del Valle) |
| **Estado de Publicación Confluence** | Lista para importación *(espacio `smartauditoria.atlassian.net/wiki` responde `HTTP 404` al corte)* |
| **Referencias Jira / GitHub** | `SCRUM-48`, `SCRUM-52..61` |
| **Evidencias Asociadas** | `docker-compose.yml`, `capturas/*.png`, `diagramas/arquitectura_despliegue.svg` |

---

## CAPÍTULO 8. DESPLIEGUE, OPERACIÓN Y MANUALES

### 8.1 Separación de Ambientes y Política de Promoción

SmartAuditorIA distingue rigurosamente entre tres estados operativos:
1. **Producción VPS (Congelado en TI2 V3.x):** Instancia institucional operativa no alterada durante el Avance 2 para proteger la integridad de los datos existentes. La disponibilidad de `/api/health` (`HTTP 200`) se trata exclusivamente como prueba de vida básica, nunca como certificación de integración funcional.
2. **Staging Docker Compose (`docker-compose.yml`):** Orquestación portable de 5 contenedores (`smartauditoria_db` MariaDB 10.11, `smartauditoria_chroma` Chroma 0.5.3, `smartauditoria_backend` Flask/Gunicorn `:5000`, `smartauditoria_engine` FastAPI/Uvicorn `:8001` con usuario no-root `engine` UID `1000`, y `smartauditoria_frontend` Nginx `:5173→80`). Es el ambiente obligatorio previo a producción para pruebas E2E con datos sintéticos.
3. **Desarrollo Local Verificado (`feature/ti3-avance2-integracion`):** Entornos virtuales Python `3.12` aislados por repositorio y Node `v24`, ejecutando las 135 pruebas locales sin requerir servicios externos.

### 8.2 Manual de Instalación, Configuración y Operación de Servicios

#### Variables de Entorno Requeridas (Sin Exposición de Secretos)

Todas las credenciales y claves se inyectan exclusivamente por variables de entorno (`.env` excluido del repositorio mediante `.gitignore`):

| Servicio | Variables Obligatorias | Propósito |
|---|---|---|
| **Base de Datos** | `MYSQL_ROOT_PASSWORD`, `MYSQL_DATABASE`, `MYSQL_USER`, `MYSQL_PASSWORD` | Inicialización segura de MariaDB 10.11 (`sgsri_db`). |
| **Backend Flask** | `DATABASE_URL`, `SECRET_KEY`, `IA_SERVICE_URL`, `ENGINE_API_KEY`, `FLASK_ENV` | Conexión SQLAlchemy, firma JWT `HS256` y autenticación hacia el motor IA. |
| **Engine FastAPI** | `ENGINE_API_KEY`, `CHROMA_MODE`, `CHROMA_PERSIST_DIR`, `GEMINI_API_KEY` *(opcional)* | Barrera perimetral `X-API-KEY`, almacenamiento vectorial y activación opcional de Gemini. |
| **Frontend SPA** | `VITE_API_URL` | Endpoint base del API consumido por Axios en tiempo de compilación. |

#### Arranque Orquestado y Verificación de Salud

```bash
# 1. Levantar la pila completa en entorno staging / local Docker
docker compose up -d --build

# 2. Verificar estado de los 5 contenedores y healthchecks
docker compose ps

# 3. Verificación rápida de salud (sin exponer claves en logs)
curl -f http://localhost:5000/api/health
curl -f http://localhost:8001/health
```

#### Procedimiento de Respaldo, Recuperación y Rollback

1. **Respaldo previo obligatorio:** Antes de aplicar migraciones SQL/Alembic o actualizar contenedores en staging/producción, generar volcado lógico de MariaDB (`mysqldump --single-transaction --routines --triggers`) y copia archivada del directorio persistente `./data/chroma`.
2. **Promoción controlada:** Construir imágenes desde un *tag* Git verificado tras aprobación de Pull Request y ejecución verde de suites de prueba.
3. **Rollback determinístico:** En caso de regresión detectada tras despliegue, restaurar la etiqueta anterior del contenedor (`docker compose up -d`) y revertir el esquema de base de datos desde el volcado verificado previo a la ventana de cambio.

### 8.3 Manual Operativo por Módulo y Evidencia Visual del Aplicativo

La operación cotidiana de SmartAuditorIA sigue un flujo secuencial por perfiles:

1. **Gestión de Usuarios y Sesiones (`Usuarios.tsx` — Solo `ADMIN`):** Permite crear cuentas institucionales, asignar uno de los tres roles RBAC y activar o inactivar usuarios. Las sesiones inactivas durante 14 minutos muestran un aviso modal de 60 segundos antes de revocar el token en servidor.
2. **Inventario y Carga Masiva de Activos (`Activos.tsx` — `ADMIN`/`OPERADOR`):** Permite el registro individual y la importación masiva de la plantilla oficial `.xlsm` (27 cabeceras). El motor descarta cualquier macro, normaliza la escala CIA 1–5, omite duplicados y entrega un reporte detallado por fila y columna ante inconsistencias.
3. **Dashboard Ejecutivo (`Dashboard.tsx` — Todos los roles):** Presenta los KPIs de inventario, distribución de activos por las 8 categorías homologadas y resumen de criticidad con aislamiento de fallos por tarjeta y botón de reintento individual.
4. **Evaluación Guiada de Riesgos (`RiskAssessmentWizard.tsx` — `ADMIN`/`OPERADOR`):** Guía al evaluador en 8 pasos (selección de activo, amenaza/vulnerabilidad, valoración inherente, recomendación IA de controles ISO 27002, valoración residual, tratamiento, plan de acción y confirmación).
5. **Matriz de Riesgos, Auditoría y Reportes (`Riesgos.tsx`, `AuditControl.tsx`, `Reportes.tsx`):** Permiten visualizar la concentración de riesgos, dar seguimiento a hallazgos de auditoría con control RBAC estricto y exportar informes ejecutivos.
6. **Administración del Motor IA y Diagnóstico de Errores:** Si `GET /health` en `:8001` no responde o retorna `403`, verificar `ENGINE_API_KEY` sincronizada entre Backend y Engine; si `GEMINI_API_KEY` está ausente o sin cuota, el motor conmuta automáticamente al modo autónomo determinístico local (`service_origin = "smartauditoria_engine_cag"`), y si el contenedor Engine cae por completo, `RAGClientV2` preserva la operación del Wizard con controles mínimos ISO 27002.

#### Galería de Capturas Reales del Aplicativo

![Figura 13. Captura Real — Dashboard Ejecutivo de SmartAuditorIA](../capturas/dashboard_fixed.png)

*Figura 13. Captura real del módulo Dashboard Ejecutivo de SmartAuditorIA (línea base operativa verificada).*

![Figura 14. Captura Real — Gestión e Inventario de Activos de Información](../capturas/activos_fixed.png)

*Figura 14. Captura real del módulo de Inventario de Activos de Información.*

![Figura 15. Captura Real — Wizard de Evaluación de Riesgos Asistido por IA](../capturas/wizard_fixed.png)

*Figura 15. Captura real del Wizard de Evaluación de Riesgos con asistencia normativa del Copilot.*

![Figura 16. Captura Real — Visualización de Matriz de Riesgos y Reportes](../capturas/riesgos_matrix_section.png)

*Figura 16. Captura real de la vista de Matriz de Riesgos (pendiente de completar sustitución visual definitiva a 5×5 DAFP V7 en `SCRUM-57`).*

![Figura 17. Captura Real — Módulo de Reportes Analíticos](../capturas/reportes_section.png)

*Figura 17. Captura real del módulo de Reportes Analíticos de SmartAuditorIA.*

![Figura 18. Captura Real — Gestión de Usuarios y Roles RBAC](../capturas/usuarios_fixed.png)

*Figura 18. Captura real del módulo de Administración de Usuarios y Roles RBAC.*

---
