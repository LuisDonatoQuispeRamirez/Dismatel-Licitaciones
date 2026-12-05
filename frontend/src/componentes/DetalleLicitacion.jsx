import { useCallback, useEffect, useState } from 'react'
import { cambiarEtiqueta, obtenerDetalle } from '../api'
import { ESTILO_ETAPA, ESTILO_SEVERIDAD, formatoBs, formatoFecha } from '../utilidades'
import GarantiasPanel from './GarantiasPanel'
import LineaTiempo from './LineaTiempo'
import ModalEtapa from './ModalEtapa'

const NOMBRE_PRIORIDAD = ['Sin asignar', 'Baja', 'Media', 'Alta']
const GARANTIAS = ['Seriedad de Propuesta', 'Cumplimiento de Contrato', 'Funcionamiento de Maquinaria']

function Dato({ etiqueta, children }) {
  return (
    <div>
      <p className="text-xs text-slate-400">{etiqueta}</p>
      <p className="text-sm font-medium text-slate-800">{children}</p>
    </div>
  )
}

export default function DetalleLicitacion({ licitacionId, etapas, fechaRef, onVolver, onCambio }) {
  const [detalle, setDetalle] = useState(null)
  const [error, setError] = useState('')
  const [errorEtiqueta, setErrorEtiqueta] = useState('')
  const [modalAbierto, setModalAbierto] = useState(false)
  const [etiquetaNueva, setEtiquetaNueva] = useState('')

  const cargar = useCallback(() => {
    obtenerDetalle(licitacionId, fechaRef)
      .then((d) => {
        setDetalle(d)
        setError('')
      })
      .catch((e) => setError(e.message))
  }, [licitacionId, fechaRef])

  useEffect(() => {
    cargar()
  }, [cargar])

  const actualizar = (nuevo) => {
    setDetalle(nuevo)
    onCambio() // refresca la lista del dashboard
  }

  const modificarEtiqueta = async (accion, etiqueta) => {
    if (!etiqueta) return
    setErrorEtiqueta('')
    try {
      actualizar(await cambiarEtiqueta(licitacionId, { accion, etiqueta }, fechaRef))
      setEtiquetaNueva('')
    } catch (e) {
      setErrorEtiqueta(e.message)
    }
  }

  if (error) {
    return (
      <div>
        <button onClick={onVolver} className="mb-4 text-sm text-indigo-600 hover:underline">
          ← Volver al dashboard
        </button>
        <p className="rounded-lg bg-red-50 p-4 text-sm text-red-700">{error}</p>
      </div>
    )
  }
  if (!detalle) return <p className="text-slate-500">Cargando detalle…</p>

  const l = detalle.licitacion
  const indiceActual = etapas.findIndex((e) => e.nombre === l.etapa)
  const cerrada = l.etapa === 'Cerrado'
  const responsable = etapas[indiceActual]?.responsable

  const estiloPaso = {
    hecha: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    actual: 'border-indigo-600 bg-indigo-600 text-white',
    pendiente: 'border-slate-200 bg-white text-slate-400',
  }

  return (
    <div className="space-y-6">
      <button onClick={onVolver} className="text-sm text-indigo-600 hover:underline">
        ← Volver al dashboard
      </button>

      {/* Encabezado */}
      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono text-sm text-slate-500">{l.cuce}</p>
            <h2 className="text-lg font-bold text-slate-800">{l.objeto}</h2>
            <p className="text-sm text-slate-500">{l.entidad}</p>
          </div>
          <div className="text-right">
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${ESTILO_ETAPA[l.etapa]}`}>{l.etapa}</span>
            <p className="mt-2 text-xs text-slate-400">Responsable de la etapa: {responsable}</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Dato etiqueta="Monto referencial">{formatoBs(l.monto_referencial)}</Dato>
          <Dato etiqueta="Fecha de presentación">{formatoFecha(l.fecha_presentacion)}</Dato>
          <Dato etiqueta="Origen / modalidad">
            {l.tipo}
            {l.modalidad ? ` · ${l.modalidad}` : ''}
          </Dato>
          <Dato etiqueta="Ejecutivo · prioridad">
            {l.vendedor ?? 'Sin asignar'} · {NOMBRE_PRIORIDAD[l.prioridad]}
          </Dato>
          <Dato etiqueta="Documento adjunto (DBC)">{l.documento ?? '—'}</Dato>
        </div>

        <ol className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-5 xl:grid-cols-9">
          {etapas.map((e, i) => {
            const estado = i < indiceActual ? 'hecha' : i === indiceActual ? 'actual' : 'pendiente'
            return (
              <li
                key={e.numero}
                title={e.descripcion}
                className={`rounded-lg border p-2 text-center text-xs font-semibold ${estiloPaso[estado]}`}
              >
                {e.numero}. {e.nombre}
              </li>
            )
          })}
        </ol>

        <div className="mt-5 flex justify-end">
          <button
            onClick={() => setModalAbierto(true)}
            disabled={cerrada}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {cerrada ? 'Proceso cerrado y archivado' : 'Cambiar etapa'}
          </button>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <GarantiasPanel monto={l.monto_referencial} tipo={l.tipo} />

          {/* Etiquetas */}
          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="mb-3 text-sm font-semibold text-slate-700">Etiquetas operativas</h3>

            {l.etiquetas.length === 0 ? (
              <p className="text-sm text-slate-400">Sin etiquetas activas.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {l.etiquetas.map((t) => (
                  <span
                    key={t}
                    className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs ${
                      GARANTIAS.includes(t) ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {t}
                    {!cerrada && (
                      <button
                        onClick={() => modificarEtiqueta('retirar', t)}
                        title="Retirar etiqueta"
                        className="ml-1 font-bold text-slate-400 hover:text-red-600"
                      >
                        ×
                      </button>
                    )}
                  </span>
                ))}
              </div>
            )}

            {detalle.etiquetas_disponibles.length > 0 ? (
              <div className="mt-4 flex gap-2">
                <select
                  value={etiquetaNueva}
                  onChange={(e) => setEtiquetaNueva(e.target.value)}
                  className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  <option value="">— Agregar etiqueta —</option>
                  {detalle.etiquetas_disponibles.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <button
                  onClick={() => modificarEtiqueta('agregar', etiquetaNueva)}
                  disabled={!etiquetaNueva}
                  className="rounded-lg border border-indigo-600 px-3 py-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 disabled:opacity-40"
                >
                  Agregar
                </button>
              </div>
            ) : (
              <p className="mt-4 text-xs text-slate-400">
                {['Nuevo', 'Asignados'].includes(l.etapa)
                  ? 'En esta etapa todavía no se usan etiquetas operativas.'
                  : 'No hay más etiquetas disponibles para esta etapa.'}
              </p>
            )}

            {errorEtiqueta && <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{errorEtiqueta}</p>}
          </section>

          {/* Alertas de esta licitación */}
          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="mb-3 text-sm font-semibold text-slate-700">Alertas del motor de reglas</h3>
            {detalle.alertas.length === 0 ? (
              <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">
                Sin alertas para la fecha de referencia ({formatoFecha(fechaRef)}).
              </p>
            ) : (
              <ul className="space-y-2">
                {detalle.alertas.map((a, i) => {
                  const estilo = ESTILO_SEVERIDAD[a.severidad]
                  return (
                    <li key={i} className={`rounded-lg border p-3 ${estilo.caja}`}>
                      <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${estilo.etiqueta}`}>
                        {estilo.texto}
                      </span>
                      <p className="mt-1 text-sm font-semibold text-slate-800">{a.titulo}</p>
                      <p className="text-xs text-slate-600">{a.detalle}</p>
                    </li>
                  )
                })}
              </ul>
            )}
          </section>
        </div>

        {/* Historial */}
        <section className="h-fit rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-sm font-semibold text-slate-700">Historial de trazabilidad</h3>
          <LineaTiempo eventos={detalle.historial} />
        </section>
      </div>

      {modalAbierto && (
        <ModalEtapa
          detalle={detalle}
          etapas={etapas}
          fechaRef={fechaRef}
          onCerrar={() => setModalAbierto(false)}
          onGuardado={(nuevo) => {
            actualizar(nuevo)
            setModalAbierto(false)
          }}
        />
      )}
    </div>
  )
}