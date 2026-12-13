import { useEffect, useMemo, useState } from 'react'
import { obtenerAlertas, obtenerEtapas, obtenerLicitaciones } from './api'
import BarraSuperior from './componentes/BarraSuperior'
import MenuLateral from './componentes/MenuLateral'
import ResumenEtapas from './componentes/ResumenEtapas'
import FiltrosTabla from './componentes/FiltrosTabla'
import TablaLicitaciones from './componentes/TablaLicitaciones'
import PanelAlertas from './componentes/PanelAlertas'
import IngestaDBC from './componentes/IngestaDBC'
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
    const [menuAbierto, setMenuAbierto] = useState(() => window.innerWidth >= 1024)
  const [alertasVisibles, setAlertasVisibles] = useState(true)
  const [licitaciones, setLicitaciones] = useState([])
  const [etapas, setEtapas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [filtros, setFiltros] = useState(FILTROS_INICIALES)
  const [aviso, setAviso] = useState('')
  const [alertas, setAlertas] = useState([])
  const [fechaRef, setFechaRef] = useState(() => new Date().toLocaleDateString('en-CA'))
  const [detalleId, setDetalleId] = useState(null)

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

  // Vuelve a pedir la lista 
  const recargarLicitaciones = () =>
    obtenerLicitaciones()
      .then(setLicitaciones)
      .catch(() => {})

  const seleccionarVista = (id) => {
    setVista(id)
    // En pantallas pequeñas el menú se cierra solo; en pantallas grandes se queda fijo
    if (window.innerWidth < 1024) setMenuAbierto(false)
  }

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

  const listo = !cargando && !error

  return (
    <div className="flex min-h-screen">
      <MenuLateral
        abierto={menuAbierto}
        vistaActual={vista}
        onSeleccionar={seleccionarVista}
        onCerrar={() => setMenuAbierto(false)}
      />

      <div className="min-w-0 flex-1">
        <BarraSuperior
          menuAbierto={menuAbierto}
          onAlternarMenu={() => setMenuAbierto((v) => !v)}
          mostrarCampana={listo && vista === 'dashboard'}
          alertasVisibles={alertasVisibles}
          totalAlertas={alertas.length}
          hayCriticas={alertas.some((a) => a.severidad === 'critica')}
          onAlternarAlertas={() => setAlertasVisibles((v) => !v)}
        />

        {/* Franja de etapas: justo debajo de la barra superior, solo en el Dashboard */}
        {listo && vista === 'dashboard' && (
          <ResumenEtapas
            etapas={etapas}
            licitaciones={licitaciones}
            seleccionada={filtros.etapa}
            onSeleccionar={(nombre) => cambiarFiltro('etapa', nombre)}
          />
        )}

        <main key={vista} className="animate-aparecer mx-auto max-w-[1600px] px-4 py-6 sm:px-6">
          {cargando && <p className="text-slate-500">Cargando datos…</p>}

          {error && <p className="rounded-lg bg-red-50 p-4 text-sm text-red-700">{error}</p>}

          {listo && vista === 'dashboard' && (
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
              <div className="min-w-0 flex-1">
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
              </div>

              <div
                aria-hidden={!alertasVisibles}
                className={`overflow-clip transition-all duration-300 ease-out lg:shrink-0 lg:self-stretch ${
                  alertasVisibles
                    ? 'max-h-[3000px] opacity-100 lg:w-80'
                    : 'pointer-events-none -mt-6 max-h-0 opacity-0 lg:-ml-6 lg:mt-0 lg:max-h-none lg:w-0'
                }`}
              >
                <PanelAlertas
                  alertas={alertas}
                  fechaRef={fechaRef}
                  onCambiarFecha={setFechaRef}
                  onOcultar={() => setAlertasVisibles(false)}
                />
              </div>
            </div>
          )}

          {listo && vista === 'dbc' && <IngestaDBC onRegistrada={alRegistrar} />}

          {listo && vista === 'reglas' && <VistaReglas licitaciones={licitaciones} alertas={alertas} />}

          {listo && vista === 'detalle' && (
            <DetalleLicitacion
              licitacionId={detalleId}
              etapas={etapas}
              fechaRef={fechaRef}
              onVolver={() => setVista('dashboard')}
              onCambio={recargarLicitaciones}
            />
          )}
        </main>
      </div>

      {aviso && (
        <div className="animate-aparecer fixed bottom-6 right-6 max-w-sm rounded-lg bg-slate-800 px-4 py-3 text-sm text-white shadow-lg">
          {aviso}
        </div>
      )}
    </div>
  )
}