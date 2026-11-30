import { Link } from 'react-router-dom'
import { ArrowLeft, Wrench, Clock, PhoneCall } from 'lucide-react'

export default function WorkInProgressSection({
    title = 'Estamos trabajando en esta sección',
    description = 'Muy pronto encontrarás aquí toda la información y los servicios digitales completos de la Municipalidad de Santa María de Huachipa.',
    showEmergencyButton = true,
}) {
    return (
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-16 py-12 lg:py-20">
            <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-200/90 p-8 sm:p-12 text-center shadow-2xs space-y-6">
                {/* Logo municipal + ícono amigable */}
                <div className="relative inline-flex items-center justify-center">
                    <div className="w-20 h-20 rounded-2xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-center p-3">
                        <img
                            src={`${import.meta.env.BASE_URL}logo-muni-huachipa.png`}
                            alt="Municipalidad de Santa María de Huachipa"
                            className="w-full h-full object-contain"
                        />
                    </div>
                    <span className="absolute -bottom-2 -right-2 w-9 h-9 rounded-xl bg-amber-100 border-2 border-white text-amber-700 flex items-center justify-center shadow-xs">
                        <Wrench className="w-4 h-4" />
                    </span>
                </div>
                {/* Etiqueta de estado */}
                <div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/80 text-amber-800 text-xs font-semibold">
                        <Clock className="w-3.5 h-3.5" />
                        En desarrollo · Próximamente
                    </span>
                </div>
                {/* Mensaje principal */}
                <div className="space-y-2.5">
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{title}</h1>
                    <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-lg mx-auto">
                        {description}
                    </p>
                </div>
                {/* Acciones */}
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Volver al inicio
                    </Link>
                    {showEmergencyButton && (
                        <Link
                            to="/#numeros-emergencia"
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-sm font-semibold transition-colors"
                        >
                            <PhoneCall className="w-4 h-4 text-rose-600" />
                            Ver números de emergencia
                        </Link>
                    )}
                </div>
            </div>
        </div>
    )
}