import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { NAV_ITEMS } from '../config/navigation'

export default function MainLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen w-full flex flex-col bg-slate-50 text-slate-900">
      {/* Header principal */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-16 h-16 lg:h-20 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <img
              src="./logo-muni-huachipa.png"
              alt="Municipalidad de Santa María de Huachipa"
              className="w-10 h-10 lg:w-15 lg:h-15 rounded-xl object-contain shrink-0"
            />
            <div className="leading-tight text-left">
              <p className="font-bold text-slate-900 text-sm sm:text-base lg:text-lg tracking-tight">
                Santa María de Huachipa
              </p>
              <p className="text-[11px] lg:text-xs text-slate-500">
                Municipalidad · Portal Vecinal
              </p>
            </div>
          </Link>

          {/* Menú desktop */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `px-3 lg:px-4 py-2 rounded-lg text-sm lg:text-[15px] font-medium whitespace-nowrap transition-colors ${isActive
                    ? 'bg-emerald-50 text-emerald-700 font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Botón menú móvil */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2.5 rounded-lg text-slate-700 hover:bg-slate-100"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Menú móvil desplegable */}
        {mobileMenuOpen && (
          <nav className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2.5 rounded-lg text-sm font-medium ${isActive
                    ? 'bg-emerald-50 text-emerald-700 font-semibold'
                    : 'text-slate-700 hover:bg-slate-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1 w-full">
        <Outlet />
      </main>

      <footer className="w-full bg-white border-t border-slate-200 text-slate-600">
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-16 py-10 lg:py-14 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-left">
          <div>
            <p className="font-bold text-slate-900 text-base mb-1.5">
              Municipalidad de Santa María de Huachipa
            </p>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed max-w-md">
              Portal oficial de servicios municipales, emergencias, noticias y transparencia ciudadana.
            </p>
          </div>
          <div>
            <p className="font-semibold text-slate-900 mb-2.5 text-xs uppercase tracking-wider">
              Accesos directos
            </p>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link to="/emergencias" className="hover:text-emerald-700 transition-colors">
                  Números de Emergencia
                </Link>
              </li>
              <li>
                <Link to="/noticias" className="hover:text-emerald-700 transition-colors">
                  Noticias y Obras
                </Link>
              </li>
              <li>
                <Link
                  to="/atencion-vecinal/reclamaciones"
                  className="hover:text-emerald-700 transition-colors"
                >
                  Libro de Reclamaciones
                </Link>
              </li>
              <li>
                <Link
                  to="/municipalidad/transparencia"
                  className="hover:text-emerald-700 transition-colors"
                >
                  Portal de Transparencia
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-semibold text-slate-900 mb-2.5 text-xs uppercase tracking-wider">
              Atención presencial
            </p>
            <p className="text-xs sm:text-sm text-slate-500">
              Lunes a viernes · 8:00 a. m. – 5:00 p. m.
            </p>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Santa María de Huachipa, Lima, Perú
            </p>
          </div>
        </div>
        <div className="border-t border-slate-100 text-center py-4 text-xs text-slate-400">
          © {new Date().getFullYear()} Municipalidad de Santa María de Huachipa
        </div>
      </footer>
    </div>
  )
}