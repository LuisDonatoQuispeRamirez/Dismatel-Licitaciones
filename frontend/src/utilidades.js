// "1850000" -> "Bs 1.850.000,00"
export const formatoBs = (n) =>
  'Bs ' +
  new Intl.NumberFormat('es-BO', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n || 0)

// "2026-12-18" -> "18/12/2026"
export const formatoFecha = (f) => (f ? f.split('-').reverse().join('/') : '—')

// Un color distinto para cada una de las 9 etapas
export const ESTILO_ETAPA = {
  'Nuevo': 'bg-slate-100 text-slate-700',
  'Asignados': 'bg-sky-100 text-sky-700',
  'En Proceso': 'bg-amber-100 text-amber-700',
  'Presentado': 'bg-violet-100 text-violet-700',
  'Ganada': 'bg-emerald-100 text-emerald-700',
  'Adjudicado': 'bg-teal-100 text-teal-700',
  'Finalizado': 'bg-indigo-100 text-indigo-700',
  'Cobranza': 'bg-orange-100 text-orange-700',
  'Cerrado': 'bg-zinc-200 text-zinc-700',
}


// Estilos de las alertas según su severidad
export const ESTILO_SEVERIDAD = {
  critica: { caja: 'border-red-200 bg-red-50', etiqueta: 'bg-red-600 text-white', texto: 'Crítica' },
  advertencia: { caja: 'border-amber-200 bg-amber-50', etiqueta: 'bg-amber-500 text-white', texto: 'Advertencia' },
  info: { caja: 'border-sky-200 bg-sky-50', etiqueta: 'bg-sky-600 text-white', texto: 'Info' },
}


// "2026-12-05 09:30" -> "05/12/2026 09:30"
export const formatoFechaHora = (f) => {
  if (!f) return '—'
  const [fecha, hora] = f.split(' ')
  return `${formatoFecha(fecha)} ${hora ?? ''}`.trim()
}