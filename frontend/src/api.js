// En desarrollo (npm run dev) la API corre en otro puerto; ya publicada, está en el mismo sitio.
const API_URL = import.meta.env.DEV ? 'http://127.0.0.1:8000/api' : '/api'

async function pedir(ruta, opciones) {
  const respuesta = await fetch(`${API_URL}${ruta}`, opciones)

  if (!respuesta.ok) {
    let mensaje = `Error ${respuesta.status} al consultar ${ruta}`
    try {
      const cuerpo = await respuesta.json()
      if (typeof cuerpo.detail === 'string') {
        mensaje = cuerpo.detail
      } else if (Array.isArray(cuerpo.detail)) {
        mensaje = 'Revisa los datos: hay campos incompletos o con formato inválido.'
      }
    } catch {
      // si la respuesta no es JSON, se deja el mensaje genérico
    }
    throw new Error(mensaje)
  }
  return respuesta.json()
}

export const obtenerEtapas = () => pedir('/etapas')
export const obtenerLicitaciones = () => pedir('/licitaciones')

export const obtenerDBCEjemplo = (indice) => pedir(`/dbc/ejemplo?indice=${indice}`)

export function analizarDBC(archivo) {
  const formData = new FormData()
  formData.append('archivo', archivo)
  // No se define Content-Type: el navegador lo calcula solo para archivos
  return pedir('/dbc/analizar', { method: 'POST', body: formData })
}

export const registrarLicitacion = (datos) =>
  pedir('/licitaciones', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos),
  })


export const obtenerAlertas = (hoy) => pedir(`/alertas?hoy=${hoy}`)

export const obtenerGarantias = (monto, tipo) => pedir(`/reglas/garantias?monto=${monto}&tipo=${tipo}`)

export const obtenerDetalle = (id, hoy) => pedir(`/licitaciones/${id}/detalle?hoy=${hoy}`)

const enviarJSON = (datos) => ({
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(datos),
})

export const cambiarEtapa = (id, datos, hoy) => pedir(`/licitaciones/${id}/etapa?hoy=${hoy}`, enviarJSON(datos))

export const cambiarEtiqueta = (id, datos, hoy) =>
  pedir(`/licitaciones/${id}/etiquetas?hoy=${hoy}`, enviarJSON(datos))