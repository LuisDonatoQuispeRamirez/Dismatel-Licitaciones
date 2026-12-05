"""Modelos de datos (esquemas) que expone la API."""

from datetime import date
from typing import Literal

from pydantic import BaseModel, Field


class Etapa(BaseModel):
    numero: int
    nombre: str
    descripcion: str
    responsable: str


class Licitacion(BaseModel):
    id: int
    cuce: str  # CUCE (SICOES) o código del cliente privado
    tipo: str  # "SICOES" o "Privado"
    modalidad: str | None = None
    objeto: str
    entidad: str
    monto_referencial: float
    fecha_presentacion: date
    etapa: str  # nombre de una de las 9 etapas
    vendedor: str | None = None
    prioridad: int = 0  # 0 = sin asignar, 1 = Baja, 2 = Media, 3 = Alta
    etiquetas: list[str] = []
    documento: str | None = None  # nombre del DBC adjunto


class LicitacionNueva(BaseModel):
    """Datos necesarios para registrar una licitación (etapa Nuevo)."""

    cuce: str = Field(min_length=3, max_length=40)
    tipo: Literal["SICOES", "Privado"]
    modalidad: str | None = Field(default=None, max_length=80)
    objeto: str = Field(min_length=10, max_length=300)
    entidad: str = Field(min_length=3, max_length=150)
    monto_referencial: float = Field(gt=0)
    fecha_presentacion: date
    documento: str | None = None


class CampoExtraido(BaseModel):
    campo: str  # nombre técnico, coincide con el formulario
    etiqueta: str  # nombre legible
    valor: str
    confianza: float  # entre 0 y 1


class ResultadoOCR(BaseModel):
    archivo: str
    paginas: int
    tiempo_ms: int
    confianza_global: float
    texto_reconocido: list[str]
    campos: list[CampoExtraido]
    datos: LicitacionNueva


class Garantias(BaseModel):
    monto_base: float
    porcentaje_seriedad: float
    seriedad: float
    porcentaje_cumplimiento: float
    cumplimiento: float
    total: float
    exigidas_por_defecto: bool
    nota: str


class Alerta(BaseModel):
    licitacion_id: int
    cuce: str
    severidad: Literal["critica", "advertencia", "info"]
    codigo: str
    titulo: str
    detalle: str