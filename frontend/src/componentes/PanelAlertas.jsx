import { ESTILO_SEVERIDAD } from '../utilidades'

export default function PanelAlertas({ alertas, fechaRef, onCambiarFecha }) {
  const contar = (severidad) => alertas.filter((a) => a.severidad === severidad).length

  return (
    <section className="mb-6 rounded-2xl bg-white p-5 shadow-sm">
      <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-slate-700">Alertas del motor de reglas</h2>
          <p className="text-xs text-slate-500">
            {contar('critica')} críticas · {contar('advertencia')} advertencias · {contar('info')} informativas
          </p>
        </div>
        <label className="flex items-center gap-2 text-xs text-slate-500">
          Fecha de referencia (simulación)
          <input
            type="date"
            value={fechaRef}
            onChange={(e) => onCambiarFecha(e.target.value)}
            className="rounded-lg border border-slate-300 px-2 py-1 text-sm text-slate-700"
          />
        </label>
      </div>

      {alertas.length === 0 ? (
        <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">
          Sin alertas para la fecha de referencia seleccionada.
        </p>
      ) : (
        <ul className="grid gap-2 lg:grid-cols-2">
          {alertas.map((a, i) => {
            const estilo = ESTILO_SEVERIDAD[a.severidad]
            return (
              <li key={`${a.licitacion_id}-${a.codigo}-${i}`} className={`rounded-lg border p-3 ${estilo.caja}`}>
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${estilo.etiqueta}`}>
                    {estilo.texto}
                  </span>
                  <span className="font-mono text-xs text-slate-500">{a.cuce}</span>
                </div>
                <p className="text-sm font-semibold text-slate-800">{a.titulo}</p>
                <p className="text-xs text-slate-600">{a.detalle}</p>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}