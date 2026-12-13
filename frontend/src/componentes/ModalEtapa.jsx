import { useState } from 'react'
import { cambiarEtapa } from '../api'

const EJECUTIVOS = ['Carlos Rodriguez', 'Lucía Cruz', 'Andrea Rojas']

export default function ModalEtapa({ detalle, etapas, fechaRef, onCerrar, onGuardado }) {
  const l = detalle.licitacion

  const opciones = [
    detalle.etapa_siguiente && { nombre: detalle.etapa_siguiente, tipo: 'Avanzar' },
    detalle.etapa_anterior && { nombre: detalle.etapa_anterior, tipo: 'Retroceder' },
  ].filter(Boolean)

  const [destino, setDestino] = useState(opciones[0]?.nombre ?? '')
  const [comentario, setComentario] = useState('')
  const [vendedor, setVendedor] = useState(l.vendedor ?? '')
  const [prioridad, setPrioridad] = useState(l.prioridad ? String(l.prioridad) : '')
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)

  const opcion = opciones.find((o) => o.nombre === destino)
  const infoDestino = etapas.find((e) => e.nombre === destino)
  const pideAsignacion = destino === 'Asignados' && opcion?.tipo === 'Avanzar'

  const clase =
    'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-marca-500 focus:outline-none'

  const guardar = async () => {
    if (comentario.trim().length < 5) {
      setError('Escribe un comentario de al menos 5 caracteres.')
      return
    }
    setGuardando(true)
    setError('')
    try {
      const nuevo = await cambiarEtapa(
        l.id,
        {
          etapa_nueva: destino,
          comentario: comentario.trim(),
          vendedor: pideAsignacion ? vendedor.trim() || null : null,
          prioridad: pideAsignacion && prioridad ? Number(prioridad) : null,
        },
        fechaRef,
      )
      onGuardado(nuevo)
    } catch (e) {
      setError(e.message)
    } finally {
      setGuardando(false)
    }
  }

  return (
    <div className="animate-fondo fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="animate-escalar max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-800">Cambiar de etapa</h2>
            <p className="text-xs text-slate-500">
              {l.cuce} · etapa actual: <b>{l.etapa}</b>
            </p>
          </div>
          <button onClick={onCerrar} className="text-2xl leading-none text-slate-400 hover:text-slate-700">
            ×
          </button>
        </div>

        <label className="mb-1 block text-sm font-medium text-slate-700">Etapa destino</label>
        <select
          value={destino}
          onChange={(e) => {
            setDestino(e.target.value)
            setError('')
          }}
          className={`${clase} mb-2`}
        >
          {opciones.map((o) => (
            <option key={o.nombre} value={o.nombre}>
              {o.tipo}: {o.nombre}
            </option>
          ))}
        </select>
        {infoDestino && (
          <p className="mb-4 rounded-lg bg-slate-50 p-2 text-xs text-slate-500">
            {infoDestino.descripcion} · Responsable: {infoDestino.responsable}
          </p>
        )}

        {pideAsignacion && (
          <div className="mb-4 grid gap-3 rounded-lg border border-sky-100 bg-sky-50 p-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">Ejecutivo de ventas</label>
              <input
                list="ejecutivos"
                className={clase}
                value={vendedor}
                onChange={(e) => setVendedor(e.target.value)}
                placeholder="Selecciona o escribe"
              />
              <datalist id="ejecutivos">
                {EJECUTIVOS.map((n) => (
                  <option key={n} value={n} />
                ))}
              </datalist>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">Prioridad</label>
              <select className={clase} value={prioridad} onChange={(e) => setPrioridad(e.target.value)}>
                <option value="">— Seleccionar —</option>
                <option value="1">★ Baja</option>
                <option value="2">★★ Media</option>
                <option value="3">★★★ Alta</option>
              </select>
            </div>
          </div>
        )}

        <label className="mb-1 block text-sm font-medium text-slate-700">Comentario (obligatorio)</label>
        <textarea
          rows={3}
          value={comentario}
          onChange={(e) => {
            setComentario(e.target.value)
            setError('')
          }}
          placeholder="Ej.: Propuesta entregada en mesa de partes de la entidad."
          className={clase}
        />

        {error && <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

        <div className="mt-5 flex justify-end gap-3">
          <button
            onClick={onCerrar}
            disabled={guardando}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50"
          >
            Cancelar
          </button>
          <button
            onClick={guardar}
            disabled={guardando}
            className="rounded-lg bg-marca-600 px-4 py-2 text-sm font-semibold text-white hover:bg-marca-700 disabled:opacity-50"
          >
            {guardando ? 'Guardando…' : 'Confirmar cambio'}
          </button>
        </div>
      </div>
    </div>
  )
}