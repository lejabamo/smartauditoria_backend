# SmartAuditorIA V4.0 — Guía de Continuidad en Otro Computador y Revisión Controlada en VPS

**Rama de trabajo dedicada:** `feature/ti3-revision-vps-staging`  
**Rama congelada para inspección de la ingeniera auditora:** `feature/ti3-avance2-integracion` *(NO modificar mientras dure la auditoría)*  
**Fecha de corte:** 15 de diciembre de 2026  
**Clasificación:** Guía técnica operativa sanitizada *(sin credenciales, contraseñas, tokens ni IPs privadas)*

---

## 1. Propósito y Regla de Aislamiento de Ramas

Mientras la ingeniera auditora inspecciona la documentación y código congelado en `feature/ti3-avance2-integracion` (commit `bde0fc7`), esta rama independiente **`feature/ti3-revision-vps-staging`** permite continuar el trabajo en otro computador para:

1. Clonar el repositorio exactamente en el estado actual (código + 135 pruebas + Memoria Técnica Final).
2. Levantar y revisar localmente la funcionalidad completa y el proceso operativo SGSI (activos, carga masiva `.xlsm`, Dashboard, Wizard 8 pasos, Copilot CAG/RAG, auditorías y reportes).
3. Preparar y verificar la revisión controlada en el VPS/staging **sin alterar `main`/`master`, sin sobrescribir la rama de auditoría y sin modificar bases de datos institucionales reales sin respaldo y aprobación previa**.

---

## 2. Descarga y Configuración Inicial en el Otro Computador

### 2.1 Requisitos Previos
* **Git** (`>= 2.40`)
* **Python 3.12** (para `smartauditoria_backend` y `smartauditoria_engine`)
* **Node.js 20 LTS o 24** + `npm` (para `smartauditoria_frontend`)
* *(Opcional para staging integrado)* **Docker Desktop / Docker Compose v2**

### 2.2 Clonar la Rama Exacta y Configurar los 3 Remotos

Ejecutar en PowerShell (Windows) o Bash (Linux/macOS):

```powershell
# 1. Clonar directamente la rama dedicada de continuidad
git clone -b feature/ti3-revision-vps-staging https://github.com/lejabamo/smartauditoria_backend.git smartauditoria_project
cd smartauditoria_project

# 2. Renombrar remoto principal y vincular los 3 repositorios del ecosistema
git remote rename origin backend
git remote add frontend https://github.com/lejabamo/smartauditoria_frontend.git
git remote add engine https://github.com/lejabamo/smartauditoria_engine.git

# 3. Verificar rama y remotos
git branch --show-current
git remote -v
```

> **Resultado esperado:** Rama activa `feature/ti3-revision-vps-staging` con los tres remotos (`backend`, `frontend`, `engine`) configurados.

---

## 3. Instalación de Dependencias y Variables de Entorno (Sin Secretos en Git)

### 3.1 Backend Flask (`smartauditoria_backend`)

```powershell
cd smartauditoria_backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1    # En Linux/macOS: source .venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
pip install pytest
deactivate
cd ..
```

Crear `smartauditoria_backend/.env` localmente *(nunca subir a Git)*:

```env
FLASK_ENV=development
SECRET_KEY=<CLAVE_JWT_LOCAL_ALEATORIA>
DATABASE_URL=sqlite:///local_dev.db
IA_SERVICE_URL=http://127.0.0.1:8001/api/v1
ENGINE_API_KEY=<CLAVE_INTERNA_COMPARTIDA_CON_ENGINE>
```

### 3.2 Motor Inteligente FastAPI (`smartauditoria_engine`)

```powershell
cd smartauditoria_engine
python -m venv .venv
.\.venv\Scripts\Activate.ps1    # En Linux/macOS: source .venv/bin/activate
pip install --upgrade pip
pip install -e ".[dev]"
deactivate
cd ..
```

Crear `smartauditoria_engine/.env` localmente *(nunca subir a Git)*:

```env
ENGINE_HOST=127.0.0.1
ENGINE_PORT=8001
ENGINE_ENV=development
ENGINE_API_KEY=<CLAVE_INTERNA_COMPARTIDA_CON_BACKEND>
CHROMA_MODE=local
CHROMA_PERSIST_DIR=./chroma_db
# Opcional: dejar vacío para operar en Modo Autónomo Determinístico Local (CAG 93 controles)
# GEMINI_API_KEY=<SOLO_SI_AUTORIZADO>
```

### 3.3 Frontend React / Vite (`smartauditoria_frontend`)

```powershell
cd smartauditoria_frontend
npm ci
cd ..
```

Crear `smartauditoria_frontend/.env.local` localmente:

```env
VITE_API_URL=http://127.0.0.1:5000/api
```

---

## 4. Verificación Rápida de Línea Base (135 Pruebas + Build)

