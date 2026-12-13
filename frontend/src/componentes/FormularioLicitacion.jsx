import GarantiasPanel from './GarantiasPanel'

function Insignia({ valor }) {
  if (valor === undefined) return null
  const pct = Math.round(valor * 100)
  const bien = valor >= 0.9
  return (
    <span
      className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
        bien ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-100 text-amber-800'
      }`}
    >
      {bien ? `${pct} % confianza` : `${pct} % · Revisar`}
    </span>
  )
}

function Campo({ etiqueta, confianza, children }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between gap-2">
        <label className="text-sm font-medium text-slate-700">{etiqueta}</label>
        <Insignia valor={confianza} />
      </div>
      {children}
    </div>
  )
}

export default function FormularioLicitacion({
  valores,
  confianzas,
  onCambiar,
  onRegistrar,
  onDescartar,
  registrando,
  error,
}) {
  const clase =
    'w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-marca-500 focus:outline-none'
  const cambiar = (campo) => (e) => onCambiar(campo, e.target.value)

  return (
    <div className="animate-aparecer rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="mb-1 text-lg font-bold text-slate-800">2. Revisa y confirma los datos</h2>
      <p className="mb-4 text-sm text-slate-500">
        Los campos marcados con "Revisar" tienen baja confianza de lectura. Puedes corregirlos antes de registrar.
      </p>

      <div className="space-y-3">
        <Campo etiqueta="CUCE / Código" confianza={confianzas.cuce}>
          <input className={clase} value={valores.cuce} onChange={cambiar('cuce')} />
        </Campo>

        <div className="grid gap-3 sm:grid-cols-2">
          <Campo etiqueta="Origen">
            <select className={clase} value={valores.tipo} onChange={cambiar('tipo')}>
              <option value="SICOES">SICOES (Estado)</option>
              <option value="Privado">Cliente privado</option>
            </select>
          </Campo>
          <Campo etiqueta="Modalidad" confianza={confianzas.modalidad}>
            <input className={clase} value={valores.modalidad} onChange={cambiar('modalidad')} />
          </Campo>
        </div>

        <Campo etiqueta="Entidad convocante" confianza={confianzas.entidad}>
          <input className={clase} value={valores.entidad} onChange={cambiar('entidad')} />
        </Campo>

        <Campo etiqueta="Objeto de contratación" confianza={confianzas.objeto}>
          <textarea rows={3} className={clase} value={valores.objeto} onChange={cambiar('objeto')} />
        </Campo>

        <div className="grid gap-3 sm:grid-cols-2">
          <Campo etiqueta="Monto referencial (Bs)" confianza={confianzas.monto_referencial}>
            <input
              type="number"
              min="0"
              step="0.01"
              className={clase}
              value={valores.monto_referencial}
              onChange={cambiar('monto_referencial')}
            />
          </Campo>
          <Campo etiqueta="Fecha límite de presentación" confianza={confianzas.fecha_presentacion}>
            <input
              type="date"
              className={clase}
              value={valores.fecha_presentacion}
              onChange={cambiar('fecha_presentacion')}
            />
          </Campo>
        </div>
      </div>

      <div className="mt-4">
        <GarantiasPanel monto={Number(valores.monto_referencial)} tipo={valores.tipo} />
      </div>

      <p className="mt-4 rounded-lg bg-slate-50 p-3 text-xs text-slate-500">
        Al registrar, la licitación se crea en la etapa <b>Nuevo</b> con el DBC adjunto. El cálculo de pólizas
        (1 % y 7 %) se realiza en la etapa <b>En Proceso</b>.
      </p>

      {error && <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <div className="mt-4 flex justify-end gap-3">
        <button
          onClick={onDescartar}
          disabled={registrando}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50"
        >
          Descartar
        </button>
        <button
          onClick={onRegistrar}
          disabled={registrando}
          className="rounded-lg bg-marca-600 px-4 py-2 text-sm font-semibold text-white hover:bg-marca-700 disabled:opacity-50"
        >
          {registrando ? 'Registrando…' : 'Registrar licitación'}
        </button>
      </div>
    </div>
  )
}