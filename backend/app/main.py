"""Punto de entrada de la API."""

from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.config import (
    APP_DESCRIPCION,
    APP_NOMBRE,
    APP_VERSION,
    ORIGENES_PERMITIDOS,
)
from app.routers import dbc, licitaciones, reglas, trazabilidad

app = FastAPI(
    title=APP_NOMBRE,
    version=APP_VERSION,
    description=APP_DESCRIPCION,
)

# CORS: permite que el frontend (otro puerto) consulte esta API
app.add_middleware(
    CORSMiddleware,
    allow_origins=ORIGENES_PERMITIDOS,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(licitaciones.router)
app.include_router(dbc.router)
app.include_router(reglas.router)
app.include_router(trazabilidad.router)


@app.get("/api", tags=["Sistema"])
def raiz():
    return {"mensaje": APP_NOMBRE, "documentacion": "/docs"}


@app.get("/api/salud", tags=["Sistema"])
def salud():
    """Verifica que el servidor está funcionando."""
    return {"estado": "ok", "servicio": APP_NOMBRE, "version": APP_VERSION}


# --- Frontend compilado (solo existe después de `npm run build`) -------------
DIRECTORIO_FRONTEND = Path(__file__).resolve().parents[2] / "frontend" / "dist"

if DIRECTORIO_FRONTEND.is_dir():
    app.mount("/", StaticFiles(directory=DIRECTORIO_FRONTEND, html=True), name="frontend")