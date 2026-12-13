import { LOGO_URL } from '../config'

export default function BarraSuperior({
  onAlternarMenu,
  menuAbierto = true,
  mostrarCampana = false,
  alertasVisibles = true,
  totalAlertas = 0,
  hayCriticas = false,
  onAlternarAlertas,
}) {
  return (
    <header className="sticky top-0 z-30 border-b-4 border-marca-600 bg-white shadow-sm">
      <div className="mx-auto grid max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 py-3 sm:px-6">
        {/* Izquierda: menú + título */}
        <div className="flex items-center gap-3">
          <button
            onClick={onAlternarMenu}
            aria-label={menuAbierto ? 'Ocultar menú' : 'Mostrar menú'}
            title={menuAbierto ? 'Ocultar menú' : 'Mostrar menú'}
            className="rounded-lg p-2 text-marca-700 transition-colors duration-150 hover:bg-marca-50"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div className="leading-tight">
            <h1 className="text-base font-bold text-marca-700 sm:text-lg">Gestión de Licitaciones</h1>
            <p className="text-xs text-slate-500 sm:text-sm">Dismatel Bolivia S.R.L.</p>
          </div>
        </div>

        {/* Centro: logo */}
        <div className="flex h-10 items-center justify-center">
          {LOGO_URL ? (
            <img src={LOGO_URL} alt="Logo de Dismatel" className="max-h-10 w-auto max-w-[160px] object-contain" />
          ) : (
            <div className="rounded border border-dashed border-marca-300 px-3 py-1 text-xs text-marca-400">LOGO</div>
          )}
        </div>

        {/* Derecha: campana de alertas + indicador de prototipo */}
        <div className="flex items-center justify-end gap-3">
          {mostrarCampana && (
            <button
              onClick={onAlternarAlertas}
              aria-label={alertasVisibles ? 'Ocultar alertas' : 'Mostrar alertas'}
              title={alertasVisibles ? 'Ocultar alertas' : 'Mostrar alertas'}
              className={`relative rounded-lg p-2 transition ${
                alertasVisibles ? 'bg-marca-100 text-marca-700' : 'text-marca-700 hover:bg-marca-50'
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 10-12 0v3.2a2 2 0 01-.6 1.4L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
              {totalAlertas > 0 && (
                <span
                  key={totalAlertas}
                  className={`animate-pop absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[11px] font-bold text-white ${
                    hayCriticas ? 'bg-red-600' : 'bg-amber-500'
                  }`}
                >
                  {totalAlertas}
                </span>
              )}
            </button>
          )}
        </div>
      </div>
    </header>
  )
}