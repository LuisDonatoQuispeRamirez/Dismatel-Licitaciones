"""Endpoints de licitaciones (solo lectura en el Bloque 2)."""

from fastapi import APIRouter, HTTPException

from app.datos_demo import ETAPAS, LICITACIONES
from app.schemas import Etapa, Licitacion

router = APIRouter(prefix="/api", tags=["Licitaciones"])


@router.get("/etapas", response_model=list[Etapa])
def listar_etapas():
    """Devuelve las 9 etapas oficiales del flujo de Dismatel Bolivia S.R.L."""
    return ETAPAS


@router.get("/licitaciones", response_model=list[Licitacion])
def listar_licitaciones():
    """Devuelve todas las licitaciones."""
    return LICITACIONES


@router.get("/licitaciones/{licitacion_id}", response_model=Licitacion)
def obtener_licitacion(licitacion_id: int):
    """Devuelve una licitación por su id."""
    for licitacion in LICITACIONES:
        if licitacion["id"] == licitacion_id:
            return licitacion
    raise HTTPException(status_code=404, detail="Licitación no encontrada")