import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  FileCheck2,
  LogOut,
  Receipt,
  UserCheck,
} from 'lucide-react'
import { useAuthStore } from '../../store/useAuthStore'
import WorkInProgressSection from '../../components/WorkInProgressSection'

const INITIAL_RECEIPTS = [
  {
    id: 'REC-2026-01',
    concept: 'Impuesto Predial · Cuota 04',
    period: '2026',
    dueDate: '30/11/2026',
    amount: 145.0,
    status: 'Pendiente',
  },
  {
    id: 'REC-2026-02',
    concept: 'Arbitrios: Limpieza Pública y Parques',
    period: 'Oct – Nov 2026',
    dueDate: '30/11/2026',
    amount: 68.5,
    status: 'Pendiente',
  },
  {
    id: 'REC-2026-03',
    concept: 'Arbitrios: Serenazgo',
    period: 'Oct – Nov 2026',
    dueDate: '30/11/2026',
    amount: 42.0,
    status: 'Pendiente',
  },
  {
    id: 'REC-2026-04',
    concept: 'Impuesto Predial · Cuota 03',
    period: '2026',
    dueDate: '31/08/2026',
    amount: 145.0,
    status: 'Pagado',
  },
]

const WIP_SERVICES = {
  general: {
    title: 'Directorio de servicios en construcción',
    description:
      'Estamos organizando el catálogo completo de servicios y trámites municipales de Santa María de Huachipa. Pronto estará disponible.',
  },
  tupa: {
    title: 'TUPA y procedimientos en actualización',
    description:
      'Pronto podrás consultar requisitos, plazos y tasas vigentes del Texto Único de Procedimientos Administrativos en esta sección.',
  },
  licencias: {
    title: 'Licencias y autorizaciones próximamente',
    description:
      'Estamos habilitando la guía y orientaciones para licencias de funcionamiento y edificaciones.',
  },
  'mesa-de-partes': {
    title: 'Mesa de Partes Virtual en preparación',
    description:
      'Pronto podrás registrar y consultar el estado de tus documentos y expedientes desde este apartado.',
  },
  'programas-sociales': {
    title: 'Programas sociales próximamente',
    description:
      'Estamos cargando la información de programas y campañas de apoyo vecinal para las familias de Huachipa.',
  },
}

function formatSoles(value) {
  return `S/ ${Number(value).toFixed(2)}`
}

