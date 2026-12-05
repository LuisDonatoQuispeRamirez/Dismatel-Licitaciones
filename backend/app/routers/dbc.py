"""Endpoints del módulo de ingesta de DBC (OCR simulado)."""

import asyncio

from fastapi import APIRouter, File, HTTPException, UploadFile

from app.config import TAMANO_MAXIMO_MB
from app.schemas import ResultadoOCR
from app.servicios.ocr_simulado import simular_ocr

router = APIRouter(prefix="/api/dbc", tags=["Ingesta de DBC (OCR simulado)"])


@router.post("/analizar", response_model=ResultadoOCR)
async def analizar_dbc(archivo: UploadFile = File(...)):
    """Recibe un PDF, lo valida y devuelve los datos extraídos (simulados)."""
    nombre = archivo.filename or "documento.pdf"

    if not nombre.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Solo se admiten archivos con extensión .pdf.")

    contenido = await archivo.read()

    if len(contenido) == 0:
        raise HTTPException(status_code=400, detail="El archivo está vacío.")
    if len(contenido) > TAMANO_MAXIMO_MB * 1024 * 1024:
        raise HTTPException(status_code=413, detail=f"El archivo supera el máximo de {TAMANO_MAXIMO_MB} MB.")
    if not contenido.startswith(b"%PDF"):
        raise HTTPException(status_code=400, detail="El archivo no es un PDF válido.")

    await asyncio.sleep(1.5)  # simula el tiempo de procesamiento del OCR
    return simular_ocr(nombre, len(contenido))


@router.get("/ejemplo", response_model=ResultadoOCR)
async def dbc_ejemplo(indice: int = 0):
    """Devuelve el resultado de un DBC de ejemplo (sin subir un PDF)."""
    await asyncio.sleep(1.2)
    return simular_ocr(f"DBC_ejemplo_{indice % 5 + 1}.pdf", 1000 + indice, plantilla=indice)