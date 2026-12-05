const OPCIONES = [
  { id: 'dashboard', texto: 'Dashboard', ayuda: 'Licitaciones y etapas' },
  { id: 'dbc', texto: 'Cargar DBC (OCR)', ayuda: 'Registrar desde un PDF' },
  { id: 'reglas', texto: 'Motor de reglas', ayuda: 'Pólizas y alertas' },
]

export default function MenuLateral({ abierto, vistaActual, onSeleccionar, onCerrar }) {
  return (
    <>
      {/* Fondo oscuro: al hacer clic se cierra el menú */}
      <div
        onClick={onCerrar}
        className={`fixed inset-0 z-40 bg-slate-900/40 transition-opacity ${
          abierto ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <aside
        className={`fixed left-0 top-0 z-50 flex h-full w-72 flex-col bg-white shadow-xl transition-transform duration-200 ${
          abierto ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between bg-marca-700 px-5 py-4 text-white">
          <span className="font-semibold">Menú</span>
          <button
            onClick={onCerrar}
            aria-label="Cerrar menú"
            className="text-2xl leading-none text-marca-100 hover:text-white"
          >
            ×
          </button>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {OPCIONES.map((o) => {
            const activa = vistaActual === o.id || (o.id === 'dashboard' && vistaActual === 'detalle')
            return (
              <button
                key={o.id}
                onClick={() => onSeleccionar(o.id)}
                className={`w-full rounded-lg px-4 py-3 text-left transition ${
                  activa ? 'bg-marca-50 text-marca-700' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span className="block text-sm font-semibold">{o.texto}</span>
                <span className="block text-xs text-slate-400">{o.ayuda}</span>
              </button>
            )
          })}
        </nav>

        <p className="border-t border-slate-100 p-4 text-xs text-slate-400">
          Prototipo MPV · Dismatel Bolivia S.R.L.
        </p>
      </aside>
    </>
  )
}