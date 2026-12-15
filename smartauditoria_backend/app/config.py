import os
from dotenv import load_dotenv

# Cargar el archivo .env desde smartauditoria_backend/ y, como respaldo, desde la raíz del proyecto
backend_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
basedir = os.path.abspath(os.path.join(backend_dir, '..'))
load_dotenv(os.path.join(backend_dir, '.env'), override=False)
load_dotenv(os.path.join(basedir, '.env'), override=False)

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY') or ''
    
    # Configuración de base de datos desde variables de entorno
    # Motor oficial: MariaDB 10.11 (esquema sgsri_db). DATABASE_URL tiene prioridad.
    DATABASE_URL = os.environ.get('DATABASE_URL')
    
    if DATABASE_URL:
        SQLALCHEMY_DATABASE_URI = DATABASE_URL
    else:
        # Configuración MariaDB/MySQL por defecto alineada con docker-compose.yml (sgsri_db)
        DB_USER = os.environ.get('DB_USER', 'sgsri_user')
        DB_PASSWORD = os.environ.get('DB_PASSWORD') or ''
        DB_HOST = os.environ.get('DB_HOST', 'localhost')
        DB_PORT = os.environ.get('DB_PORT', '3306')
        DB_NAME = os.environ.get('DB_NAME', 'sgsri_db')
        
        SQLALCHEMY_DATABASE_URI = f'mysql+mysqlconnector://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}?auth_plugin=mysql_native_password&charset=utf8mb4'
    
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    # Configuración adicional para UTF-8 y optimización de pool de conexiones
    # Opciones de engine para SQLAlchemy (compatibles con mysql-connector-python)
    # Se evitan parámetros no soportados como read_timeout / write_timeout.
    SQLALCHEMY_ENGINE_OPTIONS = {
        'pool_pre_ping': True,
        'pool_recycle': 3600,
        'pool_size': 10,
        'max_overflow': 20,
        'pool_timeout': 30,
    }
    
    # Configuración para archivos
    UPLOAD_FOLDER = os.path.join(basedir, 'uploads')
    MAX_CONTENT_LENGTH = 10 * 1024 * 1024  # 10MB máximo