import { useEffect, useRef, useState } from 'react'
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
  ChevronRight,
  ChevronLeft,
} from 'lucide-react'
import { EMERGENCY_CONTACTS, QUICK_ACCESS_ITEMS } from '../../config/navigation'

const HERO_SLIDES = [
  {
    id: 'servicios-vecinales',
    badge: 'Portal Digital · Santa María de Huachipa',
    title: 'Servicios municipales, emergencias y noticias al alcance del vecino.',
    description:
      'Gestiona tus trámites, consulta tributos, reporta incidencias en tu zona y accede a los teléfonos de emergencia desde una plataforma rápida y clara.',
    primaryLabel: 'Explorar servicios',
    primaryTo: '/servicios',
    imageUrl: `${import.meta.env.BASE_URL}fondo-muni-huachipa1.jpg`,
    imageAlt: 'Vista principal de Santa María de Huachipa',
  },
  {
    id: 'consultas-pagos',
    badge: 'Tributos en Línea · Acceso Vecinal',
    title: 'Consulta y paga tus arbitrios e impuesto predial sin filas.',
    description:
      'Ingresa con tu cuenta verificada para revisar tu estado de cuenta tributario y realizar pagos de forma rápida y segura.',
    primaryLabel: 'Ir a Consultas y Pagos',
    primaryTo: '/servicios/consultas-pagos',
    imageUrl: `${import.meta.env.BASE_URL}fondo-muni-huachipa1.jpg`,
    imageAlt: 'Servicios tributarios en Santa María de Huachipa',
  },
  {
    id: 'reporta-incidencias',
    badge: 'Atención Vecinal · Seguimiento con Ticket',
    title: 'Reporta incidencias de tu sector y recibe tu código de seguimiento.',
    description:
      'Comunica alertas de alumbrado público, limpieza, pistas o seguridad ciudadana y revisa el historial de reportes.',
    primaryLabel: 'Reportar incidencia',
    primaryTo: '/atencion-vecinal/reporta',
    imageUrl: `${import.meta.env.BASE_URL}fondo-muni-huachipa1.jpg`,
    imageAlt: 'Atención vecinal en Santa María de Huachipa',
  },
]

const MUNI_QUERY = 'Municipalidad de Santa Maria de Huachipa, Lima'

const CARD_ICONS = {
  '/servicios/consultas-pagos': CreditCard,
  '/servicios/mesa-de-partes': FileText,
  '/servicios/otros-tramites': Building2,
  '/atencion-vecinal/reporta': AlertTriangle,
  '/atencion-vecinal/reclamaciones': BookOpen,
  '/municipalidad/transparencia': Scale,
}

const SAMPLE_NEWS = [
  {
    slug: 'campana-salud-y-bienestar-vecinal',
    category: 'Salud y Campañas',
    date: 'Nov 2026',
    title: 'Campaña integral de atención médica y orientación vecinal en Huachipa',
    summary:
      'Servicios gratuitos de prevención, triaje y orientación para familias de la jurisdicción.',
  },
  {
    slug: 'mantenimiento-vial-y-limpieza-publica',
    category: 'Obras y Servicios',
    date: 'Nov 2026',
    title: 'Refuerzo de limpieza pública y mantenimiento de vías principales',
    summary: 'Cronograma de recojo y cuadrillas de intervención en puntos críticos.',
  },
  {
    slug: 'atencion-tramites-y-mesa-de-partes',
    category: 'Gestión Municipal',
    date: 'Nov 2026',
    title: 'Canales de atención y orientación para trámites municipales',
    summary: 'Conoce los requisitos y horarios para iniciar tus gestiones de forma ágil.',
  },
]

