"""Endpoints de detalle, cambio de etapa y etiquetas (con historial de trazabilidad)."""

from datetime import date, datetime

from fastapi import APIRouter, HTTPException, Query

from app.datos_demo import ETAPAS, HISTORIAL, LICITACIONES
from app.schemas import CambioEtapa, CambioEtiqueta, DetalleLicitacion
from app.servicios import flujo
from app.servicios.motor_reglas import calcular_garantias, evaluar_alertas

router = APIRouter(prefix="/api/licitaciones", tags=["Trazabilidad y gestión de etapas"])


def _buscar(licitacion_id: int) -> dict:
    for lic in LICITACIONES:
        if lic["id"] == licitacion_id:
            return lic
    raise HTTPException(status_code=404, detail="Licitación no encontrada")


def _ahora() -> str:
    return datetime.now().strftime("%Y-%m-%d %H:%M")


def _responsable(etapa: str) -> str:
    return next(e["responsable"] for e in ETAPAS if e["nombre"] == etapa)


def _detalle(lic: dict, hoy: date | None) -> DetalleLicitacion:
    anterior, siguiente = flujo.opciones_cambio(lic["etapa"])
    return DetalleLicitacion(
        licitacion=lic,
        historial=HISTORIAL.get(lic["id"], []),
        garantias=calcular_garantias(lic["monto_referencial"], lic["tipo"]),
        alertas=evaluar_alertas(lic, hoy),
        etapa_anterior=anterior,
        etapa_siguiente=siguiente,
        etiquetas_disponibles=[t for t in flujo.etiquetas_permitidas(lic["etapa"]) if t not in lic["etiquetas"]],
    )


@router.get("/{licitacion_id}/detalle", response_model=DetalleLicitacion)
def detalle(licitacion_id: int, hoy: date | None = Query(None)):
    """Detalle completo: datos, historial, pólizas y alertas."""
    return _detalle(_buscar(licitacion_id), hoy)


@router.post("/{licitacion_id}/etapa", response_model=DetalleLicitacion)
def cambiar_etapa(licitacion_id: int, datos: CambioEtapa, hoy: date | None = Query(None)):
    """Cambia la etapa (avanzar o retroceder una) y registra el comentario en el historial."""
    lic = _buscar(licitacion_id)
    origen = lic["etapa"]
    destino = datos.etapa_nueva

    try:
        flujo.validar_cambio_etapa(lic, destino, datos.vendedor, datos.prioridad)
    except flujo.ReglaFlujoError as error:
        raise HTTPException(status_code=409, detail=str(error))

    if destino == "Asignados":
        if datos.vendedor:
            lic["vendedor"] = datos.vendedor.strip()
        if datos.prioridad:
            lic["prioridad"] = datos.prioridad

    flujo.aplicar_efectos(lic, origen, destino)
    retrocede = flujo.NOMBRES.index(destino) < flujo.NOMBRES.index(origen)
    lic["etapa"] = destino

    HISTORIAL.setdefault(lic["id"], []).append(
        {
            "fecha": _ahora(),
            "tipo": "etapa",
            "descripcion": f"{'Retroceso' if retrocede else 'Cambio'} de etapa: {origen} → {destino}",
            "de_etapa": origen,
            "a_etapa": destino,
            "comentario": datos.comentario,
            "responsable": _responsable(destino),
        }
    )
    return _detalle(lic, hoy)


@router.post("/{licitacion_id}/etiquetas", response_model=DetalleLicitacion)
def cambiar_etiqueta(licitacion_id: int, datos: CambioEtiqueta, hoy: date | None = Query(None)):
    """Agrega o retira una etiqueta operativa, dejando constancia en el historial."""
    lic = _buscar(licitacion_id)
    etapa = lic["etapa"]

    if etapa == "Cerrado":
        raise HTTPException(status_code=409, detail="La oportunidad está cerrada y archivada; no admite cambios.")

    if datos.accion == "agregar":
        if datos.etiqueta not in flujo.etiquetas_permitidas(etapa):
            raise HTTPException(status_code=409, detail=f"La etiqueta '{datos.etiqueta}' no corresponde a la etapa {etapa}.")
        if datos.etiqueta in lic["etiquetas"]:
            raise HTTPException(status_code=409, detail="Esa etiqueta ya está activa.")
        lic["etiquetas"].append(datos.etiqueta)
        descripcion = f"Etiqueta agregada: {datos.etiqueta}"
    else:
        if datos.etiqueta not in lic["etiquetas"]:
            raise HTTPException(status_code=409, detail="Esa etiqueta no está activa en la oportunidad.")
        lic["etiquetas"].remove(datos.etiqueta)
        descripcion = f"Etiqueta retirada: {datos.etiqueta}"

    HISTORIAL.setdefault(lic["id"], []).append(
        {
            "fecha": _ahora(),
            "tipo": "etiqueta",
            "descripcion": descripcion,
            "de_etapa": None,
            "a_etapa": etapa,
            "comentario": None,
            "responsable": _responsable(etapa),
        }
    )
    return _detalle(lic, hoy)