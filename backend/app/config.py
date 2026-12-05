"""Configuración general de la API."""

APP_NOMBRE = "API de Gestión de Licitaciones - Dismatel Bolivia S.R.L."
APP_VERSION = "0.3.0"
APP_DESCRIPCION = (
    "Prototipo (MPV) para la automatización de la gestión de licitaciones "
    "públicas y el seguimiento precontractual (SICOES / D.S. 0181). "
    "Datos ficticios con fines académicos."
)

# Orígenes del frontend (Vite usa el puerto 5173) autorizados a consumir la API
ORIGENES_PERMITIDOS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

# Tamaño máximo permitido para los DBC subidos
TAMANO_MAXIMO_MB = 10