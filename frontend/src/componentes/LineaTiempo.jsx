import { formatoFechaHora } from '../utilidades'

const COLOR_PUNTO = {
  registro: 'bg-indigo-600',
  etapa: 'bg-emerald-600',
  etiqueta: 'bg-amber-500',
}

export default function LineaTiempo({ eventos }) {
  // Lo más reciente primero
  const ordenados = [...eventos].reverse()

  return (
    <ol className="space-y-5 border-l-2 border-slate-200 pl-5">
      {ordenados.map((e, i) => (
        <li key={i} className="relative">
          <span className={`absolute -left-[27px] top-1.5 h-3 w-3 rounded-full ${COLOR_PUNTO[e.tipo]}`} />
          <p className="text-sm font-semibold text-slate-800">{e.descripcion}</p>
          {e.comentario && <p className="text-sm text-slate-600">“{e.comentario}”</p>}
          <p className="text-xs text-slate-400">
            {formatoFechaHora(e.fecha)} · {e.responsable}
          </p>
        </li>
      ))}
    </ol>
  )
}