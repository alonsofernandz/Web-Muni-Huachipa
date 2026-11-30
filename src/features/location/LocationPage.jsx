import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Clock, ExternalLink, MapPin, Navigation } from 'lucide-react'

const LOCATIONS = [
    {
        id: 'palacio-municipal',
        name: 'Palacio Municipal',
        subtitle: 'Atención vecinal y trámites',
        address: 'Av. Principal s/n, Santa María de Huachipa, Lurigancho-Chosica, Lima',
        schedule: 'Lunes a viernes · 8:00 a. m. – 5:00 p. m.',
        embedUrl:
            'https://maps.google.com/maps?q=Municipalidad%20de%20Santa%20Maria%20de%20Huachipa%2C%20Lima&t=&z=15&ie=UTF8&iwloc=&output=embed',
        directionsUrl:
            'https://www.google.com/maps/dir/?api=1&destination=Municipalidad+de+Santa+Maria+de+Huachipa+Lima',
        externalUrl:
            'https://www.google.com/maps/search/?api=1&query=Municipalidad+de+Santa+Maria+de+Huachipa+Lima',
    },
    {
        id: 'serenazgo-huachipa',
        name: 'Base de Serenazgo',
        subtitle: 'Seguridad ciudadana y auxilio rápido',
        address: 'Santa María de Huachipa, Lima, Perú',
        schedule: 'Atención las 24 horas · Todos los días',
        embedUrl:
            'https://maps.google.com/maps?q=Serenazgo%20Santa%20Maria%20de%20Huachipa%2C%20Lima&t=&z=15&ie=UTF8&iwloc=&output=embed',
        directionsUrl:
            'https://www.google.com/maps/dir/?api=1&destination=Serenazgo+Santa+Maria+de+Huachipa+Lima',
        externalUrl:
            'https://www.google.com/maps/search/?api=1&query=Serenazgo+Santa+Maria+de+Huachipa+Lima',
    },
]

export default function LocationPage() {
    const [selectedId, setSelectedId] = useState(LOCATIONS[0].id)
    const current = LOCATIONS.find((item) => item.id === selectedId) || LOCATIONS[0]

    return (
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-16 py-10 lg:py-14 text-left space-y-8">
            <div>
                <Link
                    to="/"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-emerald-700 mb-6 transition-colors" >
                    <ArrowLeft className="w-4 h-4" />
                    Volver al inicio
                </Link>

                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    Sección de ubicación
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    Ubicación y Mapa en Google Maps
                </h1>
                <p className="text-sm sm:text-base text-slate-500 mt-1 max-w-2xl">
                    Consulta dónde ubicarnos en Santa María de Huachipa y abre la ruta directamente en Google Maps.
                </p>
            </div>

            {/* Selector de puntos */}
            <div className="flex flex-wrap gap-3">
                {LOCATIONS.map((loc) => {
                    const active = loc.id === current.id
                    return (
                        <button
                            key={loc.id}
                            type="button"
                            onClick={() => setSelectedId(loc.id)}
                            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${active
                                    ? 'bg-emerald-700 text-white border-emerald-700'
                                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                                }`}
                        >
                            {loc.name}
                        </button>
                    )
                })}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Mapa interactivo */}
                <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-2xs">
                    <div className="w-full h-[380px] sm:h-[460px] lg:h-[520px]">
                        <iframe
                            key={current.id}
                            title={`Mapa de ${current.name}`}
                            src={current.embedUrl}
                            className="w-full h-full border-0"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            allowFullScreen
                        />
                    </div>
                </div>
                {/* Detalles y acciones */}
                <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/90 p-6 space-y-5">
                    <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                            {current.subtitle}
                        </span>
                        <h2 className="text-xl font-bold text-slate-900 mt-0.5">{current.name}</h2>
                    </div>
                    <div className="space-y-3 text-sm text-slate-600 border-t border-slate-100 pt-4">
                        <div className="flex items-start gap-2.5">
                            <MapPin className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                            <span>{current.address}</span>
                        </div>
                        <div className="flex items-start gap-2.5">
                            <Clock className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                            <span>{current.schedule}</span>
                        </div>
                    </div>
                    <div className="space-y-2.5 pt-2">
                        <a
                            href={current.directionsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors">
                            <Navigation className="w-4 h-4" />
                            Cómo llegar en Google Maps
                        </a>
                        <a
                            href={current.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-sm font-semibold transition-colors" >
                            <ExternalLink className="w-4 h-4" />
                            Abrir ubicación en Google Maps
                        </a>
                    </div>
                </aside>
            </div>
        </div>
    )
}