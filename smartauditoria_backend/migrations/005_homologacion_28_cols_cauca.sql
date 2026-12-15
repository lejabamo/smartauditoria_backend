-- ==============================================================================
-- Migración 005: Homologación Institucional 28 Columnas Gobernación del Cauca
-- SCRUM-58 / HU-037 — Compatible con MariaDB 10.11 / MySQL 8.0+
-- Idempotente: ADD COLUMN IF NOT EXISTS (seguro en reejecución)
-- ==============================================================================

ALTER TABLE activos ADD COLUMN IF NOT EXISTS serial VARCHAR(100) NULL;
ALTER TABLE activos ADD COLUMN IF NOT EXISTS secretaria VARCHAR(150) NULL;
ALTER TABLE activos ADD COLUMN IF NOT EXISTS grupo_interno VARCHAR(150) NULL;
ALTER TABLE activos ADD COLUMN IF NOT EXISTS marca VARCHAR(100) NULL;
ALTER TABLE activos ADD COLUMN IF NOT EXISTS modelo VARCHAR(100) NULL;
ALTER TABLE activos ADD COLUMN IF NOT EXISTS valor_confidencialidad TINYINT NULL;
ALTER TABLE activos ADD COLUMN IF NOT EXISTS valor_integridad TINYINT NULL;
ALTER TABLE activos ADD COLUMN IF NOT EXISTS valor_disponibilidad TINYINT NULL;
ALTER TABLE activos ADD COLUMN IF NOT EXISTS promedio_cia DECIMAL(4,2) NULL;
