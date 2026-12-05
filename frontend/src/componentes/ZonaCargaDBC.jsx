import { useRef, useState } from 'react'

export default function ZonaCargaDBC({ onArchivo, deshabilitado }) {
  const [arrastrando, setArrastrando] = useState(false)
  const [aviso, setAviso] = useState('')
  const inputRef = useRef(null)

  const recibir = (archivo) => {
    if (!archivo) return
    if (!archivo.name.toLowerCase().endsWith('.pdf')) {
      setAviso('Solo se admiten archivos PDF.')
      return
    }
    setAviso('')
    onArchivo(archivo)
  }

  return (
    <div>
      <div
        onClick={() => !deshabilitado && inputRef.current.click()}
        onDragOver={(e) => {
          e.preventDefault()
          setArrastrando(true)
        }}
        onDragLeave={() => setArrastrando(false)}
        onDrop={(e) => {
          e.preventDefault()
          setArrastrando(false)
          if (!deshabilitado) recibir(e.dataTransfer.files[0])
        }}
        className={`rounded-xl border-2 border-dashed p-8 text-center transition ${
          deshabilitado ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
        } ${arrastrando ? 'border-indigo-500 bg-indigo-50' : 'border-slate-300 hover:bg-slate-50'}`}
      >
        <p className="text-sm font-medium text-slate-700">Arrastra el DBC en PDF aquí o haz clic para seleccionarlo</p>
        <p className="mt-1 text-xs text-slate-400">Solo archivos .pdf · máximo 10 MB</p>
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf"
          className="hidden"
          onChange={(e) => {
            recibir(e.target.files[0])
            e.target.value = '' // permite volver a elegir el mismo archivo
          }}
        />
      </div>
      {aviso && <p className="mt-2 text-sm text-red-600">{aviso}</p>}
    </div>
  )
}