export default function ServicesPage({ section = 'general' }) {
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)

  const [receipts, setReceipts] = useState(INITIAL_RECEIPTS)
  const [selectedIds, setSelectedIds] = useState(['REC-2026-01', 'REC-2026-02'])
  const [filter, setFilter] = useState('Todos')
  const [paymentVoucher, setPaymentVoucher] = useState(null)

  const visibleReceipts = useMemo(() => {
    if (filter === 'Todos') return receipts
    return receipts.filter((r) => r.status === filter)
  }, [receipts, filter])

  const selectedTotal = useMemo(() => {
    return receipts
      .filter((r) => r.status === 'Pendiente' && selectedIds.includes(r.id))
      .reduce((acc, r) => acc + r.amount, 0)
  }, [receipts, selectedIds])

  const pendingTotal = useMemo(() => {
    return receipts
      .filter((r) => r.status === 'Pendiente')
      .reduce((acc, r) => acc + r.amount, 0)
  }, [receipts])

  if (section !== 'consultas-pagos') {
    const wip = WIP_SERVICES[section] || WIP_SERVICES.general
    return (
      <WorkInProgressSection
        title={wip.title}
        description={wip.description}
        showEmergencyButton={false}
      />
    )
  }

  const toggleSelect = (id) => {
    setPaymentVoucher(null)
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const handlePaySelected = () => {
    const toPay = receipts.filter(
      (r) => r.status === 'Pendiente' && selectedIds.includes(r.id),
    )
    if (toPay.length === 0) return

    const totalPaid = toPay.reduce((acc, r) => acc + r.amount, 0)
    const operationCode = `OP-${Date.now().toString().slice(-8)}`

    setReceipts((prev) =>
      prev.map((r) =>
        r.status === 'Pendiente' && selectedIds.includes(r.id)
          ? { ...r, status: 'Pagado' }
          : r,
      ),
    )
    setSelectedIds([])
    setPaymentVoucher({
      operationCode,
      count: toPay.length,
      totalPaid,
      paidAt: new Date().toLocaleString('es-PE', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    })
  }

  const handleLogout = () => {
    logout()
    navigate('/', { replace: true })
  }

  const fullName = user
    ? `${user.firstName} ${user.lastNamePaternal} ${user.lastNameMaternal}`.trim()
    : 'Contribuyente'

  return (
    <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-16 py-10 lg:py-14 text-left space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-emerald-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al inicio
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-rose-50 hover:border-rose-200 hover:text-rose-700 text-xs sm:text-sm font-semibold text-slate-700 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Cerrar sesión
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <UserCheck className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
              Contribuyente verificado
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">{fullName}</h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {user?.documentType || 'DNI'}:{' '}
              <strong className="text-slate-700">{user?.documentNumber || '—'}</strong> ·{' '}
              {user?.address || 'Santa María de Huachipa'}, {user?.district || 'Lima'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6 bg-slate-50 border border-slate-200/70 rounded-xl px-5 py-3.5 shrink-0">
          <div>
            <p className="text-[11px] uppercase tracking-wider font-semibold text-slate-400">
              Deuda pendiente total
            </p>
            <p className="text-lg sm:text-xl font-extrabold text-slate-900">
              {formatSoles(pendingTotal)}
            </p>
          </div>
        </div>
      </div>

      {paymentVoucher && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <FileCheck2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-emerald-950">
                Pago registrado · Operación {paymentVoucher.operationCode}
              </p>
              <p className="text-xs sm:text-sm text-emerald-800 mt-0.5">
                Se cancelaron {paymentVoucher.count} recibo(s) por un total de{' '}
                <strong>{formatSoles(paymentVoucher.totalPaid)}</strong> ({paymentVoucher.paidAt}).
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-white border border-emerald-200 px-3 py-1.5 rounded-lg shrink-0">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            Estado actualizado
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/90 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <Receipt className="w-5 h-5 text-emerald-700" />
              <h2 className="text-lg font-bold text-slate-900">Estado de cuenta tributario</h2>
            </div>

            <div className="flex items-center gap-1.5">
              {['Todos', 'Pendiente', 'Pagado'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${filter === tab
                      ? 'bg-emerald-700 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                    }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {visibleReceipts.map((item) => {
              const isPending = item.status === 'Pendiente'
              const isChecked = selectedIds.includes(item.id)

              return (
                <label
                  key={item.id}
                  className={`py-4 flex items-center justify-between gap-4 ${isPending
                      ? 'cursor-pointer hover:bg-slate-50/70 px-2 rounded-xl'
                      : 'px-2 opacity-80'
                    }`}
                >
                  <div className="flex items-start gap-3.5">
                    <input
                      type="checkbox"
                      disabled={!isPending}
                      checked={isPending && isChecked}
                      onChange={() => toggleSelect(item.id)}
                      className="mt-1 w-4 h-4 rounded accent-emerald-700 disabled:opacity-40"
                    />
                    <div>
                      <p className="text-sm font-bold text-slate-900">{item.concept}</p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Periodo {item.period} · Vence {item.dueDate} ·{' '}
                        <span className="font-mono">{item.id}</span>
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-sm sm:text-base font-bold text-slate-900">
                      {formatSoles(item.amount)}
                    </p>
                    <span
                      className={`inline-block mt-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${isPending
                          ? 'bg-amber-50 text-amber-800 border border-amber-200/70'
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-200/70'
                        }`}
                    >
                      {item.status}
                    </span>
                  </div>
                </label>
              )
            })}
          </div>
        </div>

        <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/90 p-6 space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3.5">
            <CreditCard className="w-5 h-5 text-emerald-700" />
            <h2 className="text-base font-bold text-slate-900">Resumen de pago</h2>
          </div>

          <div className="space-y-2.5 text-sm">
            <div className="flex items-center justify-between text-slate-600">
              <span>Recibos seleccionados</span>
              <span className="font-semibold text-slate-900">
                {
                  receipts.filter(
                    (r) => r.status === 'Pendiente' && selectedIds.includes(r.id),
                  ).length
                }
              </span>
            </div>
            <div className="flex items-center justify-between text-base font-extrabold text-slate-900 pt-2 border-t border-slate-100">
              <span>Total a pagar</span>
              <span className="text-emerald-700">{formatSoles(selectedTotal)}</span>
            </div>
          </div>

          <button
            type="button"
            disabled={selectedTotal <= 0}
            onClick={handlePaySelected}
            className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold text-sm transition-colors"
          >
            Pagar seleccionados
          </button>

          <p className="text-[11px] text-slate-400 leading-relaxed">
            Simulación de pago en línea para pruebas locales. Al conectar tu pasarela o API municipal, este botón enviará la orden de cobro al backend.
          </p>
        </aside>
      </div>
    </div>
  )
}