Antes de hacer cualquier ajuste o revisión en el nuevo equipo, confirmar que toda la línea base corre en verde:

```powershell
# 1. Backend (esperado: 51 passed)
.\smartauditoria_backend\.venv\Scripts\python.exe -m pytest smartauditoria_backend/tests -q

# 2. Motor IA (esperado: 35 passed)
.\smartauditoria_engine\.venv\Scripts\python.exe -m pytest smartauditoria_engine/tests -q

# 3. Frontend + Build producción (esperado: 49 passed, 0 errores TS/Vite)
cd smartauditoria_frontend
npx vitest run
npm run build
cd ..
```

---

## 5. Arrancar el Aplicativo Completo para Revisar Funcionalidad y Proceso

### Opción A — Ejecución Local por Terminales (Recomendada para depuración rápida)

Abrir **3 terminales independientes** desde la raíz `smartauditoria_project`:

* **Terminal 1 — Motor IA FastAPI (`:8001`):**
  ```powershell
  cd smartauditoria_engine
  .\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8001 --reload
  ```
* **Terminal 2 — Backend Core API Flask (`:5000`):**
  ```powershell
  cd smartauditoria_backend
  .\.venv\Scripts\python.exe run.py
  ```
* **Terminal 3 — Frontend SPA (`:5173`):**
  ```powershell
  cd smartauditoria_frontend
  npm run dev
  ```

Abrir en el navegador: `http://localhost:5173`

### Opción B — Orquestación Completa con Docker Compose (5 Contenedores)

Configurar un archivo `.env` en la raíz con `MYSQL_ROOT_PASSWORD`, `MYSQL_PASSWORD` y `DATABASE_URL` sintéticos y ejecutar:

```bash
docker compose up -d --build
docker compose ps
```

---

## 6. Recorrido Funcional y de Proceso SGSI a Validar en el Otro Computador

Seguir el flujo operativo oficial definido en [`docs/ti3/entrega_final/diagramas/proceso_sgsi_operativo_v4.bpmn`](entrega_final/diagramas/proceso_sgsi_operativo_v4.bpmn) y comprobar cada etapa:

| Paso del Proceso SGSI | Qué Validar en el Aplicativo | Historia Jira | Estado Actual / Punto de Revisión |
|---|---|---|---|
| **1. Acceso y Sesión** | Login JWT, cierre de sesión, revocación en servidor (`401 SESSION_REVOKED`) y aviso modal tras 14 min de inactividad (`60 s`). | `SCRUM-52` (`HU-031`) | Verificado en pruebas locales; validar experiencia continua en navegador. |
| **2. Ortografía y Navegación** | Recorrer menú lateral, Dashboard, Activos, Wizard, Riesgos, Auditoría y Reportes sin mojibake UTF-8 ni pantallas en blanco. | `SCRUM-53`, `54` | Verificar que `RouteErrorBoundary` aísla errores sin requerir F5. |
| **3. Inventario y Carga `.xlsm`** | Probar carga masiva con archivo sintético de 27 cabeceras (hoja `1. ACTIVOS DE INFORMACIÓN`), detección de fila/columna inválida y anti-duplicados. | `SCRUM-55`, `58` | Backend listo (`500` filas sin `413` ni macros); pendiente barra progreso UI (`55`) y ficha 27 cols (`58`). |
| **4. Dashboard Resiliente** | Verificar KPIs, 8 categorías homologadas MIPG/Cauca y comportamiento si falla un endpoint (tarjeta aislada + botón reintento). | `SCRUM-56` (`HU-035`) | Verificado en Vitest; revisar visualmente a `1366×768`. |
| **5. Wizard de Riesgos + IA** | Seleccionar activo → identificar amenaza/vulnerabilidad → valorar riesgo inherente → invocar Copilot (`evaluate-risk` y `suggest-controls`) → verificar `service_origin="smartauditoria_engine_cag"` → guardar evaluación y tratamiento. | `SCRUM-60`, `57` | Flujo vertical vivo probado; revisar pendientes UI: bloqueo pasos 1–6, buscador por `Nombre`, auto-scroll y reemplazo visual de `RiskMatrix4x5.tsx`. |
| **6. Contingencia / Fallback IA** | Detener temporalmente la Terminal 1 (`:8001`) y solicitar sugerencias en el Wizard → debe responder `HTTP 200` con controles mínimos ISO sin colgar la vista. | `SCRUM-60` | Confirmar operación degradada controlada. |
| **7. Auditorías y RBAC** | Probar `GET` y `PUT /api/auditorias/<id>` con rol `ADMIN`/`OPERADOR` (`200`) y con rol `CONSULTOR` (`403 Forbidden`). | `SCRUM-59` (`HU-038`) | API verificada; pendiente construir modales Ver Detalle y Editar en `AuditControl.tsx`. |
| **8. Reportes y Exportaciones** | Revisar `InformeRiesgos.tsx` y `TendenciasSeguridad.tsx` a `1366×768`. | `SCRUM-61` (`HU-040`) | Pendiente implementar filtros con chips, paginación y porcentajes en Recharts. |

