import { useEffect, useState } from 'react'
import { analizarDBC, obtenerDBCEjemplo, registrarLicitacion } from '../api'
import ZonaCargaDBC from './ZonaCargaDBC'
import FormularioLicitacion from './FormularioLicitacion'

const PASOS = [
  'Subiendo el documento al servidor…',
  'Aplicando OCR a las páginas del DBC…',
  'Identificando CUCE, entidad, objeto, monto y fecha…',
  'Validando formato y consistencia de los datos…',
]

export default function IngestaDBC({ onRegistrada }) {
  const [analizando, setAnalizando] = useState(false)
  const [paso, setPaso] = useState(0)
  const [resultado, setResultado] = useState(null)
  const [form, setForm] = useState(null)
  const [confianzas, setConfianzas] = useState({})
  const [error, setError] = useState('')
  const [registrando, setRegistrando] = useState(false)
  const [contadorEjemplo, setContadorEjemplo] = useState(0)

  // Animación de los pasos mientras el servidor procesa
  useEffect(() => {
    if (!analizando) return
    setPaso(0)
    const temporizador = setInterval(() => setPaso((p) => Math.min(p + 1, PASOS.length - 1)), 450)
    return () => clearInterval(temporizador)
  }, [analizando])

  const ejecutar = async (peticion) => {
    setError('')
    setResultado(null)
    setForm(null)
    setAnalizando(true)
    try {
      const r = await peticion()
      setResultado(r)
      setForm({
        cuce: r.datos.cuce,
        tipo: r.datos.tipo,
        modalidad: r.datos.modalidad ?? '',
        entidad: r.datos.entidad,
        objeto: r.datos.objeto,
        monto_referencial: String(r.datos.monto_referencial),
        fecha_presentacion: r.datos.fecha_presentacion,
      })
      setConfianzas(Object.fromEntries(r.campos.map((c) => [c.campo, c.confianza])))
    } catch (e) {
      setError(e.message)
    } finally {
      setAnalizando(false)
    }
  }

  const usarEjemplo = () => {
    ejecutar(() => obtenerDBCEjemplo(contadorEjemplo))
    setContadorEjemplo((n) => n + 1)
  }

  const descartar = () => {
    setResultado(null)
    setForm(null)
    setError('')
  }

  const registrar = async () => {
    setError('')
    setRegistrando(true)
    try {
      const creada = await registrarLicitacion({
        ...form,
        modalidad: form.modalidad.trim() || null,
        monto_referencial: Number(form.monto_referencial),
        documento: resultado?.archivo ?? null,
      })
      onRegistrada(creada)
    } catch (e) {
      setError(e.message)
    } finally {
      setRegistrando(false)
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4">
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-1 text-lg font-bold text-slate-800">1. Carga el Documento Base de Contratación (DBC)</h2>
          <p className="mb-4 text-sm text-slate-500">
            El sistema aplica un OCR <b>simulado</b> y extrae los datos principales del documento.
          </p>

          <ZonaCargaDBC onArchivo={(archivo) => ejecutar(() => analizarDBC(archivo))} deshabilitado={analizando} />

          <button
            onClick={usarEjemplo}
            disabled={analizando}
            className="mt-3 text-sm font-medium text-indigo-600 hover:underline disabled:opacity-50"
          >
            O prueba con un DBC de ejemplo (sin subir archivo)
          </button>

          {analizando && (
            <div className="mt-4">
              <div className="mb-2 h-2 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full bg-indigo-600 transition-all duration-500"
                  style={{ width: `${((paso + 1) / PASOS.length) * 100}%` }}
                />
              </div>
              <p className="text-sm text-indigo-700">{PASOS[paso]}</p>
            </div>
          )}

          {error && !form && <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        </div>

        {resultado && (
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-700">Texto reconocido (simulado)</h3>
              <span className="rounded bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">
                Confianza global: {Math.round(resultado.confianza_global * 100)} %
              </span>
            </div>
            <p className="mb-3 text-xs text-slate-500">
              {resultado.archivo} · {resultado.paginas} páginas · procesado en {resultado.tiempo_ms} ms
            </p>
            <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg bg-slate-900 p-4 font-mono text-xs leading-relaxed text-emerald-200">
              {resultado.texto_reconocido.join('\n')}
            </pre>
          </div>
        )}
      </div>

      <div>
        {form ? (
          <FormularioLicitacion
            valores={form}
            confianzas={confianzas}
            onCambiar={(campo, valor) => setForm((previo) => ({ ...previo, [campo]: valor }))}
            onRegistrar={registrar}
            onDescartar={descartar}
            registrando={registrando}
            error={error}
          />
        ) : (
          <div className="flex h-full min-h-[200px] items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 p-8 text-center text-sm text-slate-400">
            Aquí aparecerán los datos extraídos del DBC para que los revises y confirmes.
          </div>
        )}
      </div>
    </div>
  )
}