import { useEffect, useState } from 'react'
import { obtenerGarantias } from '../api'
import { formatoBs } from '../utilidades'

export default function GarantiasPanel({ monto, tipo }) {
  const [g, setG] = useState(null)
  const [error, setError] = useState('')

  // Pide el cálculo al servidor medio segundo después de que el usuario deja de escribir
  useEffect(() => {
    if (!(monto > 0)) {
      setG(null)
      return
    }
    let cancelado = false
    const espera = setTimeout(() => {
      obtenerGarantias(monto, tipo)
        .then((r) => {
          if (!cancelado) {
            setG(r)
            setError('')
          }
        })
        .catch((e) => {
          if (!cancelado) setError(e.message)
        })
    }, 350)
    return () => {
      cancelado = true
      clearTimeout(espera)
    }
  }, [monto, tipo])

  const pct = (x) => `${Math.round(x * 100)} %`

  return (
    <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-4">
      <h3 className="mb-3 text-sm font-semibold text-indigo-900">Pólizas de garantía calculadas</h3>

      {error && <p className="text-sm text-red-700">{error}</p>}

      {!error && !g && <p className="text-sm text-slate-500">Ingresa un monto mayor a 0 para calcular las pólizas.</p>}

      {!error && g && (
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg bg-white p-3 shadow-sm">
              <p className="text-xs text-slate-500">Seriedad de Propuesta ({pct(g.porcentaje_seriedad)})</p>
              <p className="text-lg font-bold text-indigo-700">{formatoBs(g.seriedad)}</p>
            </div>
            <div className="rounded-lg bg-white p-3 shadow-sm">
              <p className="text-xs text-slate-500">Cumplimiento de Contrato ({pct(g.porcentaje_cumplimiento)})</p>
              <p className="text-lg font-bold text-indigo-700">{formatoBs(g.cumplimiento)}</p>
            </div>
            <div className="rounded-lg bg-white p-3 shadow-sm">
              <p className="text-xs text-slate-500">Total de garantías</p>
              <p className="text-lg font-bold text-slate-800">{formatoBs(g.total)}</p>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-500">{g.nota}</p>
        </>
      )}
    </div>
  )
}