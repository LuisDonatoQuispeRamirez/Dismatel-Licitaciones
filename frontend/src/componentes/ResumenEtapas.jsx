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
          {etapas.map((e, i) => {
            const activa = seleccionada === e.nombre
            return (
              <button
                key={e.numero}
                style={{ animationDelay: `${i * 40}ms` }}
                onClick={() => onSeleccionar(activa ? 'Todas' : e.nombre)}
                title={`${e.descripcion} · Responsable: ${e.responsable}`}
                className={`animate-aparecer flex h-32 flex-col items-center justify-between rounded-xl border bg-white px-2 py-3 text-center transition duration-150 hover:-translate-y-0.5 hover:shadow-md ${
                  activa ? 'border-marca-600 ring-2 ring-marca-200' : 'border-slate-200'
                }`}
              >
                <span className="text-[10px] uppercase tracking-wide text-slate-400">Etapa {e.numero}</span>
                <span className="text-sm font-semibold leading-tight text-slate-800">{e.nombre}</span>
                <span
                  className={`flex h-8 min-w-8 items-center justify-center rounded-full px-2 text-sm font-bold ${ESTILO_ETAPA[e.nombre]}`}
                >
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