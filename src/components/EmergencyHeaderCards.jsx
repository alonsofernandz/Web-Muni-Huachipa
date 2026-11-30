import { PhoneCall } from 'lucide-react'
import { EMERGENCY_CONTACTS } from '../config/navigation'

export default function EmergencyHeaderCards() {
  return (
    <div className="w-full bg-slate-950 border-b border-slate-800">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-16 py-2.5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
          {EMERGENCY_CONTACTS.map((item) => (
            <a
              key={item.id}
              href={item.telHref}
              aria-label={`Llamar a ${item.label}: ${item.phone}`}
              className="group rounded-lg bg-slate-900/90 hover:bg-emerald-700 border border-slate-800 hover:border-emerald-600 px-3 py-2 text-center transition-colors flex flex-col items-center justify-center leading-tight">
              <span className="text-[11px] sm:text-xs font-medium text-slate-300 group-hover:text-emerald-50 truncate max-w-full">
                {item.label}
              </span>
              <span className="mt-0.5 inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-white tracking-wide">
                <PhoneCall className="w-3 h-3 text-emerald-400 group-hover:text-white shrink-0" />
                {item.phone}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}