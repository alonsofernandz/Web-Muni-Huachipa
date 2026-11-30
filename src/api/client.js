const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api'
const TOKEN_KEY = 'smh_auth_token'

export function getAuthToken() {
    return localStorage.getItem(TOKEN_KEY)
}

export function setAuthToken(token) {
    if (token) {
        localStorage.setItem(TOKEN_KEY, token)
    } else {
        localStorage.removeItem(TOKEN_KEY)
    }
}

export async function apiRequest(endpoint, { method = 'GET', body, auth = false } = {}) {
    const headers = {
        'Content-Type': 'application/json',
    }
    if (auth) {
        const token = getAuthToken()
        if (token) {
            headers.Authorization = `Bearer ${token}`
        }
    }
    const response = await fetch(`${API_URL}${endpoint}`, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
    })
    const data = await response.json().catch(() => ({}))
    if (!response.ok) {
        throw new Error(data.message || `Error ${response.status} al comunicarse con el servidor.`)
    }
    return data
}