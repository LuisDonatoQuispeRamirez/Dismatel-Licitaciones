import { ESTILO_ETAPA, formatoBs, formatoFecha } from '../utilidades'

const GARANTIAS = ['Seriedad de Propuesta', 'Cumplimiento de Contrato', 'Funcionamiento de Maquinaria']
const NOMBRE_PRIORIDAD = ['', 'Baja', 'Media', 'Alta']

function Estrellas({ valor }) {
  if (!valor) return <span className="text-xs text-slate-400">Sin asignar</span>
  return (
    <span className="whitespace-nowrap text-amber-500" title={`Prioridad ${NOMBRE_PRIORIDAD[valor]}`}>
      {'★'.repeat(valor)}
      <span className="text-slate-300">{'★'.repeat(3 - valor)}</span>
    </span>
  )
}

export default function TablaLicitaciones({ licitaciones, etapas, totalGeneral, onVerDetalle }) {
  const descripcion = Object.fromEntries(etapas.map((e) => [e.nombre, e.descripcion]))
  const montoTotal = licitaciones.reduce((suma, l) => suma + l.monto_referencial, 0)

  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <p className="mb-3 text-sm text-slate-500">
        Mostrando <b className="text-slate-800">{licitaciones.length}</b> de {totalGeneral} licitaciones ·
        Monto referencial mostrado: <b className="text-slate-800">{formatoBs(montoTotal)}</b>
      </p>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[960px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
              <th className="py-3 pr-3">CUCE / Código</th>
              <th className="py-3 pr-3">Objeto de contratación</th>
              <th className="py-3 pr-3">Entidad</th>
              <th className="py-3 pr-3 text-right">Monto referencial</th>
              <th className="py-3 pr-3">Presentación</th>
              <th className="py-3 pr-3">Prioridad</th>
              <th className="py-3 pr-3">Etapa actual</th>
              <th className="py-3">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {licitaciones.map((l, i) => (
              <tr
                key={l.id}
                style={{ animationDelay: `${Math.min(i, 8) * 30}ms` }}
                className="animate-fundir border-b border-slate-100 align-top transition-colors hover:bg-slate-50"
              >
                <td className="py-3 pr-3">
                  <p className="font-mono text-xs text-slate-700">{l.cuce}</p>
                  <span
                    className={`mt-1 inline-block rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                      l.tipo === 'SICOES' ? 'bg-blue-50 text-blue-700' : 'bg-fuchsia-50 text-fuchsia-700'
                    }`}
                  >
                    {l.tipo}
                  </span>
                </td>
                <td className="py-3 pr-3 text-slate-800">
                  {l.objeto}
                  <p className="mt-1 text-xs text-slate-400">Vendedor: {l.vendedor ?? 'Sin asignar'}</p>
                </td>
                <td className="py-3 pr-3 text-slate-600">{l.entidad}</td>
                <td className="whitespace-nowrap py-3 pr-3 text-right font-semibold text-slate-800">
                  {formatoBs(l.monto_referencial)}
                </td>
                <td className="whitespace-nowrap py-3 pr-3 text-slate-600">{formatoFecha(l.fecha_presentacion)}</td>
                <td className="py-3 pr-3">
                  <Estrellas valor={l.prioridad} />
                </td>
                <td className="py-3 pr-3">
                  <span
                    title={descripcion[l.etapa]}
                    className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${ESTILO_ETAPA[l.etapa]}`}
                  >
                    {l.etapa}
                  </span>
                  {l.etiquetas.length > 0 && (
                    <div className="mt-2 flex max-w-[260px] flex-wrap gap-1">
                      {l.etiquetas.map((t) => (
                        <span
                          key={t}
                          className={`rounded px-1.5 py-0.5 text-[10px] ${
                            GARANTIAS.includes(t) ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </td>
                <td className="py-3">
                  <button
                    onClick={() => onVerDetalle(l.id)}
                    className="whitespace-nowrap rounded-lg bg-marca-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-marca-700"
                  >
                    Ver detalle
                  </button>
                </td>
              </tr>
            ))}
            {licitaciones.length === 0 && (
              <tr>
                <td colSpan={8} className="py-10 text-center text-slate-400">
                  No hay licitaciones que coincidan con los filtros.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}