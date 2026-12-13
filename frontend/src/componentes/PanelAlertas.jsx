import { ESTILO_SEVERIDAD } from '../utilidades'

export default function PanelAlertas({ alertas, fechaRef, onCambiarFecha, onOcultar }) {
  const contar = (severidad) => alertas.filter((a) => a.severidad === severidad).length

  return (
    <aside className="w-full shrink-0 self-start rounded-2xl bg-white p-4 shadow-sm lg:sticky lg:top-24 lg:w-80">
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold text-slate-700">Alertas del motor de reglas</h2>
          <p className="text-xs text-slate-500">
            {contar('critica')} críticas · {contar('advertencia')} advertencias · {contar('info')} info
          </p>
        </div>
        <button
          onClick={onOcultar}
          aria-label="Cerrar panel de alertas"
          title="Cerrar"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors duration-150 hover:bg-red-600 hover:text-white"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>

      <label className="mb-3 block text-xs text-slate-500">
        Fecha de referencia (simulación)
        <input
          type="date"
          value={fechaRef}
          onChange={(e) => onCambiarFecha(e.target.value)}
          className="mt-1 w-full rounded-lg border border-slate-300 px-2 py-1 text-sm text-slate-700"
        />
      </label>

      {alertas.length === 0 ? (
        <p className="rounded-lg bg-marca-50 p-3 text-sm text-marca-700">
          Sin alertas para la fecha de referencia seleccionada.
        </p>
      ) : (
        <ul className="max-h-[60vh] space-y-2 overflow-y-auto pr-1">
          {alertas.map((a, i) => {
            const estilo = ESTILO_SEVERIDAD[a.severidad]
            return (
              <li
                key={`${a.licitacion_id}-${a.codigo}-${i}`}
                style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
                className={`animate-aparecer rounded-lg border p-3 ${estilo.caja}`}
              >
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${estilo.etiqueta}`}>
                    {estilo.texto}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">{a.cuce}</span>
                </div>
                <p className="text-sm font-semibold text-slate-800">{a.titulo}</p>
                <p className="text-xs text-slate-600">{a.detalle}</p>
              </li>
            )
          })}
        </ul>
      )}
    </aside>
  )
}