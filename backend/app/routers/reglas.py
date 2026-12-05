"""Endpoints del motor de reglas."""

from datetime import date
from typing import Literal

from fastapi import APIRouter, Query

from app.datos_demo import LICITACIONES
from app.schemas import Alerta, Garantias
from app.servicios.motor_reglas import ORDEN_SEVERIDAD, calcular_garantias, evaluar_alertas

router = APIRouter(prefix="/api", tags=["Motor de reglas"])


@router.get("/reglas/garantias", response_model=Garantias)
def garantias(
    monto: float = Query(..., ge=0, description="Monto referencial en Bs"),
    tipo: Literal["SICOES", "Privado"] = "SICOES",
):
    """Calcula las pólizas de Seriedad de Propuesta (1 %) y Cumplimiento de Contrato (7 %)."""
    return calcular_garantias(monto, tipo)


@router.get("/alertas", response_model=list[Alerta])
def alertas(hoy: date | None = Query(None, description="Fecha de referencia (por defecto, hoy)")):
    """Evalúa todas las reglas sobre todas las licitaciones."""
    todas: list[Alerta] = []
    for licitacion in LICITACIONES:
        todas.extend(evaluar_alertas(licitacion, hoy))
    return sorted(todas, key=lambda a: (ORDEN_SEVERIDAD[a.severidad], a.licitacion_id))