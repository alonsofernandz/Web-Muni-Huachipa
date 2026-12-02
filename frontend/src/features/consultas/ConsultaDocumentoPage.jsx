import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Loader2, UserCheck, Building2, AlertCircle, RotateCcw, ArrowLeft } from 'lucide-react'
import { consultarDocumento } from '../../api/consultaApi'

export default function ConsultaDocumentoPage() {
    const [tipo, setTipo] = useState('DNI')
    const [numero, setNumero] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [resultado, setResultado] = useState(null)
    const maxLength = tipo === 'DNI' ? 8 : 11
    const handleCambiarTipo = (nuevoTipo) => {
        setTipo(nuevoTipo)
        setNumero('')
        setError('')
        setResultado(null)
    }
    const handleLimpiar = () => {
        setNumero('')
        setError('')
        setResultado(null)
    }
    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setResultado(null)
        if (numero.length !== maxLength) {
            setError(`Ingresa un ${tipo} válido de ${maxLength} dígitos.`)
            return
        }
        setLoading(true)
        try {
            const data = await consultarDocumento(tipo, numero)
            setResultado(data)
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }
    return (
        <section className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
            <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-emerald-700 mb-4 transition-colors"
            >
                <ArrowLeft className="w-4 h-4" />
                Volver al inicio
            </Link>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
                <div className="space-y-1">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Validación en línea · RENIEC / SUNAT
                    </span>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight pt-1">
                        Consulta de DNI y RUC
                    </h1>
                    <p className="text-sm text-slate-600">
                        Verifica los datos de identidad o razón social registrados antes de iniciar un trámite municipal.
                    </p>
                </div>
                <div className="inline-flex rounded-xl bg-slate-100 p-1">
                    {['DNI', 'RUC'].map((opcion) => (
                        <button
                            key={opcion}
                            type="button"
                            onClick={() => handleCambiarTipo(opcion)}
                            className={`px-5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${tipo === opcion
                                    ? 'bg-emerald-600 text-white shadow-xs'
                                    : 'text-slate-700 hover:text-slate-900'
                                }`}
                        >
                            Consulta {opcion}
                        </button>
                    ))}
                </div>
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                    <input
                        type="text"
                        inputMode="numeric"
                        maxLength={maxLength}
                        value={numero}
                        onChange={(e) => setNumero(e.target.value.replace(/\D/g, ''))}
                        placeholder={tipo === 'DNI' ? 'Ej. 71234567 (8 dígitos)' : 'Ej. 20131312955 (11 dígitos)'}
                        className="flex-1 rounded-xl border border-slate-300 px-4 py-3 text-sm sm:text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                    <div className="flex gap-2">
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors cursor-pointer"
                        >
                            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                            Consultar
                        </button>
                        {(numero || resultado || error) && (
                            <button
                                type="button"
                                onClick={handleLimpiar}
                                aria-label="Limpiar consulta"
                                className="inline-flex items-center justify-center px-3.5 py-3 rounded-xl border border-slate-300 text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
                            >
                                <RotateCcw className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                </form>
                {error && (
                    <div className="flex items-center gap-2.5 text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{error}</span>
                    </div>
                )}
                {resultado && (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-5 space-y-3">
                        <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                            {resultado.tipo === 'DNI' ? (
                                <UserCheck className="w-4 h-4" />
                            ) : (
                                <Building2 className="w-4 h-4" />
                            )}
                            <span>Datos encontrados ({resultado.tipo} {resultado.numero})</span>
                        </div>
                        {resultado.tipo === 'DNI' ? (
                            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                                <div className="bg-white rounded-lg p-3 border border-emerald-100">
                                    <dt className="text-xs font-medium text-slate-500">Nombres</dt>
                                    <dd className="font-semibold text-slate-900 mt-0.5">{resultado.nombres}</dd>
                                </div>
                                <div className="bg-white rounded-lg p-3 border border-emerald-100">
                                    <dt className="text-xs font-medium text-slate-500">Apellidos</dt>
                                    <dd className="font-semibold text-slate-900 mt-0.5">
                                        {resultado.apellidoPaterno} {resultado.apellidoMaterno}
                                    </dd>
                                </div>
                            </dl>
                        ) : (
                            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                                <div className="sm:col-span-2 bg-white rounded-lg p-3 border border-emerald-100">
                                    <dt className="text-xs font-medium text-slate-500">Razón Social</dt>
                                    <dd className="font-semibold text-slate-900 mt-0.5">{resultado.razonSocial}</dd>
                                </div>
                                <div className="bg-white rounded-lg p-3 border border-emerald-100">
                                    <dt className="text-xs font-medium text-slate-500">Estado</dt>
                                    <dd className="font-semibold text-slate-900 mt-0.5">{resultado.estado || '—'}</dd>
                                </div>
                                <div className="bg-white rounded-lg p-3 border border-emerald-100">
                                    <dt className="text-xs font-medium text-slate-500">Condición</dt>
                                    <dd className="font-semibold text-slate-900 mt-0.5">{resultado.condicion || '—'}</dd>
                                </div>
                                {resultado.direccion && (
                                    <div className="sm:col-span-2 bg-white rounded-lg p-3 border border-emerald-100">
                                        <dt className="text-xs font-medium text-slate-500">Dirección Fiscal</dt>
                                        <dd className="font-semibold text-slate-900 mt-0.5">{resultado.direccion}</dd>
                                    </div>
                                )}
                            </dl>
                        )}
                    </div>
                )}
            </div>
        </section>
    )
}