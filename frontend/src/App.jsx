import { useEffect, useMemo, useState } from 'react'
import { obtenerAlertas, obtenerEtapas, obtenerLicitaciones } from './api'
import ResumenEtapas from './componentes/ResumenEtapas'
import FiltrosTabla from './componentes/FiltrosTabla'
import TablaLicitaciones from './componentes/TablaLicitaciones'
import IngestaDBC from './componentes/IngestaDBC'
import PanelAlertas from './componentes/PanelAlertas'
import VistaReglas from './componentes/VistaReglas'
import DetalleLicitacion from './componentes/DetalleLicitacion'

const FILTROS_INICIALES = { busqueda: '', etapa: 'Todas', tipo: 'Todos', orden: 'defecto' }

const ORDENES = {
  'fecha-asc': (a, b) => a.fecha_presentacion.localeCompare(b.fecha_presentacion),
  'fecha-desc': (a, b) => b.fecha_presentacion.localeCompare(a.fecha_presentacion),
  'monto-desc': (a, b) => b.monto_referencial - a.monto_referencial,
  'monto-asc': (a, b) => a.monto_referencial - b.monto_referencial,
}

export default function App() {
  const [vista, setVista] = useState('dashboard')
  const [licitaciones, setLicitaciones] = useState([])
  const [etapas, setEtapas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [filtros, setFiltros] = useState(FILTROS_INICIALES)
  const [aviso, setAviso] = useState('')
  const [alertas, setAlertas] = useState([])
  const [detalleId, setDetalleId] = useState(null)
  const [fechaRef, setFechaRef] = useState(() => new Date().toLocaleDateString('en-CA'))

  // Al abrir la página, pide los datos a la API
  useEffect(() => {
    Promise.all([obtenerEtapas(), obtenerLicitaciones()])
      .then(([listaEtapas, listaLicitaciones]) => {
        setEtapas(listaEtapas)
        setLicitaciones(listaLicitaciones)
      })
      .catch(() =>
        setError('No se pudo conectar con la API. Verifica que el servidor FastAPI esté corriendo en el puerto 8000.'),
      )
      .finally(() => setCargando(false))
  }, [])
  
  // Las alertas se recalculan al cambiar la fecha de referencia o las licitaciones
  useEffect(() => {
    if (!fechaRef || error) return
    obtenerAlertas(fechaRef)
      .then(setAlertas)
      .catch(() => setAlertas([]))
  }, [fechaRef, licitaciones, error])

  const cambiarFiltro = (campo, valor) => setFiltros((previo) => ({ ...previo, [campo]: valor }))

  // Vuelve a pedir la lista de licitaciones al servidor, por ejemplo después de registrar una nueva
  const recargarLicitaciones = () =>
    obtenerLicitaciones()
      .then(setLicitaciones)
      .catch(() => {})

  const alRegistrar = (nueva) => {
    setLicitaciones((previas) => [nueva, ...previas])
    setFiltros(FILTROS_INICIALES)
    setVista('dashboard')
    setAviso(`Licitación ${nueva.cuce} registrada en la etapa Nuevo.`)
    setTimeout(() => setAviso(''), 4000)
  }

  const visibles = useMemo(() => {
    const texto = filtros.busqueda.trim().toLowerCase()
    const lista = licitaciones.filter((l) => {
      const coincideTexto =
        !texto || `${l.cuce} ${l.objeto} ${l.entidad} ${l.vendedor ?? ''}`.toLowerCase().includes(texto)
      const coincideEtapa = filtros.etapa === 'Todas' || l.etapa === filtros.etapa
      const coincideTipo = filtros.tipo === 'Todos' || l.tipo === filtros.tipo
      return coincideTexto && coincideEtapa && coincideTipo
    })
    return ORDENES[filtros.orden] ? lista.sort(ORDENES[filtros.orden]) : lista
  }, [licitaciones, filtros])

  const claseTab = (activa) =>
    `rounded-lg px-4 py-2 text-sm font-semibold transition ${
      activa ? 'bg-white text-indigo-700 shadow-sm' : 'text-indigo-100 hover:bg-indigo-600'
    }`

  return (
    <div className="min-h-screen">
      <header className="bg-indigo-700 px-6 py-5 text-white">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-xl font-bold">Gestión de Licitaciones</h1>
          <p className="text-sm text-indigo-200">
            Dismatel Bolivia S.R.L.
          </p>
          <nav className="mt-4 flex gap-2">
            <button className={claseTab(vista === 'dashboard')} onClick={() => setVista('dashboard')}>
              Dashboard
            </button>
            <button className={claseTab(vista === 'dbc')} onClick={() => setVista('dbc')}>
              Cargar DBC (OCR)
            </button>
            <button className={claseTab(vista === 'reglas')} onClick={() => setVista('reglas')}>
              Motor de reglas
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-6">
        {cargando && <p className="text-slate-500">Cargando datos…</p>}

        {error && <p className="rounded-lg bg-red-50 p-4 text-sm text-red-700">{error}</p>}

        {!cargando && !error && vista === 'dashboard' && (
          <>
            <PanelAlertas alertas={alertas} fechaRef={fechaRef} onCambiarFecha={setFechaRef} />
            <ResumenEtapas
              etapas={etapas}
              licitaciones={licitaciones}
              seleccionada={filtros.etapa}
              onSeleccionar={(nombre) => cambiarFiltro('etapa', nombre)}
            />
            <FiltrosTabla
              filtros={filtros}
              etapas={etapas}
              onCambiar={cambiarFiltro}
              onLimpiar={() => setFiltros(FILTROS_INICIALES)}
            />
            <TablaLicitaciones
              licitaciones={visibles}
              etapas={etapas}
              totalGeneral={licitaciones.length}
              onVerDetalle={(id) => {
                setDetalleId(id)
                setVista('detalle')
              }}
            />
          </>
        )}

        {!cargando && !error && vista === 'dbc' && <IngestaDBC onRegistrada={alRegistrar} />}

        {!cargando && !error && vista === 'reglas' && <VistaReglas licitaciones={licitaciones} alertas={alertas} />}
        
        {!cargando && !error && vista === 'detalle' && (
          <DetalleLicitacion
            licitacionId={detalleId}
            etapas={etapas}
            fechaRef={fechaRef}
            onVolver={() => setVista('dashboard')}
            onCambio={recargarLicitaciones}
          />
        )}
      </main>

      {aviso && (
        <div className="fixed bottom-6 right-6 max-w-sm rounded-lg bg-slate-800 px-4 py-3 text-sm text-white shadow-lg">
          {aviso}
        </div>
      )}
    </div>
  )
}