# Dismatel Licitaciones

**Prototipo interactivo · Taller de Grado I**
Plataforma web para la automatización de la gestión de licitaciones públicas y el seguimiento precontractual (SICOES / D.S. 0181) en Dismatel Bolivia S.R.L.

| | |
|---|---|
| **Universitario** | Luis Donato Quispe Ramirez |
| **Carrera** | Ingeniería de Sistemas |
| **Universidad** | Universidad Salesiana de Bolivia |
| **Asignatura** | Taller de Grado I |
| **Docente guía** | Ing. Freddy Cosme Garnica Carrasco|
| **Caso de estudio** | Dismatel Bolivia S.R.L. |

> Todos los datos de este prototipo son **ficticios**. No incluye contraseñas, datos personales ni información confidencial de ninguna institución.

## Descripción

Prototipo navegable que demuestra cómo funcionaría la solución propuesta en el Trabajo de Grado: centralizar el registro de oportunidades de licitación (SICOES y clientes privados), extraer datos del Documento Base de Contratación (DBC), calcular automáticamente las garantías, generar alertas y mantener la trazabilidad de cada proceso a lo largo de las 9 etapas de gestión.

## Problema

[Resume en 3 o 4 líneas el planteamiento del problema de tu Capítulo I.]

## Objetivo general

[Copia aquí el objetivo general de tu Trabajo de Grado.]

## Beneficiarios

Las áreas **Comercial** (ejecutivos de ventas), **Gerencia** (Gerente General) y **Contabilidad** de Dismatel Bolivia S.R.L., que intervienen en el flujo de una licitación.

## Idea de solución

Una aplicación web con un frontend interactivo que consume una API: el usuario registra la oportunidad (cargando el DBC), el sistema calcula las pólizas del 1 % y 7 %, evalúa reglas de negocio que generan alertas y exige el cumplimiento del flujo para cambiar de etapa, dejando constancia de cada acción en un historial.

## Arquitectura

```mermaid
flowchart LR
  U[Usuario] --> F[Frontend: React + Tailwind CSS]
  F -->|HTTP JSON| A[API: FastAPI]
  A --> M[Motor de reglas]
  A --> O[OCR simulado]
  A --> W[Reglas del flujo de etapas]
  A --> D[(Datos ficticios en memoria)]
```

## Flujo de gestión: 9 etapas

```mermaid
flowchart LR
  E1[1 Nuevo] --> E2[2 Asignados] --> E3[3 En Proceso] --> E4[4 Presentado] --> E5[5 Ganada] --> E6[6 Adjudicado] --> E7[7 Finalizado] --> E8[8 Cobranza] --> E9[9 Cerrado]
```

| N.º | Etapa | Descripción | Responsable |
|---|---|---|---|
| 1 | Nuevo | Registro de la oportunidad | Ejecutivo de Ventas |
| 2 | Asignados | Asignación a ejecutivo | Gerente General |
| 3 | En Proceso | Análisis, OCR de DBC y cálculo de pólizas (1 % y 7 %) | Ejecutivo de Ventas |
| 4 | Presentado | Propuesta entregada y validez | Ejecutivo de Ventas |
| 5 | Ganada | Pre-adjudicación | Ejecutivo de Ventas |
| 6 | Adjudicado | Formalización y orden de compra | Ejecutivo de Ventas |
| 7 | Finalizado | Cierre operativo y entrega | Ejecutivo de Ventas |
| 8 | Cobranza | Cobro de factura y devolución de garantías | Contabilidad |
| 9 | Cerrado | Cierre definitivo | Contabilidad |

## Componentes y funcionamiento previsto

| Componente | Qué hace |
|---|---|
| **Dashboard** | Tabla de licitaciones con resumen por etapa, búsqueda, filtros y ordenamiento |
| **Carga de DBC (OCR simulado)** | Recibe un PDF, simula el OCR y extrae CUCE, modalidad, entidad, objeto, monto y fecha, con nivel de confianza por campo; permite corregir y registrar en la etapa *Nuevo* |
| **Motor de reglas** | Calcula Seriedad de Propuesta (1 %) y Cumplimiento de Contrato (7 %) y genera alertas de plazo, asignación, garantías, facturación y cobranza |
| **Gestión de etapas** | Cambio de etapa con comentario obligatorio; solo avanza o retrocede una etapa y valida las condiciones de cada transición |
| **Detalle y trazabilidad** | Barra de etapas, etiquetas operativas, pólizas, alertas e historial de cada acción con fecha y responsable |

