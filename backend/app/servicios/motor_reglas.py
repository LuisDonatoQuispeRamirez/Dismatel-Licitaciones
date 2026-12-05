"""Motor de reglas de negocio: cálculo de garantías (pólizas) y alertas."""

from datetime import date
from decimal import ROUND_HALF_UP, Decimal

from app.config import (
    DIAS_ALERTA_ADVERTENCIA,
    DIAS_ALERTA_CRITICA,
    PORCENTAJE_CUMPLIMIENTO,
    PORCENTAJE_SERIEDAD,
)
from app.schemas import Alerta, Garantias

ETAPAS_ANTES_DE_PRESENTAR = ("Nuevo", "Asignados", "En Proceso")
GARANTIAS_ETIQUETAS = ("Seriedad de Propuesta", "Cumplimiento de Contrato", "Funcionamiento de Maquinaria")
ORDEN_SEVERIDAD = {"critica": 0, "advertencia": 1, "info": 2}


def _porcentaje(monto: float, tasa: float) -> float:
    """Calcula monto * tasa con redondeo a 2 decimales (sin errores de coma flotante)."""
    valor = Decimal(str(monto)) * Decimal(str(tasa))
    return float(valor.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP))


def calcular_garantias(monto: float, tipo: str = "SICOES") -> Garantias:
    seriedad = _porcentaje(monto, PORCENTAJE_SERIEDAD)
    cumplimiento = _porcentaje(monto, PORCENTAJE_CUMPLIMIENTO)
    exigidas = tipo == "SICOES"

    if exigidas:
        nota = (
            "Ambas garantías se estiman sobre el monto referencial. El monto definitivo del cumplimiento "
            "se confirma sobre el contrato adjudicado y según lo que indique el DBC."
        )
    else:
        nota = (
            "En procesos de clientes privados, la exigencia de garantías la define el cliente en su "
            "requerimiento. Cálculo referencial."
        )

    return Garantias(
        monto_base=monto,
        porcentaje_seriedad=PORCENTAJE_SERIEDAD,
        seriedad=seriedad,
        porcentaje_cumplimiento=PORCENTAJE_CUMPLIMIENTO,
        cumplimiento=cumplimiento,
        total=round(seriedad + cumplimiento, 2),
        exigidas_por_defecto=exigidas,
        nota=nota,
    )


def evaluar_alertas(lic: dict, hoy: date | None = None) -> list[Alerta]:
    hoy = hoy or date.today()
    etapa = lic["etapa"]
    tipo = lic["tipo"]
    etiquetas = lic.get("etiquetas", [])
    alertas: list[Alerta] = []

    def agregar(severidad: str, codigo: str, titulo: str, detalle: str) -> None:
        alertas.append(
            Alerta(
                licitacion_id=lic["id"],
                cuce=lic["cuce"],
                severidad=severidad,
                codigo=codigo,
                titulo=titulo,
                detalle=detalle,
            )
        )

    # R1: plazo de presentación (solo mientras la propuesta no fue presentada)
    if etapa in ETAPAS_ANTES_DE_PRESENTAR:
        limite = lic["fecha_presentacion"]
        if isinstance(limite, str):
            limite = date.fromisoformat(limite)
        dias = (limite - hoy).days
        if dias < 0:
            agregar("critica", "R1-PLAZO", "Plazo de presentación vencido",
                    f"La fecha límite pasó hace {-dias} día(s) y la propuesta aún no fue presentada.")
        elif dias == 0:
            agregar("critica", "R1-PLAZO", "La propuesta vence hoy",
                    "Hoy es la fecha límite de presentación y la propuesta aún no fue presentada.")
        elif dias <= DIAS_ALERTA_CRITICA:
            agregar("critica", "R1-PLAZO", "Plazo de presentación muy próximo",
                    f"Quedan {dias} día(s) para presentar la propuesta.")
        elif dias <= DIAS_ALERTA_ADVERTENCIA:
            agregar("advertencia", "R1-PLAZO", "Plazo de presentación próximo",
                    f"Quedan {dias} día(s) para presentar la propuesta.")

    # R2: asignación de ejecutivo
    if etapa == "Nuevo":
        agregar("info", "R2-ASIGNACION", "Pendiente de asignación",
                "El Gerente General debe asignar un ejecutivo de ventas para iniciar el análisis.")
    elif not lic.get("vendedor"):
        agregar("advertencia", "R2-ASIGNACION", "Sin ejecutivo asignado",
                "La oportunidad avanzó de etapa pero no tiene un ejecutivo responsable.")

    # R3: garantía de seriedad en procesos SICOES
    if tipo == "SICOES" and etapa in ("En Proceso", "Presentado", "Ganada") and "Seriedad de Propuesta" not in etiquetas:
        agregar("advertencia", "R3-GARANTIA-SERIEDAD", "Falta la garantía de Seriedad de Propuesta",
                "Los procesos SICOES requieren registrar la etiqueta de la garantía de Seriedad de Propuesta.")

    # R4: garantía de cumplimiento en procesos SICOES adjudicados
    if tipo == "SICOES" and etapa in ("Adjudicado", "Finalizado") and "Cumplimiento de Contrato" not in etiquetas:
        agregar("advertencia", "R4-GARANTIA-CUMPLIMIENTO", "Falta la garantía de Cumplimiento de Contrato",
                "Registra la etiqueta de la garantía de Cumplimiento de Contrato para este proceso adjudicado.")

    # R5: facturación pendiente
    if etapa == "Finalizado" and "Pendiente Facturación" in etiquetas:
        agregar("advertencia", "R5-FACTURACION", "Factura pendiente de emitir",
                "La entrega concluyó pero la factura aún no fue emitida. Al emitirla, pasa a Cobranza.")

    # R6: cobranza y devolución de garantías
    if etapa == "Cobranza":
        if "Pendiente de Pago" in etiquetas:
            agregar("info", "R6-COBRANZA", "Pago pendiente del cliente",
                    "Contabilidad debe confirmar el pago y retirar la etiqueta 'Pendiente de Pago'.")
        pendientes = [t for t in etiquetas if t in GARANTIAS_ETIQUETAS]
        if pendientes:
            agregar("info", "R6-COBRANZA", "Garantías pendientes de devolución",
                    "Aún no se devuelven: " + ", ".join(pendientes) + ". El proceso no puede cerrarse hasta entonces.")

    return alertas