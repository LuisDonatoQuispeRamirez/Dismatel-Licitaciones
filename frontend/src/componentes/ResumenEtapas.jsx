import { ESTILO_ETAPA } from '../utilidades'

export default function ResumenEtapas({ etapas, licitaciones, seleccionada, onSeleccionar }) {
  const contar = (nombre) => licitaciones.filter((l) => l.etapa === nombre).length

  return (
    <section className="border-b border-marca-100 bg-marca-50">
      <div className="mx-auto max-w-[1600px] px-4 py-3 sm:px-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-marca-700">
          Etapas de las licitaciones
        </p>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 xl:grid-cols-9">
          {etapas.map((e) => {
            const activa = seleccionada === e.nombre
            return (
              <button
                key={e.numero}
                onClick={() => onSeleccionar(activa ? 'Todas' : e.nombre)}
                title={`${e.descripcion} · Responsable: ${e.responsable}`}
                className={`flex items-center justify-between gap-2 rounded-lg border bg-white px-3 py-2 text-left transition hover:shadow-sm ${
                  activa ? 'border-marca-600 ring-2 ring-marca-200' : 'border-slate-200'
                }`}
              >
                <span className="min-w-0">
                  <span className="block text-[10px] text-slate-400">Etapa {e.numero}</span>
                  <span className="block truncate text-sm font-semibold text-slate-800">{e.nombre}</span>
                </span>
                <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${ESTILO_ETAPA[e.nombre]}`}>
                  {contar(e.nombre)}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}