# Sistema web de gestión de licitaciones con validación de reglas SICOES y automatización documental

**Prototipo - Taller de Grado I · Caso: Dismatel Bolivia S.R.L.**

**Demostración en línea:** [Dismatel · Gestión de Licitaciones](https://dismatel-licitaciones.onrender.com/) (puede tardar unos segundos en iniciar)

| | |
|---|---|
| **Postulante** | Luis Donato Quispe Ramirez |
| **Carrera** | Ingeniería de Sistemas |
| **Universidad** | Universidad Salesiana de Bolivia |
| **Asignatura** | Taller de Grado I |
| **Docente guía** | Ing. Freddy Cosme Garnica Carrasco |
| **Caso de estudio** | Dismatel Bolivia S.R.L. |
| **Gestión** | 2026 |

> Todos los datos de este prototipo son **ficticios**. No incluye contraseñas, datos personales ni información confidencial de ninguna institución.

## Descripción

Prototipo navegable que demuestra cómo funcionaría la solución propuesta en el Trabajo de Grado: centralizar el registro de convocatorias de licitación de instituciones publicas y privadas, extraer datos del Documento Base de Contratación (DBC), calcular automáticamente las garantías, generar alertas y mantener la trazabilidad de cada proceso a lo largo de 9 etapas de gestión.

## Problema

En Dismatel Bolivia S.R.L. la gestión de licitaciones públicas y privadas se realiza de forma manual: los pliegos en PDF se analizan uno por uno, sus datos (CUCE, formularios, montos, fechas) se transcriben a Word y Excel, y el seguimiento se coordina por correo y mensajería entre la Gerencia General, la Administración y el Área Comercial y Operativa. No existe un repositorio centralizado ni un sistema de alertas, por lo que la información se dispersa, se producen inconsistencias u omisiones en los expedientes y hay riesgo de descalificación administrativa. Además, las garantías (1% de Seriedad de Propuesta y 7% de Cumplimiento de Contrato) se controlan de forma dispersa, lo que puede inmovilizar capital.

## Objetivo general

Desarrollar un sistema web de gestión de licitaciones con validación de reglas SICOES, automatización documental y trazabilidad para la empresa Dismatel Bolivia S.R.L., con el fin de garantizar el cumplimiento normativo en las propuestas, asegurar el seguimiento entre áreas y optimizar los tiempos de respuesta comercial.

### Objetivos específicos y qué muestra el prototipo de cada uno

| N.º | Objetivo específico (Capítulo I) | Qué demuestra el prototipo |
|---|---|---|
| 1 | Gestión y seguimiento de convocatorias | Dashboard con registro, búsqueda, filtros y etapas |
| 2 | Validación de requisitos normativos | Motor de reglas y bloqueo de transiciones que incumplen una condición |
| 3 | Control de plazos y actividades | Alertas de plazo, asignación, garantías, facturación y cobranza |
| 4 | Automatización documental | Carga de DBC con OCR simulado y extracción de campos (la generación de expedientes `.docx`/`.pdf` queda para el sistema final) |
| 5 | Condiciones económicas y contractuales | Cálculo de pólizas del 1% y 7% y seguimiento en la etapa de Cobranza |

## Beneficiarios

Las tres áreas de Dismatel Bolivia S.R.L. que intervienen en el flujo de una licitación:

- **Área Comercial y Operativa:** elabora las propuestas, controla el estado de los procesos y obtiene las especificaciones de los pliegos sin transcripción manual.
- **Administración:** controla de forma centralizada y preventiva las garantías, los vencimientos y la cobranza.
- **Gerencia General:** obtiene una visión global del estado de cada licitación para tomar decisiones estratégicas.

## Idea de solución

Una plataforma web con un frontend interactivo que consume una API: el usuario registra la convocatoria (cargando el DBC), el sistema calcula las pólizas del 1% y 7%, evalúa reglas de negocio que generan alertas y exige el cumplimiento del flujo para cambiar de etapa, dejando constancia de cada acción en un historial.

La arquitectura prevista para el sistema final es un modelo web desacoplado de tres capas: **React.js** (frontend), **FastAPI** (API RESTful) y **PostgreSQL** (almacenamiento de datos), bajo el patrón MVC y con desarrollo iterativo mediante **Scrum**. Este prototipo implementa una versión simplificada (ver *Limitaciones*).

## Arquitectura del prototipo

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

| N.º | Etapa | Descripción | Área responsable |
|---|---|---|---|
| 1 | Nuevo | Registro de la convocatoria | Área Comercial y Operativa |
| 2 | Asignados | Asignación de responsable y prioridad | Gerencia General |
| 3 | En Proceso | Análisis, OCR del DBC y cálculo de pólizas (1% y 7%) | Área Comercial y Operativa |
| 4 | Presentado | Propuesta entregada y validez | Área Comercial y Operativa |
| 5 | Ganada | Pre-adjudicación | Área Comercial y Operativa |
| 6 | Adjudicado | Formalización y orden de compra | Área Comercial y Operativa |
| 7 | Finalizado | Cierre operativo y entrega | Área Comercial y Operativa |
| 8 | Cobranza | Cobro de factura y devolución de garantías | Administración |
| 9 | Cerrado | Cierre definitivo | Administración |

## Componentes y funcionamiento previsto

| Componente | Qué hace |
|---|---|
| **Dashboard** | Tabla de licitaciones con resumen por etapa, búsqueda, filtros y ordenamiento |
| **Carga de DBC (OCR simulado)** | Recibe un PDF, simula el OCR y extrae CUCE, modalidad, entidad, objeto, monto y fecha, con nivel de confianza por campo; permite corregir y registrar en la etapa *Nuevo* |
| **Motor de reglas** | Calcula Seriedad de Propuesta (1%) y Cumplimiento de Contrato (7%) y genera alertas de plazo, asignación, garantías, facturación y cobranza |
| **Gestión de etapas** | Cambio de etapa con comentario obligatorio; solo avanza o retrocede una etapa y valida las condiciones de cada transición |
| **Detalle y trazabilidad** | Barra de etapas, etiquetas operativas, pólizas, alertas e historial de cada acción con fecha y responsable |

### Escenario de uso demostrado

1. **Entrada:** se carga un DBC en PDF (o uno de ejemplo) y el sistema extrae los datos con su nivel de confianza.
2. Se revisan los datos y las pólizas calculadas, y se registra la licitación en la etapa **Nuevo**.
3. Se asigna responsable y prioridad (**Asignados**) y se avanza a **En Proceso**.
4. El motor de reglas muestra alertas (por ejemplo, plazo próximo) según la fecha de referencia.
5. Se avanza por las etapas; el sistema bloquea las transiciones que incumplen una regla (por ejemplo, contrato sin firmar).
6. **Resultado:** en **Cobranza**, al confirmar el pago y devolver las garantías, la licitación pasa a **Cerrado** y queda archivada con todo su historial.

## Resultados esperados

- Disminuir en un 50% como mínimo los tiempos de preparación y armado de expedientes comerciales.
- Lograr un 0% de descalificaciones administrativas por errores de forma o de transcripción manual.
- Asegurar el 100% de trazabilidad operativa de las fechas límite y del vencimiento de las garantías corporativas.

## Criterios de evaluación futura

Las mediciones se compararán contra la línea base levantada en la empresa:

| Aspecto | Criterio de evaluación |
|---|---|
| Gestión de convocatorias | 100% de convocatorias registradas con datos completos; menor tiempo de consulta de estado que la línea base |
| Validación de requisitos normativos | Coincidencia igual o superior al 90% con la revisión de un experto |
| Control de plazos | 100% de las alertas programadas emitidas a tiempo en las pruebas |
| Automatización documental | Extracción correcta de campos igual o superior al 90%; menos horas y errores por expediente que la línea base |
| Garantías y condiciones económicas | 100% de casos con monto y vigencia calculados correctamente; más vencimientos atendidos a tiempo que la línea base |
| Calidad del sistema | Pruebas aprobadas igual o superior al 90%; respuesta de hasta 2 segundos; SUS de al menos 68 puntos; 100% de accesos no autorizados bloqueados |

## Limitaciones

- Datos ficticios y **sin base de datos**: la información se guarda en la memoria del servidor y se reinicia al apagarlo. El sistema final usará PostgreSQL.
- La demostración en línea usa un plan gratuito de alojamiento: se suspende tras un tiempo sin uso y sus datos se reinician al reactivarse.
- El **OCR es simulado**: no lee el contenido real del PDF.
- Sin autenticación ni roles de usuario; el responsable de cada acción se asigna según la etapa.
- Sin integración con SICOES ni RUPE: la verificación se haría sobre información pública y copias locales de los documentos.
- No se mueve dinero ni se conecta con entidades bancarias: las garantías se controlan solo como registros internos.
- Sin generación automática de expedientes en `.docx` / `.pdf` ni firma digital; la firma de representantes legales sigue el protocolo manual o externo de la empresa.
- Las pólizas se estiman sobre el monto referencial; el monto definitivo debe confirmarse según el DBC y el contrato.
- La arquitectura definitiva (React, FastAPI y PostgreSQL) se implementará en etapas posteriores del Trabajo de Grado.

## Tecnologías

Python 3 · FastAPI · Uvicorn · Pydantic · React · Vite · Tailwind CSS · Docker · Render (alojamiento de la demostración) · Git y GitHub

## Capturas del prototipo

### 1. Dashboard
Barra superior con logo, franja de las 9 etapas, tabla de licitaciones y panel de alertas.

![Dashboard de licitaciones](docs/capturas/01-dashboard.png)

### 2. Filtro por etapa
Al elegir una etapa en la franja superior, la tabla muestra solo las licitaciones de esa etapa.

![Dashboard filtrado por etapa](docs/capturas/02-filtro-por-etapa.png)

### 3. Carga de DBC con OCR simulado
Texto reconocido del documento y formulario con el nivel de confianza de cada campo extraído.

![Carga de DBC con OCR simulado](docs/capturas/03-carga-dbc-ocr.png)

### 4. Motor de reglas y pólizas
Cálculo automático de Seriedad de Propuesta (1%) y Cumplimiento de Contrato (7%).

![Motor de reglas y cálculo de pólizas](docs/capturas/04-motor-reglas-polizas.png)

### 5. Alertas críticas
Campana con contador y panel de alertas del motor de reglas para una fecha de referencia cercana a los plazos.

![Panel de alertas críticas](docs/capturas/05-alertas-criticas.png)

### 6. Detalle y trazabilidad
Barra de etapas, etiquetas operativas, pólizas, alertas e historial de cada acción.

![Detalle de la licitación con historial](docs/capturas/06-detalle-trazabilidad.png)

### 7. Cambio de etapa con comentario
Ventana para avanzar o retroceder una etapa dejando un comentario obligatorio.

![Cambio de etapa con comentario](docs/capturas/07-cambio-de-etapa.png)

### 8. Bloqueo por regla del flujo
El sistema impide una transición que incumple una condición (por ejemplo, contrato sin firmar).

![Bloqueo de transición por regla](docs/capturas/08-bloqueo-por-regla.png)

## Estructura del repositorio

```
├── backend/          API en FastAPI (rutas, esquemas, motor de reglas, OCR simulado)
├── frontend/         Aplicación React + Tailwind CSS
├── docs/             Anexo del prototipo y capturas
├── Dockerfile        Construcción del contenedor para el despliegue en Render
└── README.md
```

## Flujo de trabajo en Git

Ramas `main` (estable), `develop` (integración) y `feature/*` (una por bloque funcional), con commits descriptivos en formato `tipo: descripción` (`feat`, `chore`, `docs`).

## Instrucciones de ejecución local (opcional)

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