---

## 7. Protocolo Seguro de Revisión en el VPS (Solo Lectura / Staging Controlado)

> **REGLA OBLIGATORIA:** No desplegar cambios de `feature/ti3-revision-vps-staging` directamente sobre la instancia productiva ni modificar la base de datos institucional sin respaldo previo y aprobación explícita.

### 7.1 Inspección de Solo Lectura en el VPS Actual (Línea Base TI2)

Al conectarse por SSH al servidor (`ssh <USUARIO_SSH>@<VPS_HOST>`):

```bash
# 1. Verificar estado de contenedores / servicios (SOLO LECTURA)
docker ps
# o si usa systemd:
# systemctl status smartauditoria-backend smartauditoria-engine nginx

# 2. Revisar salud de endpoints sin modificar estado
curl -sS -o /dev/null -w "Backend /api/health -> HTTP %{http_code}\n" http://127.0.0.1:5000/api/health
curl -sS -o /dev/null -w "Engine  /health     -> HTTP %{http_code}\n" http://127.0.0.1:8001/health

# 3. Inspeccionar logs recientes en busca de errores 500, 413 o fallos de conexión
docker logs --tail 100 smartauditoria_backend
docker logs --tail 100 smartauditoria_engine

# 4. Verificar esquema real de tablas de probabilidad (brecha documentada en Memoria Cap. 4.5)
# Confirmar nombre exacto de tabla (nivelesprobabilidad vs niveles_probabilidad) antes de diseñar migración Alembic.
```

### 7.2 Puntos Críticos a Comprobar en el VPS Antes de Cualquier Promoción V4.0

1. **Límite de carga Nginx (`client_max_body_size`):** Confirmar que Nginx permita al menos `50M` en el bloque `/api/activos/bulk-upload` para acompañar `MAX_BULK_UPLOAD_BYTES = 50 MB` del backend (`SCRUM-55`).
2. **Discrepancia de tablas SQL/ORM:** Confirmar en la base de datos del VPS si la tabla existente se llama `nivelesprobabilidad` o `niveles_probabilidad` y el nombre exacto de su columna numérica (`Valor_Numerico` vs. `Valor`) para preparar una migración Alembic segura y reversible.
3. **Clave interna `ENGINE_API_KEY`:** Confirmar que ambos servicios (`backend` y `engine`) comparten la misma variable de entorno y que el puerto `:8001` del motor IA NO queda expuesto públicamente a Internet (solo red interna Docker/localhost).
4. **Respaldo obligatorio previo a staging/despliegue:**
   ```bash
   # Ejecutar respaldo lógico ANTES de cualquier cambio futuro autorizado
   mysqldump -u <DB_USER> -p --single-transaction --routines --triggers sgsri_db > backup_sgsri_$(date +%Y%m%d_%H%M).sql
   ```

---

## 8. Flujo de Commits y Sincronización desde el Otro Computador

Todo cambio realizado en el otro equipo debe permanecer en **`feature/ti3-revision-vps-staging`** siguiendo el estándar obligatorio de Smart Commits (`AGENTS.md`):

```powershell
# 1. Revisar exactamente qué archivos cambiaron (NUNCA usar 'git add .')
git status

# 2. Agregar solo los archivos intencionales
git add <ruta/archivo_modificado>

# 3. Commit con clave Jira oficial
git commit -m "[SCRUM-XX][HU-YYY] <tipo>(<alcance>): <descripción concisa>"

# 4. Subir únicamente a la rama de continuidad (sin tocar feature/ti3-avance2-integracion ni main)
git push backend feature/ti3-revision-vps-staging
git push frontend feature/ti3-revision-vps-staging
git push engine feature/ti3-revision-vps-staging
```

### Documentos Clave de Referencia Ya Incluidos en Esta Rama
* Memoria Técnica Final completa (10 capítulos): `docs/ti3/entrega_final/SMARTAUDITORIA_MEMORIA_TECNICA_FINAL.md` (y versiones `.docx` / `.pdf`).
* Matriz de trazabilidad y pruebas (135 tests): `docs/ti3/avance_2/MATRIZ_TRAZABILIDAD_Y_PRUEBAS_AVANCE2.md`.
* Evaluación empírica RAG/CAG: `docs/ti3/avance_2/EVALUACION_RAG_CAG_AVANCE2.md`.
* Modelo BPMN 2.0 formal: `docs/ti3/entrega_final/diagramas/proceso_sgsi_operativo_v4.bpmn`.
