"""Endpoints de licitaciones."""

import re

from fastapi import APIRouter, HTTPException

from datetime import datetime

from app.datos_demo import ETAPAS, HISTORIAL, LICITACIONES
from app.schemas import Etapa, Licitacion, LicitacionNueva

router = APIRouter(prefix="/api", tags=["Licitaciones"])

# Formato del CUCE de SICOES, por ejemplo: 26-0412-00-1034567-1-1
PATRON_CUCE = re.compile(r"^\d{2}-\d{4}-\d{2}-\d{6,7}-\d-\d$")


@router.get("/etapas", response_model=list[Etapa])
def listar_etapas():
    """Devuelve las 9 etapas oficiales del flujo."""
    return ETAPAS


@router.get("/licitaciones", response_model=list[Licitacion])
def listar_licitaciones():
    """Devuelve todas las licitaciones (datos ficticios)."""
    return LICITACIONES


@router.get("/licitaciones/{licitacion_id}", response_model=Licitacion)
def obtener_licitacion(licitacion_id: int):
    """Devuelve una licitación por su id."""
    for licitacion in LICITACIONES:
        if licitacion["id"] == licitacion_id:
            return licitacion
    raise HTTPException(status_code=404, detail="Licitación no encontrada")


@router.post("/licitaciones", response_model=Licitacion, status_code=201)
def registrar_licitacion(datos: LicitacionNueva):
    """Registra una licitación nueva en la etapa 'Nuevo'."""
    if datos.tipo == "SICOES" and not PATRON_CUCE.match(datos.cuce):
        raise HTTPException(
            status_code=422,
            detail="El CUCE no tiene el formato esperado (ejemplo: 26-0412-00-1034567-1-1).",
        )

    if any(l["cuce"].lower() == datos.cuce.lower() for l in LICITACIONES):
        raise HTTPException(status_code=409, detail="Ya existe una licitación registrada con ese CUCE / código.")

    nueva = {
        "id": max((l["id"] for l in LICITACIONES), default=0) + 1,
        **datos.model_dump(),
        "etapa": "Nuevo",
        "vendedor": None,
        "prioridad": 0,
        "etiquetas": [],
    }
    LICITACIONES.insert(0, nueva)
    HISTORIAL[nueva["id"]] = [
        {
            "fecha": datetime.now().strftime("%Y-%m-%d %H:%M"),
            "tipo": "registro",
            "descripcion": "Registro de la oportunidad",
            "de_etapa": None,
            "a_etapa": "Nuevo",
            "comentario": f"Registrada desde el DBC adjunto: {datos.documento}"
            if datos.documento
            else "Registro manual de la oportunidad.",
            "responsable": "Ejecutivo de Ventas",
        }
    ]
    return nueva