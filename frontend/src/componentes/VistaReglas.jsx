import { useState } from 'react'
import GarantiasPanel from './GarantiasPanel'
import { ESTILO_SEVERIDAD, formatoBs } from '../utilidades'

const REGLAS = [
  { codigo: 'P1', texto: 'Garantía de Seriedad de Propuesta: 1 % del monto referencial.' },
  { codigo: 'P2', texto: 'Garantía de Cumplimiento de Contrato: 7 % del monto (estimado sobre el referencial).' },
  { codigo: 'R1', texto: 'Plazo: antes de Presentado, alerta crítica si vence, es hoy o faltan 3 días o menos; advertencia de 4 a 7 días.' },
  { codigo: 'R2', texto: 'Asignación: en Nuevo se informa la asignación pendiente; en otras etapas, un proceso sin ejecutivo es advertencia.' },
  { codigo: 'R3', texto: 'Procesos SICOES en En Proceso, Presentado o Ganada deben tener la etiqueta Seriedad de Propuesta.' },
  { codigo: 'R4', texto: 'Procesos SICOES en Adjudicado o Finalizado deben tener la etiqueta Cumplimiento de Contrato.' },
  { codigo: 'R5', texto: 'En Finalizado, "Pendiente Facturación" genera una advertencia.' },
  { codigo: 'R6', texto: 'En Cobranza se informan el pago pendiente y las garantías sin devolver (impiden el cierre).' },
]

export default function VistaReglas({ licitaciones, alertas }) {
  const [seleccion, setSeleccion] = useState('')
  const [montoManual, setMontoManual] = useState('')
  const [tipoManual, setTipoManual] = useState('SICOES')

  const lic = licitaciones.find((l) => String(l.id) === seleccion)
  const monto = lic ? lic.monto_referencial : Number(montoManual)
  const tipo = lic ? lic.tipo : tipoManual
  const alertasLic = lic ? alertas.filter((a) => a.licitacion_id === lic.id) : []

  const clase =
    'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none'

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4">
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-1 text-lg font-bold text-slate-800">Calculadora de pólizas</h2>
          <p className="mb-4 text-sm text-slate-500">Elige una licitación registrada o ingresa un monto manualmente.</p>

          <label className="mb-1 block text-sm font-medium text-slate-700">Licitación</label>
          <select value={seleccion} onChange={(e) => setSeleccion(e.target.value)} className={`${clase} mb-3`}>
            <option value="">— Ingresar monto manualmente —</option>
            {licitaciones.map((l) => (
              <option key={l.id} value={l.id}>
                {l.cuce} · {l.entidad}
              </option>
            ))}
          </select>

          {lic ? (
            <p className="rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
              {lic.objeto}
              <br />
              <b>Monto referencial: {formatoBs(lic.monto_referencial)}</b> · Etapa: {lic.etapa}
            </p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Monto referencial (Bs)</label>
                <input
                  type="number"
                  min="0"
                  className={clase}
                  value={montoManual}
                  onChange={(e) => setMontoManual(e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Origen</label>
                <select className={clase} value={tipoManual} onChange={(e) => setTipoManual(e.target.value)}>
                  <option value="SICOES">SICOES (Estado)</option>
                  <option value="Privado">Cliente privado</option>
                </select>
              </div>
            </div>
          )}
        </div>

        <GarantiasPanel monto={monto} tipo={tipo} />

        {lic && (
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="mb-3 text-sm font-semibold text-slate-700">Alertas de esta licitación</h3>
            {alertasLic.length === 0 ? (
              <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">
                Sin alertas para la fecha de referencia actual.
              </p>
            ) : (
              <ul className="space-y-2">
                {alertasLic.map((a, i) => {
                  const estilo = ESTILO_SEVERIDAD[a.severidad]
                  return (
                    <li key={i} className={`rounded-lg border p-3 ${estilo.caja}`}>
                      <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${estilo.etiqueta}`}>
                        {estilo.texto}
                      </span>
                      <p className="mt-1 text-sm font-semibold text-slate-800">{a.titulo}</p>
                      <p className="text-xs text-slate-600">{a.detalle}</p>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        )}
      </div>

      <div className="h-fit rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="mb-3 text-lg font-bold text-slate-800">Reglas vigentes del motor</h2>
        <ul className="space-y-3">
          {REGLAS.map((r) => (
            <li key={r.codigo} className="flex gap-3 text-sm text-slate-600">
              <span className="h-fit rounded bg-indigo-50 px-2 py-0.5 font-mono text-xs font-bold text-indigo-700">
                {r.codigo}
              </span>
              <span>{r.texto}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-slate-400">
          Los porcentajes y los plazos de alerta se configuran en el servidor (config.py).
        </p>
      </div>
    </div>
  )
}