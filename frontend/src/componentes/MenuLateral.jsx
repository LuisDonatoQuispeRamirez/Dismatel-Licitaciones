const OPCIONES = [
  {
    id: 'dashboard',
    texto: 'Dashboard',
    ayuda: 'Licitaciones y etapas',
    icono:
      'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z',
  },
  {
    id: 'dbc',
    texto: 'Cargar DBC (OCR)',
    ayuda: 'Registrar desde un PDF',
    icono: 'M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12',
  },
  {
    id: 'reglas',
    texto: 'Motor de reglas',
    ayuda: 'Pólizas y alertas',
    icono:
      'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4',
  },
]

const ICONO_PUNTOS = 'M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z'

function Icono({ ruta }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5 shrink-0"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d={ruta} />
    </svg>
  )
}

export default function MenuLateral({ abierto, vistaActual, onSeleccionar, onCerrar }) {
  return (
    <>
      {/* Fondo oscuro: solo en pantallas pequeñas; al hacer clic se cierra el menú */}
      <div
        onClick={onCerrar}
        className={`fixed inset-0 z-40 bg-slate-900/40 transition-opacity duration-300 lg:hidden ${
          abierto ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Contenedor: en pantallas grandes ocupa espacio y se colapsa a ancho 0 al ocultarse */}
      <div
        aria-hidden={!abierto}
        className={`fixed left-0 top-0 z-50 h-screen w-64 overflow-hidden transition-[width,translate] duration-300 ease-out lg:sticky lg:z-20 lg:shrink-0 lg:translate-x-0 ${
          abierto ? 'translate-x-0 lg:w-64' : '-translate-x-full lg:w-0'
        }`}
      >
        <aside className="flex h-full w-64 flex-col border-r border-slate-200 bg-white shadow-xl lg:shadow-none">
          {/* Cabecera del menú (solo en pantallas pequeñas) */}
          <div className="flex items-center justify-between bg-marca-700 px-5 py-4 text-white lg:hidden">
            <span className="font-semibold">Menú</span>
            <button
              onClick={onCerrar}
              aria-label="Cerrar menú"
              className="text-2xl leading-none text-marca-100 transition-colors hover:text-white"
            >
              ×
            </button>
          </div>

          <p className="px-6 pb-2 pt-5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Menú principal
          </p>

          <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-1">
            {OPCIONES.map((o) => {
              const activa = vistaActual === o.id || (o.id === 'dashboard' && vistaActual === 'detalle')
              return (
                <button
                  key={o.id}
                  onClick={() => onSeleccionar(o.id)}
                  title={o.ayuda}
                  className={`flex w-full items-center gap-3 rounded-lg border-l-4 px-3 py-2.5 text-left text-sm font-medium transition-colors duration-150 ${
                    activa
                      ? 'border-marca-600 bg-marca-50 text-marca-700'
                      : 'border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Icono ruta={o.icono} />
                  {o.texto}
                </button>
              )
            })}
          </nav>

          {/* Bloque de usuario: solo estético, todavía no hace nada */}
          <div className="border-t border-slate-100 p-3">
            <div
              title="Perfil de usuario (próximamente)"
              className="flex cursor-default items-center gap-3 rounded-xl bg-slate-50 p-3"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-marca-600 text-sm font-bold text-white">
                UD
              </div>
              <div className="min-w-0 flex-1 leading-tight">
                <p className="truncate text-sm font-semibold text-slate-800">Usuario demo</p>
                <p className="truncate text-xs text-slate-500">Área Comercial y Operativa</p>
              </div>
              <span className="text-slate-400">
                <Icono ruta={ICONO_PUNTOS} />
              </span>
            </div>
          </div>
        </aside>
      </div>
    </>
  )
}