"""Datos ficticios en memoria."""

# Las 9 etapas oficiales del flujo de gestión de licitaciones de Dismatel Bolivia S.R.L.
ETAPAS = [
    {"numero": 1, "nombre": "Nuevo", "descripcion": "Registro de la oportunidad", "responsable": "Ejecutivo de Ventas"},
    {"numero": 2, "nombre": "Asignados", "descripcion": "Asignación a ejecutivo", "responsable": "Gerente General"},
    {"numero": 3, "nombre": "En Proceso", "descripcion": "Análisis, OCR de DBC y cálculo de pólizas (1 % y 7 %)", "responsable": "Ejecutivo de Ventas"},
    {"numero": 4, "nombre": "Presentado", "descripcion": "Propuesta entregada y validez", "responsable": "Ejecutivo de Ventas"},
    {"numero": 5, "nombre": "Ganada", "descripcion": "Pre-adjudicación", "responsable": "Ejecutivo de Ventas"},
    {"numero": 6, "nombre": "Adjudicado", "descripcion": "Formalización y orden de compra", "responsable": "Ejecutivo de Ventas"},
    {"numero": 7, "nombre": "Finalizado", "descripcion": "Cierre operativo y entrega", "responsable": "Ejecutivo de Ventas"},
    {"numero": 8, "nombre": "Cobranza", "descripcion": "Cobro de factura y devolución de garantías", "responsable": "Contabilidad"},
    {"numero": 9, "nombre": "Cerrado", "descripcion": "Cierre definitivo", "responsable": "Contabilidad"},
]

LICITACIONES = [
    {
        "id": 1,
        "cuce": "26-0412-00-1034567-1-1",
        "tipo": "SICOES",
        "objeto": "Adquisición de servidores y equipos de almacenamiento para centro de datos",
        "entidad": "Gobierno Autónomo Municipal de La Paz",
        "monto_referencial": 1850000.00,
        "fecha_presentacion": "2026-12-18",
        "etapa": "Nuevo",
        "vendedor": None,
        "prioridad": 0,
        "etiquetas": [],
    },
    {
        "id": 2,
        "cuce": "REQ-BAN-2026-014",
        "tipo": "Privado",
        "objeto": "Provisión de computadoras de escritorio para agencias",
        "entidad": "Banco Nacional de Bolivia S.A.",
        "monto_referencial": 920500.00,
        "fecha_presentacion": "2026-12-22",
        "etapa": "Asignados",
        "vendedor": "Lucía Cruz",
        "prioridad": 2,
        "etiquetas": [],
    },
    {
        "id": 3,
        "cuce": "26-1120-03-1035122-1-1",
        "tipo": "SICOES",
        "objeto": "Suministro de repuestos e insumos para impresoras multifuncionales",
        "entidad": "Servicio Departamental de Salud La Paz",
        "monto_referencial": 187300.00,
        "fecha_presentacion": "2026-12-10",
        "etapa": "En Proceso",
        "vendedor": "Carlos Rodriguez",
        "prioridad": 3,
        "etiquetas": ["Elaboración de Presupuesto", "Llenado de Formularios y Planillas", "Seriedad de Propuesta"],
    },
    {
        "id": 4,
        "cuce": "REQ-UPA-2026-031",
        "tipo": "Privado",
        "objeto": "Adquisición de servidor PowerEdge y licencias de virtualización",
        "entidad": "Universidad Privada Altiplano",
        "monto_referencial": 365000.00,
        "fecha_presentacion": "2026-12-12",
        "etapa": "En Proceso",
        "vendedor": "Andrea Rojas",
        "prioridad": 2,
        "etiquetas": ["Solicitud de Cotización Proveedor"],
    },
    {
        "id": 5,
        "cuce": "26-0305-00-1035301-1-2",
        "tipo": "SICOES",
        "objeto": "Servicio de mantenimiento preventivo y correctivo de equipos de red",
        "entidad": "Empresa Nacional de Telecomunicaciones",
        "monto_referencial": 640000.00,
        "fecha_presentacion": "2026-12-05",
        "etapa": "Presentado",
        "vendedor": "Carlos Rodriguez",
        "prioridad": 2,
        "etiquetas": ["Seriedad de Propuesta"],
    },
    {
        "id": 6,
        "cuce": "26-0764-00-1035478-1-1",
        "tipo": "SICOES",
        "objeto": "Adquisición de equipos de videovigilancia",
        "entidad": "Gobierno Autónomo Departamental de Cochabamba",
        "monto_referencial": 1325000.00,
        "fecha_presentacion": "2026-11-28",
        "etapa": "Ganada",
        "vendedor": "Lucía Cruz",
        "prioridad": 3,
        "etiquetas": ["Seriedad de Propuesta", "Cumplimiento de Contrato"],
    },
    {
        "id": 7,
        "cuce": "26-0221-00-1035690-1-1",
        "tipo": "SICOES",
        "objeto": "Provisión de equipamiento para laboratorio de computación",
        "entidad": "Universidad Autónoma Tomás Frías",
        "monto_referencial": 478900.00,
        "fecha_presentacion": "2026-11-20",
        "etapa": "Adjudicado",
        "vendedor": "Andrea Rojas",
        "prioridad": 2,
        "etiquetas": ["Espera Firma de Contrato", "En Tránsito Internacional", "Cumplimiento de Contrato"],
    },
    {
        "id": 8,
        "cuce": "26-0518-00-1036012-1-1",
        "tipo": "SICOES",
        "objeto": "Provisión de equipos de red inalámbrica",
        "entidad": "Gobierno Autónomo Municipal de Sucre",
        "monto_referencial": 275600.00,
        "fecha_presentacion": "2026-10-30",
        "etapa": "Finalizado",
        "vendedor": "Carlos Rodriguez",
        "prioridad": 2,
        "etiquetas": ["Entregado", "Pendiente Facturación", "Cumplimiento de Contrato"],
    },
    {
        "id": 9,
        "cuce": "REQ-BAN-2026-009",
        "tipo": "Privado",
        "objeto": "Adquisición de UPS y equipamiento eléctrico para agencias",
        "entidad": "Banco Nacional de Bolivia S.A.",
        "monto_referencial": 512000.00,
        "fecha_presentacion": "2026-10-15",
        "etapa": "Cobranza",
        "vendedor": "Lucía Cruz",
        "prioridad": 1,
        "etiquetas": ["Pendiente de Pago", "Cumplimiento de Contrato"],
    },
    {
        "id": 10,
        "cuce": "REQ-UPA-2026-017",
        "tipo": "Privado",
        "objeto": "Provisión de tóner y suministros de impresión",
        "entidad": "Universidad Privada Altiplano",
        "monto_referencial": 98400.00,
        "fecha_presentacion": "2026-09-20",
        "etapa": "Cerrado",
        "vendedor": "Andrea Rojas",
        "prioridad": 1,
        "etiquetas": [],
    },
]


