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
} from 'lucide-react'
import { EMERGENCY_CONTACTS, QUICK_ACCESS_ITEMS } from '../../config/navigation'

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
  return (
    <div className="w-full text-left">
      {/* Hero a ancho completo */}
      <section className="w-full bg-white border-b border-slate-200/80">
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-16 py-12 sm:py-16 lg:py-24 xl:py-28">
          <div className="max-w-4xl space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/70 text-emerald-800 text-xs sm:text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              Portal Digital · Santa María de Huachipa
            </div>

            <h1 className="font-extrabold text-slate-900">
              Servicios municipales, emergencias y noticias al alcance del vecino.
            </h1>

            <p className="text-sm sm:text-base lg:text-xl text-slate-600 leading-relaxed max-w-3xl">
              Gestiona tus trámites, consulta tributos, reporta incidencias en tu zona y accede a
              los teléfonos de emergencia desde una plataforma rápida y clara.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/servicios"
                className="inline-flex items-center gap-2 bg-emerald-700 text-white font-semibold text-sm lg:text-base px-5 lg:px-6 py-3 lg:py-3.5 rounded-xl hover:bg-emerald-800 transition-colors shadow-xs"
              >
                Explorar servicios
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById('numeros-emergencia')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }}
                className="inline-flex items-center gap-2 bg-slate-100 text-slate-900 font-semibold text-sm lg:text-base px-5 lg:px-6 py-3 lg:py-3.5 rounded-xl hover:bg-slate-200/80 transition-colors cursor-pointer"
              >
                <PhoneCall className="w-4 h-4 text-rose-600" />
                Números de emergencia
              </button>
            </div>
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-3 gap-4 lg:gap-5">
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

      {/* 2. Números de utilidad y emergencia (debajo de Accesos rápidos) */}
      <section id="numeros-emergencia" className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-16 py-8 lg:py-12">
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
      <section className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-16 pt-8 lg:pt-12 pb-16 lg:pb-24">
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
    </div>
  )
}