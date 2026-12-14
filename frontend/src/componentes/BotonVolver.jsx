export default function BotonVolver({ onClick, texto = 'Volver' }) {
  return (
    <button
      onClick={onClick}
      title="Volver al dashboard"
      className="group inline-flex items-center gap-2 rounded-lg border border-marca-600 bg-white px-3 py-2 text-sm font-semibold text-marca-700 shadow-sm transition-colors duration-150 hover:bg-marca-600 hover:text-white"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
      </svg>
      {texto}
    </button>
  )
}