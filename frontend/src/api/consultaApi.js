const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

export async function consultarDocumento(tipo, numero) {
    const ruta = tipo === 'DNI' ? `/api/consulta/dni/${numero}` : `/api/consulta/ruc/${numero}`
    const response = await fetch(`${API_BASE_URL}${ruta}`)
    const payload = await response.json()
    if (!response.ok || !payload.ok) {
        throw new Error(payload.message || 'No se pudo obtener información del documento.')
    }
    return payload.data
}