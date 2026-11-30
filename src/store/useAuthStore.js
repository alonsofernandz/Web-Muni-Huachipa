import { create } from 'zustand'
import { apiRequest, setAuthToken } from '../api/client'

const SESSION_KEY = 'smh_active_session'

function loadSessionUser() {
    try {
        const raw = localStorage.getItem(SESSION_KEY)
        return raw ? JSON.parse(raw) : null
    } catch {
        return null
    }
}

export const useAuthStore = create((set) => ({
    user: loadSessionUser(),
    loading: false,

    registerUser: async (newUser) => {
        set({ loading: true })
        try {
            await apiRequest('/auth/register', {
                method: 'POST',
                body: newUser,
            })
            set({ loading: false })
            return { ok: true }
        } catch (err) {
            set({ loading: false })
            return { ok: false, error: err.message }
        }
    },

    loginUser: async ({ identifier, password }) => {
        set({ loading: true })
        try {
            const data = await apiRequest('/auth/login', {
                method: 'POST',
                body: { identifier: identifier.trim(), password },
            })

            setAuthToken(data.token)
            localStorage.setItem(SESSION_KEY, JSON.stringify(data.user))
            set({ user: data.user, loading: false })
            return { ok: true }
        } catch (err) {
            set({ loading: false })
            return { ok: false, error: err.message }
        }
    },

    logout: () => {
        setAuthToken(null)
        localStorage.removeItem(SESSION_KEY)
        set({ user: null })
    },
}))