# ---------------------------------------------------------------------------
# Historial de trazabilidad inicial
# ---------------------------------------------------------------------------
from datetime import date, timedelta  # noqa: E402

# Días respecto de la fecha de presentación en que ocurrió cada etapa (ficticio)
DESFASE_DIAS = [-20, -19, -17, -1, 7, 12, 22, 32, 45]

COMENTARIOS_INICIALES = {
    "Nuevo": "Oportunidad registrada con el documento base adjunto.",
    "Asignados": "Se asignó el ejecutivo responsable y se definió la prioridad.",
    "En Proceso": "Se inició el análisis técnico y económico de la propuesta.",
    "Presentado": "Propuesta técnica y económica entregada formalmente.",
    "Ganada": "La propuesta fue mejor evaluada; se espera la adjudicación oficial.",
    "Adjudicado": "Adjudicación oficial recibida; se inicia la formalización.",
    "Finalizado": "Contrato firmado; entrega del bien o servicio en ejecución.",
    "Cobranza": "Factura emitida; se gestiona el cobro y la devolución de garantías.",
    "Cerrado": "Cobro confirmado y garantías devueltas; proceso archivado.",
}


def _historial_inicial(lic: dict) -> list[dict]:
    indice_actual = next(i for i, e in enumerate(ETAPAS) if e["nombre"] == lic["etapa"])
    base = date.fromisoformat(lic["fecha_presentacion"])
    eventos = []
    for i in range(indice_actual + 1):
        etapa = ETAPAS[i]
        eventos.append(
            {
                "fecha": f"{(base + timedelta(days=DESFASE_DIAS[i])).isoformat()} 09:30",
                "tipo": "registro" if i == 0 else "etapa",
                "descripcion": "Registro de la oportunidad"
                if i == 0
                else f"Cambio de etapa: {ETAPAS[i - 1]['nombre']} → {etapa['nombre']}",
                "de_etapa": None if i == 0 else ETAPAS[i - 1]["nombre"],
                "a_etapa": etapa["nombre"],
                "comentario": COMENTARIOS_INICIALES[etapa["nombre"]],
                "responsable": etapa["responsable"],
            }
        )
    return eventos


# id de licitación -> lista de eventos (en memoria)
HISTORIAL = {lic["id"]: _historial_inicial(lic) for lic in LICITACIONES}