export default function HomePage() {
  const [userCoords, setUserCoords] = useState(null)
  const [locationNote, setLocationNote] = useState('Mostrando la sede municipal. Permite la ubicación para ver tu posición en el mapa.',)

  const [slideIndex, setSlideIndex] = useState(0)
  const currentSlide = HERO_SLIDES[slideIndex]

  const dragStartXRef = useRef(null)
  const didDragRef = useRef(false)
  const handlePointerDown = (e) => {
    if (e.target.closest('button, a')) return
    dragStartXRef.current = e.clientX
    didDragRef.current = false
  }
  const handlePointerMove = (e) => {
    if (dragStartXRef.current === null) return
    if (Math.abs(e.clientX - dragStartXRef.current) > 12) {
      didDragRef.current = true
    }
  }
  const handlePointerUp = (e) => {
    if (dragStartXRef.current === null) return
    const deltaX = e.clientX - dragStartXRef.current
    dragStartXRef.current = null
    if (Math.abs(deltaX) > 50) {
      if (deltaX < 0) {
        handleNextSlide()
      } else {
        handlePrevSlide()
      }
    }
  }

  const handlePrevSlide = () => {
    setSlideIndex((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1))
  }

  const handleNextSlide = () => {
    setSlideIndex((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1))
  }

  useEffect(() => {
    if (!('geolocation' in navigator)) {
      setLocationNote('Tu navegador no admite geolocalización en tiempo real.')
      return
    }
    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(4))
        const lng = Number(pos.coords.longitude.toFixed(4))
        setUserCoords((prev) => {
          if (prev && prev.lat === lat && prev.lng === lng) return prev
          return { lat, lng }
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
        enableHighAccuracy: false,
        maximumAge: 10000,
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
      {/* Hero con carrusel a ancho completo y fondo de imagen */}
      <section className="relative w-full overflow-hidden bg-slate-900 text-white border-b border-slate-200/80 min-h-[490px] sm:min-h-[480px] lg:h-[520px] flex items-center">
        {/* Imagen de fondo ocupando todo el carrusel */}
        <img
          src={currentSlide.imageUrl}
          alt={currentSlide.imageAlt}
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
        />

        {/* Capa oscura para garantizar contraste en textos y botones */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/60 to-slate-950/35 pointer-events-none"
        />

        {/* Flecha izquierda (<) en el centro lateral */}
        <button
          type="button"
          onClick={handlePrevSlide}
          aria-label="Diapositiva anterior"
          className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full bg-white/90 hover:bg-white text-slate-900 shadow-sm transition-colors absolute left-2 sm:left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
        </button>

        {/* Flecha derecha (>) en el centro lateral */}
        <button
          type="button"
          onClick={handleNextSlide}
          aria-label="Siguiente diapositiva"
          className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full bg-white/90 hover:bg-white text-slate-900 shadow-sm transition-colors absolute right-2 sm:right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
        </button>

        {/* Contenido centrado y alineado sin chocar con las flechas */}
        <div className="relative z-10 w-full max-w-[1600px] mx-auto px-12 sm:px-16 lg:px-24 py-10 sm:py-14 lg:py-16">
          <div className="max-w-3xl mx-auto lg:mx-0 space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-300/40 text-emerald-200 text-xs sm:text-sm font-medium backdrop-blur-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              {currentSlide.badge}
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              {currentSlide.title}
            </h1>

            <p className="text-xs sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-2xl">
              {currentSlide.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to={currentSlide.primaryTo}
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm lg:text-base px-4 sm:px-5 lg:px-6 py-2.5 sm:py-3 lg:py-3.5 rounded-xl transition-colors shadow-xs"
              >
                {currentSlide.primaryLabel}
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById('numeros-emergencia')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }}
                className="inline-flex items-center gap-2 bg-white/95 hover:bg-white text-slate-900 font-semibold text-xs sm:text-sm lg:text-base px-4 sm:px-5 lg:px-6 py-2.5 sm:py-3 lg:py-3.5 rounded-xl transition-colors cursor-pointer"
              >
                <PhoneCall className="w-4 h-4 text-rose-600" />
                Números de emergencia
              </button>
            </div>
          </div>
          {/* Indicadores centrados en la parte inferior */}
          <div className="mt-7 sm:mt-8 flex items-center justify-center gap-2">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setSlideIndex(idx)}
                aria-label={`Ir a diapositiva ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${idx === slideIndex
                  ? 'w-7 bg-emerald-400'
                  : 'w-2.5 bg-white/45 hover:bg-white/75'
                  }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 1. Accesos rápidos */}
      <section className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-16 pt-12 lg:pt-16 pb-8 lg:pb-12">
        <div className="mb-7 lg:mb-9">
          <h2 className="font-bold text-slate-900">Accesos rápidos</h2>
          <p className="text-sm lg:text-base text-slate-500 mt-1">
            Selecciona el trámite o servicio ciudadano que necesitas realizar hoy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {QUICK_ACCESS_ITEMS.map((item) => {
            const Icon = CARD_ICONS[item.path] || FileText
            return (
              <Link
                key={item.path}
                to={item.path}
                className="group bg-white rounded-2xl p-5 lg:p-6 border border-slate-200/90 hover:border-emerald-600/60 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 lg:w-11 lg:h-11 rounded-xl bg-slate-100 text-slate-800 group-hover:bg-emerald-50 group-hover:text-emerald-700 flex items-center justify-center transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>

                  <h3 className="text-base lg:text-lg font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* 2. Números de utilidad y emergencia */}
      <section
        id="numeros-emergencia"
        className="scroll-mt-24 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-16 py-8 lg:py-12"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6 lg:mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-rose-600 mb-1">
              <ShieldAlert className="w-3.5 h-3.5" />
              Atención inmediata 24/7
            </div>
            <h2 className="font-bold text-slate-900">Números de utilidad y emergencia</h2>
          </div>

          <Link
            to="/emergencias"
            className="text-sm lg:text-base font-semibold text-slate-700 hover:text-emerald-700 inline-flex items-center gap-1 transition-colors"
          >
            Ver directorio completo
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {EMERGENCY_CONTACTS.map((item) => (
            <a
              key={item.id}
              href={item.telHref}
              aria-label={`Llamar a ${item.label}: ${item.phone}`}
              className="group rounded-2xl bg-emerald-700 hover:bg-emerald-800 border border-emerald-600 px-5 py-6 text-center shadow-xs hover:shadow-md transition-all flex flex-col items-center justify-center"
            >
              <span className="text-sm sm:text-base font-medium text-emerald-50">
                {item.label}:
              </span>
              <span className="mt-1.5 inline-flex items-center gap-2 text-lg sm:text-xl lg:text-2xl font-bold text-white tracking-wide">
                <PhoneCall className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-200 group-hover:scale-110 transition-transform shrink-0" />
                {item.phone}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* 3. Noticias recientes */}
      <section className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-16 py-8 lg:py-12">
        <div className="flex items-end justify-between gap-4 mb-7 lg:mb-9">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 mb-1">
              <Newspaper className="w-3.5 h-3.5" />
              Actualidad municipal
            </div>
            <h2 className="font-bold text-slate-900">Noticias y avisos</h2>
          </div>

          <Link
            to="/noticias"
            className="text-sm lg:text-base font-semibold text-slate-700 hover:text-emerald-700 inline-flex items-center gap-1 transition-colors shrink-0"
          >
            Ver todas
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {SAMPLE_NEWS.map((post) => (
            <article
              key={post.slug}
              className="bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col justify-between hover:border-slate-300 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                  <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 font-medium">
                    {post.category}
                  </span>
                  <span>{post.date}</span>
                </div>
                <h3 className="font-bold text-base lg:text-lg text-slate-900 leading-snug mb-2">
                  {post.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{post.summary}</p>
              </div>

              <Link
                to={`/noticias/${post.slug}`}
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
              >
                Leer nota completa
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </article>
          ))}
        </div>
      </section>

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
          {/* Mapa principal del lado izquierdo */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/90 overflow-hidden min-h-80 sm:min-h-95">
            <iframe
              key="huachipa-main-map"
              title="Ubicación en tiempo real y Municipalidad de Santa María de Huachipa"
              src={mapEmbedSrc}
              className="w-full h-full min-h-80 sm:min-h-95 border-0"
              loading="eager"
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