### Escenario de uso demostrado

1. Se carga un DBC en PDF (o uno de ejemplo) y el sistema extrae los datos con su nivel de confianza.
2. Se revisan los datos y las pólizas calculadas, y se registra la licitación en la etapa **Nuevo**.
3. Se asigna ejecutivo y prioridad (**Asignados**) y se avanza a **En Proceso**.
4. El motor de reglas muestra alertas (por ejemplo, plazo próximo) según la fecha de referencia.
5. Se avanza por las etapas; el sistema bloquea las transiciones que incumplen una regla (por ejemplo, contrato sin firmar).
6. En **Cobranza**, al confirmar el pago y devolver las garantías, la licitación pasa a **Cerrado** y queda archivada con todo su historial.

## Resultados esperados

- Registro de licitaciones más rápido y con menos errores de transcripción.
- Cálculo automático y consistente de las garantías.
- Alertas oportunas que reduzcan plazos vencidos y garantías olvidadas.
- Trazabilidad completa y auditable de cada proceso.

## Criterios de evaluación futura

[Propuesta; ajústala a tu Capítulo III]
- Tiempo promedio de registro de una licitación (manual frente a sistema).
- Errores detectados en el cálculo de garantías.
- Cantidad de procesos con plazo vencido antes y después del sistema.
- Porcentaje de procesos con historial completo de etapas.
- Satisfacción de los usuarios (encuesta de usabilidad).

## Limitaciones

- Datos ficticios y **sin base de datos**: la información se guarda en la memoria del servidor y se reinicia al apagarlo.
- El **OCR es simulado**: no lee el contenido real del PDF.
- Sin autenticación ni roles de usuario; el responsable de cada acción se asigna según la etapa.
- Sin integración con SICOES ni con otros sistemas.
- Las pólizas se estiman sobre el monto referencial; el monto definitivo debe confirmarse según el DBC y el contrato.
- La arquitectura definitiva prevista (Python/FastAPI con base de datos) se implementará en etapas posteriores del Trabajo de Grado.

## Tecnologías

Python 3 · FastAPI · Uvicorn · Pydantic · React · Vite · Tailwind CSS · Git y GitHub

## Instrucciones de ejecución

**Requisitos:** [Python 3.10 o superior](https://www.python.org/downloads/), [Node.js (versión LTS)](https://nodejs.org) y [Git](https://git-scm.com).

### 1. Clonar el repositorio

```bash
git clone https://github.com/TU-USUARIO/NOMBRE-DEL-REPOSITORIO.git
cd NOMBRE-DEL-REPOSITORIO
```

### 2. Iniciar el backend (terminal 1)

```bash
cd backend
python -m venv venv
```

Activar el entorno virtual:
- Windows (PowerShell): `venv\Scripts\activate`
- Mac / Linux: `source venv/bin/activate`

```bash
pip install -r requirements.txt
uvicorn app.main:app --reload
```

API disponible en `http://127.0.0.1:8000` (documentación interactiva en `/docs`).

### 3. Iniciar el frontend (terminal 2)

```bash
cd frontend
npm install
npm run dev
```

Abrir **http://localhost:5173** en el navegador. Los dos servidores deben estar corriendo a la vez.

## Estructura del repositorio

```
├── backend/          API en FastAPI (rutas, esquemas, motor de reglas, OCR simulado)
├── frontend/         Aplicación React + Tailwind CSS
├── docs/             Anexo del prototipo y capturas
└── README.md
```

## Flujo de trabajo en Git

Ramas `main` (estable), `develop` (integración) y `feature/*` (una por bloque funcional), con commits descriptivos en formato `tipo: descripción` (`feat`, `chore`, `docs`).

## Capturas

[Agrega aquí las capturas guardadas en `docs/capturas/`, por ejemplo:]

![Dashboard](docs/capturas/01-dashboard.png)