"""Reglas del flujo de 9 etapas: transiciones, etiquetas por etapa y efectos."""

from app.datos_demo import ETAPAS

NOMBRES = [e["nombre"] for e in ETAPAS]

GARANTIAS = ("Seriedad de Propuesta", "Cumplimiento de Contrato", "Funcionamiento de Maquinaria")
ETAPAS_CON_GARANTIAS = ("En Proceso", "Presentado", "Ganada", "Adjudicado", "Finalizado", "Cobranza")

# Etiquetas operativas propias de cada etapa (según el flujo de gestión de oportunidades)
ETIQUETAS_POR_ETAPA = {
    "En Proceso": [
        "Identificación Técnica",
        "Búsqueda de Proveedor",
        "Solicitud de Cotización Proveedor",
        "Elaboración de Presupuesto",
        "Llenado de Formularios y Planillas",
    ],
    "Adjudicado": [
        "Presentación Documentos Firma OC/Contrato",
        "Espera Firma de Contrato",
        "Confirmación de Precios y Stock",
        "Pago al Proveedor",
        "Envío Pendiente Proveedor",
        "Verificación de Condiciones Adicionales",
        "En Tránsito Internacional",
        "Nacionalización",
        "Compra Local",
    ],
    "Finalizado": ["Entrega en Proceso", "Observado", "Entregado", "Pendiente Facturación"],
    "Cobranza": ["Pendiente de Pago"],
}


class ReglaFlujoError(Exception):
    """Se lanza cuando un cambio incumple una regla del flujo."""


def opciones_cambio(etapa: str) -> tuple[str | None, str | None]:
    """Devuelve (etapa anterior, etapa siguiente) permitidas desde la etapa actual."""
    if etapa == "Cerrado":
        return None, None
    i = NOMBRES.index(etapa)
    anterior = NOMBRES[i - 1] if i > 0 else None
    siguiente = NOMBRES[i + 1] if i < len(NOMBRES) - 1 else None
    return anterior, siguiente


def etiquetas_permitidas(etapa: str) -> list[str]:
    if etapa in ("Nuevo", "Asignados", "Cerrado"):
        return []
    permitidas = list(ETIQUETAS_POR_ETAPA.get(etapa, []))
    if etapa in ETAPAS_CON_GARANTIAS:
        permitidas += list(GARANTIAS)
    return permitidas


def validar_cambio_etapa(lic: dict, destino: str, vendedor: str | None, prioridad: int | None) -> None:
    actual = lic["etapa"]
    etiquetas = lic["etiquetas"]

    if destino not in NOMBRES:
        raise ReglaFlujoError("La etapa indicada no existe.")
    if actual == "Cerrado":
        raise ReglaFlujoError("La oportunidad está cerrada y archivada; no admite más cambios.")

    i, j = NOMBRES.index(actual), NOMBRES.index(destino)
    if j not in (i - 1, i + 1):
        raise ReglaFlujoError("Solo se puede avanzar a la etapa siguiente o retroceder a la anterior.")
    if j < i:
        return  # un retroceso solo exige comentario

    if destino == "Asignados":
        if not (vendedor or lic.get("vendedor")):
            raise ReglaFlujoError("Para asignar la oportunidad debes indicar el ejecutivo de ventas responsable.")
        if not (prioridad or lic.get("prioridad")):
            raise ReglaFlujoError("Para asignar la oportunidad debes indicar su prioridad (Baja, Media o Alta).")

    if actual == "En Proceso" and lic["tipo"] == "SICOES" and "Seriedad de Propuesta" not in etiquetas:
        raise ReglaFlujoError(
            "Antes de presentar un proceso SICOES debe registrarse la garantía de Seriedad de Propuesta (etiqueta)."
        )

    if actual == "Adjudicado" and "Espera Firma de Contrato" in etiquetas:
        raise ReglaFlujoError(
            "El contrato u orden de compra aún no está firmado. Retira la etiqueta 'Espera Firma de Contrato' cuando se firme."
        )

    if actual == "Finalizado":
        if "Observado" in etiquetas:
            raise ReglaFlujoError("La entrega tiene observaciones pendientes (etiqueta 'Observado').")
        if "Entregado" not in etiquetas:
            raise ReglaFlujoError("La entrega aún no está completada: falta la etiqueta 'Entregado'.")

    if actual == "Cobranza":
        if "Pendiente de Pago" in etiquetas:
            raise ReglaFlujoError("El pago del cliente aún no está confirmado (etiqueta 'Pendiente de Pago').")
        pendientes = [t for t in etiquetas if t in GARANTIAS]
        if pendientes:
            raise ReglaFlujoError("Aún hay garantías sin devolver: " + ", ".join(pendientes) + ".")


def aplicar_efectos(lic: dict, origen: str, destino: str) -> None:
    """Cambios automáticos de etiquetas al cambiar de etapa."""
    if origen == "Finalizado" and destino == "Cobranza":
        retirar = ("Entrega en Proceso", "Observado", "Entregado", "Pendiente Facturación")
        lic["etiquetas"] = [t for t in lic["etiquetas"] if t not in retirar]
        if "Pendiente de Pago" not in lic["etiquetas"]:
            lic["etiquetas"].append("Pendiente de Pago")