import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Copy,
  MapPin,
  Plus,
} from 'lucide-react'
import WorkInProgressSection from '../../components/WorkInProgressSection'
const STORAGE_KEY = 'smh_incidencias_reportes'

const CATEGORIES = [
  'Alumbrado público',
  'Limpieza y recojo',
  'Pistas y veredas',
  'Seguridad / Serenazgo',
  'Áreas verdes',
]

const URGENCIES = ['Baja', 'Media', 'Alta']
const INITIAL_FORM = {
  category: CATEGORIES[0],
  urgency: 'Media',
  sector: 'Sector Central - Huachipa',
  address: '',
  reference: '',
  description: '',
  contactName: '',
  contactPhone: '',
}
function loadReports() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function generateTicketCode(existingCount) {
  const year = new Date().getFullYear()
  const seq = String(existingCount + 1).padStart(4, '0')
  return `SMH-${year}-${seq}`
}

export default function CitizenSupportPage({ section = 'reporta' }) {
  const [form, setForm] = useState(INITIAL_FORM)
  const [reports, setReports] = useState(loadReports)
  const [createdTicket, setCreatedTicket] = useState(null)
  const [copiedId, setCopiedId] = useState(null)
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reports))
    } catch {
      // Ignorar errores de cuota del navegador
    }
  }, [reports])
  if (section !== 'reporta') {
    const wipSupport = {
      reclamaciones: {
        title: 'Libro de Reclamaciones digital en preparación',
        description:
          'Pronto podrás registrar aquí tus reclamos o quejas formales con constancia automática.',
      },
      contacto: {
        title: 'Canales de contacto en actualización',
        description:
          'Estamos preparando los horarios y puntos de atención presencial y telefónica de la municipalidad.',
      },
    }
    const wip = wipSupport[section] || {
      title: 'Atención vecinal en construcción',
      description: 'Estamos trabajando para habilitar este canal de atención muy pronto.',
    }

    return (
      <WorkInProgressSection
        title={wip.title}
        description={wip.description}
        showEmergencyButton={false}
      />
    )
  }
  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrorMsg('')
  }
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.address.trim() || !form.description.trim()) {
      setErrorMsg('Ingresa la dirección o ubicación y una breve descripción de la incidencia.')
      return
    }
    const ticket = generateTicketCode(reports.length)
    const newReport = {
      id: `${Date.now()}`,
      ticket,
      category: form.category,
      urgency: form.urgency,
      sector: form.sector,
      address: form.address.trim(),
      reference: form.reference.trim(),
      description: form.description.trim(),
      contactName: form.contactName.trim() || 'Vecino anónimo',
      contactPhone: form.contactPhone.trim(),
      status: 'Registrado',
      createdAt: new Date().toLocaleString('es-PE', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    }
    setReports((prev) => [newReport, ...prev])
    setCreatedTicket(newReport)
    setForm(INITIAL_FORM)
  }
  const handleCopy = async (ticket) => {
    try {
      await navigator.clipboard.writeText(ticket)
      setCopiedId(ticket)
      setTimeout(() => setCopiedId(null), 1800)
    } catch {
      setCopiedId(null)
    }
  }

  return (
    <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-16 py-10 lg:py-14 text-left">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-emerald-700 mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Volver al inicio
      </Link>
      <div className="mb-8 lg:mb-10">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 mb-1">
          <AlertTriangle className="w-3.5 h-3.5" />
          Atención vecinal
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Reporta Incidencias</h1>
        <p className="text-sm sm:text-base text-slate-500 mt-1 max-w-2xl">
          Comunica problemas de alumbrado, limpieza pública, pistas o seguridad en tu zona y obtén un código de seguimiento.
        </p>
      </div>
      {/* Confirmación de ticket generado */}
      {createdTicket && (
        <div className="mb-8 rounded-2xl bg-emerald-50 border border-emerald-200 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-emerald-950">
                Incidencia registrada con éxito
              </p>
              <p className="text-xs sm:text-sm text-emerald-800 mt-0.5">
                Código de seguimiento: <strong className="font-mono">{createdTicket.ticket}</strong> ·{' '}
                {createdTicket.category} ({createdTicket.address})
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleCopy(createdTicket.ticket)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-emerald-300 text-emerald-800 text-xs font-semibold hover:bg-emerald-100/60 transition-colors">
              <Copy className="w-3.5 h-3.5" />
              {copiedId === createdTicket.ticket ? 'Copiado' : 'Copiar código'}
            </button>
            <button
              type="button"
              onClick={() => setCreatedTicket(null)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 transition-colors">
              <Plus className="w-3.5 h-3.5" />
              Nuevo reporte
            </button>
          </div>
        </div>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Formulario de reporte */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 space-y-5 shadow-2xs">
          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
              {errorMsg}
            </div>
          )}
          {/* Categoría */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              Tipo de incidencia <span className="text-rose-500">*</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = form.category === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleChange('category', cat)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors ${active
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                      }`} >
                    {cat}
                  </button>
                )
              })}
            </div>
          </div>
          {/* Sector y Urgencia */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Zona / Sector en Huachipa
              </label>
              <input
                type="text"
                value={form.sector}
                onChange={(e) => handleChange('sector', e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-600" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Nivel de urgencia
              </label>
              <select
                value={form.urgency}
                onChange={(e) => handleChange('urgency', e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-emerald-600" >
                {URGENCIES.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {/* Dirección y Referencia */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Dirección o cuadra <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="Ej. Av. Los Cisnes cdra. 4"
                  value={form.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  className="w-full rounded-xl border border-slate-300 pl-10 pr-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Referencia cercana
              </label>
              <input
                type="text"
                placeholder="Frente a parque, posta, paradero..."
                value={form.reference}
                onChange={(e) => handleChange('reference', e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
              />
            </div>
          </div>
          {/* Descripción */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Descripción de lo ocurrido <span className="text-rose-500">*</span>
            </label>
            <textarea
              rows={4}
              required
              placeholder="Describe brevemente el problema para ayudar a la atención rápida..."
              value={form.description}
              onChange={(e) => handleChange('description', e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
            />
          </div>
          {/* Contacto opcional */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Nombre (opcional)
              </label>
              <input
                type="text"
                placeholder="Tu nombre"
                value={form.contactName}
                onChange={(e) => handleChange('contactName', e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Teléfono / WhatsApp (opcional)
              </label>
              <input
                type="tel"
                placeholder="9XXXXXXXX"
                value={form.contactPhone}
                onChange={(e) => handleChange('contactPhone', e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-600" />
            </div>
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm transition-colors" >
            Enviar reporte de incidencia
          </button>
        </form>
        {/* Historial reciente de reportes */}
        <aside className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
            <div className="flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-emerald-700" />
              <h2 className="text-base font-bold text-slate-900">Reportes recientes</h2>
            </div>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
              {reports.length}
            </span>
          </div>
          {reports.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">
              Aún no has registrado incidencias en este navegador. Completa el formulario para generar tu primer código.
            </p>
          ) : (
            <div className="space-y-3 max-h-135 overflow-y-auto pr-1">
              {reports.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200/80 p-4 bg-slate-50/50 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md">
                      {item.ticket}
                    </span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200/70">
                      {item.status}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-slate-900">{item.category}</p>
                  <p className="text-xs text-slate-600">
                    {item.address} · <span className="text-slate-400">{item.createdAt}</span>
                  </p>
                  <p className="text-xs text-slate-500 line-clamp-2">{item.description}</p>
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}