import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { LockKeyhole, Eye, EyeOff, ArrowLeft } from 'lucide-react'
import { useAuthStore } from '../../store/useAuthStore'

export default function LoginPage() {
    const navigate = useNavigate()
    const location = useLocation()
    const loginUser = useAuthStore((s) => s.loginUser)
    const redirectTo = location.state?.from || '/servicios/consultas-pagos'

    const [identifier, setIdentifier] = useState('')
    const [password, setPassword] = useState('')
    const [showPass, setShowPass] = useState(false)
    const [errorMsg, setErrorMsg] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        const res = loginUser({ identifier, password })
        if (!res.ok) {
            setErrorMsg(res.error)
            return
        }
        navigate(redirectTo, { replace: true })
    }
    return (
        <div className="w-full min-h-[calc(100vh-5rem)] bg-slate-100/80 py-12 px-4 flex items-center justify-center">
            <div className="w-full max-w-md">
                <Link
                    to="/"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-emerald-700 mb-4 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Volver al inicio
                </Link>

                <div className="w-full bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="bg-emerald-900 text-white px-6 py-8 text-center">
                        <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/20 mx-auto mb-3 flex items-center justify-center">
                            <LockKeyhole className="w-5 h-5 text-white" />
                        </div>
                        <h1 className="text-xl sm:text-2xl font-bold text-white">Iniciar Sesión</h1>
                        <p className="text-xs sm:text-sm text-emerald-100 mt-1">
                            Accede a Consultas y Pagos en Línea
                        </p>
                    </div>
                    <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5 text-left">
                        {errorMsg && (
                            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm">
                                {errorMsg}
                            </div>
                        )}

                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                                Correo Electrónico o Número de DNI
                            </label>
                            <input
                                type="text"
                                required
                                placeholder="correo@ejemplo.com o 12345678"
                                value={identifier}
                                onChange={(e) => {
                                    setIdentifier(e.target.value)
                                    setErrorMsg('')
                                }}
                                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-600"/>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Contraseña </label>
                            <div className="relative">
                                <input
                                    type={showPass ? 'text' : 'password'}
                                    required
                                    value={password}
                                    onChange={(e) => {
                                        setPassword(e.target.value)
                                        setErrorMsg('')
                                    }}
                                    className="w-full rounded-xl border border-slate-300 pl-3.5 pr-10 py-2.5 text-sm focus:outline-none focus:border-emerald-600" />
                                <button
                                    type="button"
                                    onClick={() => setShowPass((p) => !p)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600" >
                                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>
                        <button
                            type="submit"
                            className="w-full py-3 rounded-xl font-semibold text-sm text-white bg-emerald-700 hover:bg-emerald-800 transition-colors" >Ingresar</button>
                        <p className="text-center text-xs sm:text-sm text-slate-600">
                            ¿Aún no tienes una cuenta?{' '}
                            <Link
                                to="/registro"
                                state={{ from: redirectTo }}
                                className="font-semibold text-emerald-700 hover:underline" >
                                Regístrate aquí
                            </Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    )
}