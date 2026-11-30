import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  CreditCard,
  FileText,
  PhoneCall,
  AlertTriangle,
  BookOpen,
  Scale,
  Newspaper,
  ArrowRight,
  ShieldAlert,
  Building2,
  MapPin,
  Navigation,
  Clock,
} from 'lucide-react'
import { EMERGENCY_CONTACTS, QUICK_ACCESS_ITEMS } from '../../config/navigation'

const MUNI_QUERY = 'Municipalidad de Santa Maria de Huachipa, Lima'

// ... (mantén CARD_ICONS y SAMPLE_NEWS tal como los tienes)

export default function HomePage() {
  const [userCoords, setUserCoords] = useState(null)
  const [locationNote, setLocationNote] = useState(
    'Mostrando la sede municipal. Permite la ubicación para ver tu posición en el mapa.',
  )

  useEffect(() => {
    if (!('geolocation' in navigator)) {
      setLocationNote('Tu navegador no admite geolocalización en tiempo real.')
      return
    }

    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        setUserCoords({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        })
        setLocationNote('Ubicación en tiempo real activa en el mapa principal.')
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          setLocationNote('Ubicación no permitida: se muestra la Municipalidad de Huachipa.')
        } else {
          setLocationNote('No se pudo actualizar tu posición; se mantiene la sede municipal.')
        }
      },
      {
        enableHighAccuracy: true,
        maximumAge: 4000,
        timeout: 15000,
      },
    )

    return () => navigator.geolocation.clearWatch(watchId)
  }, [])

  const originParam = userCoords ? `${userCoords.lat},${userCoords.lng}` : ''

  const mapEmbedSrc = userCoords
    ? `https://maps.google.com/maps?saddr=${userCoords.lat},${userCoords.lng}&daddr=${encodeURIComponent(
      MUNI_QUERY,
    )}&t=&z=14&ie=UTF8&iwloc=&output=embed`
    : `https://maps.google.com/maps?q=${encodeURIComponent(
      MUNI_QUERY,
    )}&t=&z=15&ie=UTF8&iwloc=&output=embed`

  const directionsHref = userCoords
    ? `https://www.google.com/maps/dir/?api=1&origin=${userCoords.lat},${userCoords.lng}&destination=${encodeURIComponent(
      MUNI_QUERY,
    )}`
    : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MUNI_QUERY)}`

  return (
    <div className="w-full text-left">
      {/* ... (mantén Hero, 1. Accesos rápidos, 2. Números de utilidad y emergencia y 3. Noticias y avisos) ... */}

      {/* 4. Ubicación y Google Maps (debajo de Noticias y avisos) */}
      <section
        id="ubicacion-mapa"
        className="scroll-mt-24 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-16 pt-8 lg:pt-12 pb-16 lg:pb-24"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 mb-7 lg:mb-9">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 mb-1">
              <MapPin className="w-3.5 h-3.5" />
              Atención presencial
            </div>
            <h2 className="font-bold text-slate-900">Ubicación y Google Maps</h2>
          </div>

          <a
            href={directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm lg:text-base font-semibold text-slate-700 hover:text-emerald-700 inline-flex items-center gap-1 transition-colors shrink-0"
          >
            Cómo llegar
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Mapa principal del lado izquierdo (sin mapas adicionales) */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/90 overflow-hidden min-h-[320px] sm:min-h-[380px]">
            <iframe
              key={originParam || 'muni-only'}
              title="Ubicación en tiempo real y Municipalidad de Santa María de Huachipa"
              src={mapEmbedSrc}
              className="w-full h-full min-h-[320px] sm:min-h-[380px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          {/* Card lateral de datos de sede y acceso rápido */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-xs font-medium">
                  Sede Central
                </span>
                <span className="text-xs text-slate-500">Huachipa, Lima</span>
              </div>

              <div>
                <h3 className="font-bold text-base lg:text-lg text-slate-900 leading-snug">
                  Palacio Municipal de Santa María de Huachipa
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">
                  {locationNote}
                </p>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-slate-100 text-xs sm:text-sm text-slate-600">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>Av. Principal s/n, Santa María de Huachipa, Lurigancho-Chosica, Lima</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>Lunes a viernes · 8:00 a. m. – 5:00 p. m.</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 pt-2">
              <a
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors"
              >
                <Navigation className="w-4 h-4" />
                Trazar ruta en Google Maps
              </a>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Municipalidad+de+Santa+Maria+de+Huachipa+Lima"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 py-2 text-sm font-semibold text-emerald-700 hover:text-emerald-800 transition-colors"
              >
                Abrir en Google Maps
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}