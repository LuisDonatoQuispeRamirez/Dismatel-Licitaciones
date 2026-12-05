"""Simulación realista de OCR + parsing de un DBC.

IMPORTANTE: este módulo NO lee el contenido real del PDF. Devuelve datos
ficticios coherentes, elegidos de forma determinista a partir del nombre y
tamaño del archivo (el mismo archivo siempre da el mismo resultado).
"""

import hashlib
import random
from statistics import mean

from app.schemas import CampoExtraido, LicitacionNueva, ResultadoOCR

PLANTILLAS = [
    {
        "cuce": "26-0689-00-1041203-1-1",
        "tipo": "SICOES",
        "modalidad": "Licitación Pública",
        "objeto": "Adquisición de equipamiento informático y licencias de software para unidades educativas",
        "entidad": "Gobierno Autónomo Municipal de Cochabamba",
        "monto_referencial": 1260000.00,
        "fecha_presentacion": "2027-01-14",
    },
    {
        "cuce": "26-0932-03-1041377-1-1",
        "tipo": "SICOES",
        "modalidad": "Apoyo Nacional a la Producción y Empleo (ANPE)",
        "objeto": "Provisión de repuestos e insumos de impresión para oficinas departamentales",
        "entidad": "Servicio Departamental de Salud Potosí",
        "monto_referencial": 164200.00,
        "fecha_presentacion": "2027-01-07",
    },
    {
        "cuce": "26-0305-00-1041590-1-2",
        "tipo": "SICOES",
        "modalidad": "Licitación Pública",
        "objeto": "Servicio de mantenimiento y soporte de infraestructura de red y telecomunicaciones",
        "entidad": "Empresa Nacional de Telecomunicaciones",
        "monto_referencial": 2150000.00,
        "fecha_presentacion": "2027-01-21",
    },
    {
        "cuce": "REQ-BAN-2027-003",
        "tipo": "Privado",
        "modalidad": "Solicitud de cotización",
        "objeto": "Provisión de servidores y equipos de seguridad perimetral para centro de datos",
        "entidad": "Banco Nacional de Bolivia S.A.",
        "monto_referencial": 780000.00,
        "fecha_presentacion": "2026-12-30",
    },
    {
        "cuce": "REQ-UPA-2027-001",
        "tipo": "Privado",
        "modalidad": "Solicitud de cotización",
        "objeto": "Adquisición de equipos de cómputo para laboratorios de ingeniería",
        "entidad": "Universidad Privada Altiplano",
        "monto_referencial": 355000.00,
        "fecha_presentacion": "2027-01-10",
    },
]

ETIQUETAS_CAMPOS = [
    ("cuce", "CUCE / Código"),
    ("modalidad", "Modalidad de contratación"),
    ("entidad", "Entidad convocante"),
    ("objeto", "Objeto de contratación"),
    ("monto_referencial", "Precio referencial"),
    ("fecha_presentacion", "Fecha límite de presentación"),
]


def _formato_bs(monto: float) -> str:
    """1260000 -> '1.260.000,00'"""
    texto = f"{monto:,.2f}"
    return texto.replace(",", "X").replace(".", ",").replace("X", ".")


def simular_ocr(nombre: str, tamano: int, plantilla: int | None = None) -> ResultadoOCR:
    semilla = int(hashlib.sha256(f"{nombre}|{tamano}".encode()).hexdigest(), 16)
    rng = random.Random(semilla)
    indice = (plantilla if plantilla is not None else semilla) % len(PLANTILLAS)
    datos = LicitacionNueva(**PLANTILLAS[indice], documento=nombre)

    fecha = datos.fecha_presentacion.strftime("%d/%m/%Y")
    monto = _formato_bs(datos.monto_referencial)

    valores = {
        "cuce": datos.cuce,
        "modalidad": datos.modalidad or "—",
        "entidad": datos.entidad,
        "objeto": datos.objeto,
        "monto_referencial": f"Bs {monto}",
        "fecha_presentacion": fecha,
    }

    # Un campo con confianza más baja, para mostrar la revisión humana
    campo_dudoso = rng.choice(["objeto", "monto_referencial", "fecha_presentacion"])
    campos = []
    for clave, etiqueta in ETIQUETAS_CAMPOS:
        if clave == campo_dudoso:
            confianza = rng.uniform(0.78, 0.88)
        else:
            confianza = rng.uniform(0.92, 0.99)
        campos.append(
            CampoExtraido(campo=clave, etiqueta=etiqueta, valor=valores[clave], confianza=round(confianza, 2))
        )

    if datos.tipo == "SICOES":
        texto = [
            "DOCUMENTO BASE DE CONTRATACIÓN (DBC)",
            f"Entidad convocante: {datos.entidad}",
            f"Modalidad de contratación: {datos.modalidad}",
            f"CUCE: {datos.cuce}",
            f"Objeto de la contratación: {datos.objeto}",
            f"Precio referencial: Bs {monto}",
            f"Fecha límite de presentación de propuestas: {fecha} 10:00",
            "Garantías requeridas: Seriedad de Propuesta; Cumplimiento de Contrato",
        ]
    else:
        texto = [
            "SOLICITUD DE COTIZACIÓN / ESPECIFICACIONES TÉCNICAS",
            f"Cliente: {datos.entidad}",
            f"Código de requerimiento: {datos.cuce}",
            f"Descripción del requerimiento: {datos.objeto}",
            f"Presupuesto referencial: Bs {monto}",
            f"Fecha límite de recepción de cotizaciones: {fecha} 17:00",
        ]

    return ResultadoOCR(
        archivo=nombre,
        paginas=rng.randint(24, 86),
        tiempo_ms=rng.randint(1100, 2600),
        confianza_global=round(mean(c.confianza for c in campos), 2),
        texto_reconocido=texto,
        campos=campos,
        datos=datos,
    )