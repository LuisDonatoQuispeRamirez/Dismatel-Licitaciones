export default function FiltrosTabla({ filtros, etapas, onCambiar, onLimpiar }) {
  const clase =
    'rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none'

  return (
    <div className="mb-4 flex flex-col gap-3 lg:flex-row">
      <input
        value={filtros.busqueda}
        onChange={(e) => onCambiar('busqueda', e.target.value)}
        placeholder="Buscar por CUCE, objeto, entidad o vendedor…"
        className={`${clase} lg:flex-1`}
      />

      <select value={filtros.etapa} onChange={(e) => onCambiar('etapa', e.target.value)} className={clase}>
        <option value="Todas">Todas las etapas</option>
        {etapas.map((e) => (
          <option key={e.numero} value={e.nombre}>
            {e.numero}. {e.nombre}
          </option>
        ))}
      </select>

      <select value={filtros.tipo} onChange={(e) => onCambiar('tipo', e.target.value)} className={clase}>
        <option value="Todos">Todos los orígenes</option>
        <option value="SICOES">SICOES (Estado)</option>
        <option value="Privado">Cliente privado</option>
      </select>

      <select value={filtros.orden} onChange={(e) => onCambiar('orden', e.target.value)} className={clase}>
        <option value="defecto">Orden original</option>
        <option value="fecha-asc">Presentación: más próxima primero</option>
        <option value="fecha-desc">Presentación: más lejana primero</option>
        <option value="monto-desc">Monto: mayor a menor</option>
        <option value="monto-asc">Monto: menor a mayor</option>
      </select>

      <button
        onClick={onLimpiar}
        className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
      >
        Limpiar filtros
      </button>
    </div>
  )
}