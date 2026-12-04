import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ExternalLink, Search, Building2 } from 'lucide-react'
import { EXTERNAL_PROCEDURES } from '../../config/navigation'

const INTERNAL_PROCEDURES = [
    {
        id: 'consulta-dni-ruc',
        entity: 'RENIEC / SUNAT',
        tag: 'Servicio en línea',
        title: 'Consulta de DNI y RUC',
        description:
            'Verifica nombres completos o razón social al instante mediante validación oficial antes de iniciar tus trámites.',
        to: '/servicios/consulta-dni-ruc',
    },
    {
        id: 'mapa-territorial',
        entity: 'PCM / GeoPerú',
        tag: 'Visor georreferenciado',
        title: 'Visor Territorial de Huachipa',
        description:
            'Consulta cartografía oficial, zonas de influencia, infraestructura pública y servicios georreferenciados del centro poblado.',
        to: '/servicios/mapa-territorial',
    },
]
export default function OtherProceduresPage() {
    const [search, setSearch] = useState('')
    const allProcedures = [...INTERNAL_PROCEDURES, ...EXTERNAL_PROCEDURES]
    const filtered = allProcedures.filter(
        (item) =>
            item.entity.toLowerCase().includes(search.toLowerCase()) ||
            item.title.toLowerCase().includes(search.toLowerCase()) ||
            item.description.toLowerCase().includes(search.toLowerCase()),
    )
    return (
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-16 py-10 lg:py-14 text-left">
            <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-emerald-700 mb-6 transition-colors"
            >
                <ArrowLeft className="w-4 h-4" />
                Volver al inicio
            </Link>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 mb-1">
                        <Building2 className="w-3.5 h-3.5" />
                        Ventanilla de orientación ciudadana
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                        Otros Trámites y Entidades del Estado
                    </h1>
                    <p className="text-sm sm:text-base text-slate-500 mt-1 max-w-2xl">
                        Accede directamente a los portales oficiales de RENIEC, SUNARP, SUNAT y otras instituciones públicas.
                    </p>
                </div>
                {/* Buscador rápido */}
                <div className="relative w-full md:w-80">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                        type="text"
                        placeholder="Buscar entidad o trámite..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                    />
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filtered.map((item) => {
                    const cardClasses =
                        'group bg-white rounded-2xl p-6 border border-slate-200/90 hover:border-emerald-600/60 hover:shadow-md transition-all flex flex-col justify-between'
                    const cardContent = (
                        <>
                            <div>
                                <div className="flex items-center justify-between gap-2 mb-4">
                                    <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-bold tracking-wide">
                                        {item.entity}
                                    </span>
                                    <span className="text-[11px] font-medium text-slate-400">{item.tag}</span>
                                </div>
                                <h2 className="text-lg font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                                    {item.title}
                                </h2>
                                <p className="text-sm text-slate-500 mt-2 leading-relaxed">{item.description}</p>
                            </div>

                            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-emerald-700 group-hover:text-emerald-800">
                                <span>{item.to ? 'Ingresar a consulta' : 'Ir al portal oficial'}</span>
                                {item.to ? (
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                                ) : (
                                    <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                )}
                            </div>
                        </>
                    )
                    return item.to ? (
                        <Link key={item.id} to={item.to} className={cardClasses}>
                            {cardContent}
                        </Link>
                    ) : (
                        <a
                            key={item.id}
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cardClasses} >
                            {cardContent}
                        </a>
                    )
                })}
            </div>
        </div>
    )
}