import { LOGO_URL } from '../config'

export default function BarraSuperior({ onAbrirMenu }) {
  return (
    <header className="sticky top-0 z-30 border-b-4 border-marca-600 bg-white shadow-sm">
      <div className="mx-auto grid max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 py-3 sm:px-6">
        {/* Izquierda: menú + título */}
        <div className="flex items-center gap-3">
          <button
            onClick={onAbrirMenu}
            aria-label="Abrir menú"
            className="rounded-lg p-2 text-marca-700 hover:bg-marca-50"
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

        {/* Derecha: indicador de prototipo */}
        <div className="flex justify-end">
          <span className="hidden rounded-full bg-marca-50 px-3 py-1 text-xs font-semibold text-marca-700 sm:inline">
            Prototipo
          </span>
        </div>
      </div>
    </header>
  )
}