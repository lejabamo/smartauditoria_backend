"""
mariadb_test_helper.py — Utilidades compartidas para ejecutar pruebas de integración
de SmartAuditorIA Backend contra una base de datos independiente en MariaDB 10.11.

Reglas de seguridad:
- Requiere explícitamente un motor MySQL/MariaDB (nunca SQLite en integración).
- Valida que el nombre del esquema destino contenga 'test' (por ejemplo, sgsri_test_db)
  antes de ejecutar limpieza/recreación de tablas y vistas.
"""

from __future__ import annotations

import os
from pathlib import Path
from urllib.parse import urlparse

from dotenv import load_dotenv
from sqlalchemy import text

BACKEND_DIR = Path(__file__).resolve().parent.parent
PROJECT_ROOT = BACKEND_DIR.parent

# Cargar variables locales (sin sobrescribir variables ya inyectadas por CI/entorno)
load_dotenv(BACKEND_DIR / ".env", override=False)
load_dotenv(PROJECT_ROOT / ".env", override=False)

DEFAULT_MARIADB_TEST_URI = (
    "mysql+pymysql://sgsri_user:local_sgsri_synth_2026@127.0.0.1:3307/sgsri_test_db?charset=utf8mb4"
)


def get_mariadb_test_uri() -> str:
    """Retorna la URI de pruebas en MariaDB validando motor y aislamiento de esquema."""
    uri = os.environ.get("TEST_DATABASE_URL") or DEFAULT_MARIADB_TEST_URI
    parsed = urlparse(uri)
    scheme = (parsed.scheme or "").lower()
    if not (scheme.startswith("mysql") or scheme.startswith("mariadb")):
        raise RuntimeError(
            f"Las pruebas de integración deben ejecutarse contra MariaDB/MySQL, no '{scheme}'. "
            f"Configure TEST_DATABASE_URL hacia una base de pruebas MariaDB."
        )

    db_name = (parsed.path or "").lstrip("/")
    if "test" not in db_name.lower():
        raise RuntimeError(
            f"Por seguridad, TEST_DATABASE_URL debe apuntar a un esquema de pruebas "
            f"(nombre con 'test'), pero apunta a '{db_name}'."
        )
    return uri


def build_mariadb_test_config(secret_key: str, jwt_secret_key: str | None = None):
    """Construye una clase Config de Flask apuntando a la BD de pruebas MariaDB."""
    uri = get_mariadb_test_uri()

    class MariaDBTestConfig:
        TESTING = True
        SQLALCHEMY_DATABASE_URI = uri
        SECRET_KEY = secret_key
        JWT_SECRET_KEY = jwt_secret_key or secret_key
        SQLALCHEMY_TRACK_MODIFICATIONS = False
        SQLALCHEMY_ENGINE_OPTIONS = {
            "pool_pre_ping": True,
        }

    return MariaDBTestConfig


def _drop_all_objects_in_test_schema(db) -> None:
    """Elimina vistas y tablas en el esquema de pruebas MariaDB de forma determinística."""
    current_db = db.session.execute(text("SELECT DATABASE()")).scalar()
    if not current_db or "test" not in str(current_db).lower():
        raise RuntimeError(
            f"Se abortó la limpieza de esquema: la base activa '{current_db}' no es una BD de pruebas."
        )

    db.session.execute(text("SET FOREIGN_KEY_CHECKS = 0"))
    try:
        rows = db.session.execute(
            text(
                "SELECT table_name, table_type "
                "FROM information_schema.tables "
                "WHERE table_schema = DATABASE()"
            )
        ).fetchall()

        for table_name, table_type in rows:
            safe_name = str(table_name).replace("`", "``")
            if str(table_type).upper() == "VIEW":
                db.session.execute(text(f"DROP VIEW IF EXISTS `{safe_name}`"))
            else:
                db.session.execute(text(f"DROP TABLE IF EXISTS `{safe_name}`"))
        db.session.commit()
    finally:
        db.session.execute(text("SET FOREIGN_KEY_CHECKS = 1"))
        db.session.commit()


def reset_mariadb_test_schema(db) -> None:
    """Reinicia limpiamente el esquema MariaDB de pruebas y recrea las tablas ORM."""
    _drop_all_objects_in_test_schema(db)
    db.create_all()


def teardown_mariadb_test_schema(db) -> None:
    """Limpia sesión, objetos del esquema de pruebas y pool de conexiones."""
    try:
        db.session.rollback()
        _drop_all_objects_in_test_schema(db)
    finally:
        db.session.remove()
        db.engine.dispose()
