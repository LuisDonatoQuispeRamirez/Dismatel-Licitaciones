"""Modelos de datos (esquemas) que expone la API."""

from datetime import date

from pydantic import BaseModel


class Etapa(BaseModel):
    numero: int
    nombre: str
    descripcion: str
    responsable: str


class Licitacion(BaseModel):
    id: int
    cuce: str  # CUCE (SICOES) o código del cliente privado
    tipo: str  # "SICOES" o "Privado"
    objeto: str
    entidad: str
    monto_referencial: float
    fecha_presentacion: date
    etapa: str  # nombre de una de las 9 etapas
    vendedor: str | None = None
    prioridad: int = 0  # 0 = sin asignar, 1 = Baja, 2 = Media, 3 = Alta
    etiquetas: list[str] = []