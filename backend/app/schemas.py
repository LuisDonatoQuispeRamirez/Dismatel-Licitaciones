"""Modelos de datos (esquemas) que expone la API."""

from datetime import date

from pydantic import BaseModel


class Licitacion(BaseModel):
    id: int
    cuce: str
    objeto: str
    entidad: str
    monto_referencial: float
    fecha_limite: date
    etapa: str