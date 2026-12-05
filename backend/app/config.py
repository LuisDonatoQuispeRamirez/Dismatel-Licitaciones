"""Configuración general de la API."""

APP_NOMBRE = "API de Gestión de Licitaciones - Dismatel Bolivia S.R.L."
APP_VERSION = "0.3.0"
APP_DESCRIPCION = (
    "Prototipo para la automatización de la gestión de licitaciones "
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


# Motor de reglas: garantías (pólizas)
PORCENTAJE_SERIEDAD = 0.01  # 1 % - Seriedad de Propuesta
PORCENTAJE_CUMPLIMIENTO = 0.07  # 7 % - Cumplimiento de Contrato

# Motor de reglas: alertas de plazo (días antes de la fecha de presentación)
DIAS_ALERTA_CRITICA = 3
DIAS_ALERTA_ADVERTENCIA = 7