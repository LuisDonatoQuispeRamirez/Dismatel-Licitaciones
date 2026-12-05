import { ESTILO_ETAPA } from '../utilidades'

export default function ResumenEtapas({ etapas, licitaciones, seleccionada, onSeleccionar }) {
  const contar = (nombre) => licitaciones.filter((l) => l.etapa === nombre).length

  return (
    <section className="mb-6">
      <h2 className="mb-3 text-sm font-semibold text-slate-600">
        Flujo de 9 etapas · haz clic en una etapa para filtrar la tabla
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-9">
        {etapas.map((e) => {
          const activa = seleccionada === e.nombre
          return (
            <button
              key={e.numero}
              onClick={() => onSeleccionar(activa ? 'Todas' : e.nombre)}
              title={`${e.descripcion} · Responsable: ${e.responsable}`}
              className={`rounded-xl border bg-white p-3 text-left shadow-sm transition hover:shadow-md ${
                activa ? 'border-indigo-500 ring-2 ring-indigo-200' : 'border-slate-200'
              }`}
            >
              <span className="text-xs text-slate-400">Etapa {e.numero}</span>
              <p className="text-sm font-semibold text-slate-800">{e.nombre}</p>
              <span
                className={`mt-2 inline-block rounded-full px-2 py-0.5 text-xs font-bold ${ESTILO_ETAPA[e.nombre]}`}
              >
                {contar(e.nombre)}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}