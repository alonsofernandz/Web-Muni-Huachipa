import { env } from '../config/env.js'

const cache = new Map()
async function fetchFromProvider(endpoint) {
    if (!env.identityApiToken) {
        throw new Error('Falta configurar IDENTITY_API_TOKEN en el archivo .env del backend.')
    }
    const response = await fetch(`${env.identityApiBaseUrl}${endpoint}`, {
        headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${env.identityApiToken}`,
        },
    })
    if (response.status === 404 || response.status === 422) {
        return null
    }
    if (!response.ok) {
        throw new Error(`Error del proveedor externo (${response.status})`)
    }
    return response.json()
}

export async function buscarDniService(dni) {
    const cacheKey = `DNI:${dni}`
    if (cache.has(cacheKey)) {
        return cache.get(cacheKey)
    }
    const data = await fetchFromProvider(`/reniec/dni?numero=${dni}`)
    if (!data) return null
    const nombres = data.nombres || data.first_name || ''
    const apellidoPaterno = data.apellidoPaterno || data.first_last_name || ''
    const apellidoMaterno = data.apellidoMaterno || data.second_last_name || ''
    const resultado = {
        tipo: 'DNI',
        numero: dni,
        nombres,
        apellidoPaterno,
        apellidoMaterno,
        nombreCompleto:
            data.nombreCompleto || `${nombres} ${apellidoPaterno} ${apellidoMaterno}`.trim(),
    }
    cache.set(cacheKey, resultado)
    return resultado
}

export async function buscarRucService(ruc) {
    const cacheKey = `RUC:${ruc}`
    if (cache.has(cacheKey)) {
        return cache.get(cacheKey)
    }
    const data = await fetchFromProvider(`/sunat/ruc?numero=${ruc}`)
    if (!data) return null
    const resultado = {
        tipo: 'RUC',
        numero: ruc,
        razonSocial: data.razon_social || data.razonSocial || data.nombre || '',
        estado: data.estado || '',
        condicion: data.condicion || '',
        direccion: data.direccion || '',
    }
    cache.set(cacheKey, resultado)
    return resultado
}