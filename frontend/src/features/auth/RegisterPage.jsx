import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { UserPlus, Mail, Eye, EyeOff, Check, CheckCircle2, ArrowLeft } from 'lucide-react'
import { useAuthStore } from '../../store/useAuthStore'
import { calculateDniCheckDigit } from './utils/dniValidator'

const DISTRICTS = [
  'Santa María de Huachipa',
  'Lurigancho - Chosica',
  'Ate',
  'San Juan de Lurigancho',
  'El Agustino',
  'Santa Anita',
  'Lima',
  'Miraflores',
]

export default function RegisterPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const registerUser = useAuthStore((s) => s.registerUser)
  const redirectTo = location.state?.from || '/servicios/consultas-pagos'

  const [form, setForm] = useState({
    email: '',
    documentType: 'DNI',
    documentNumber: '',
    checkDigit: '',
    issueDate: '',
    birthDate: '',
    lastNamePaternal: '',
    lastNameMaternal: '',
    firstName: '',
    gender: 'MASCULINO',
    landline: '',
    mobile: '',
    district: 'Santa María de Huachipa',
    address: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
  })

  const [showPass, setShowPass] = useState(false)
  const [showConfirmPass, setShowConfirmPass] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [successModalOpen, setSuccessModalOpen] = useState(false)

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrorMsg('')
  }

  // Validaciones en tiempo real
  const expectedDigit =
    form.documentType === 'DNI' ? calculateDniCheckDigit(form.documentNumber) : null
  const isCheckDigitValid =
    form.documentType !== 'DNI' ||
    (expectedDigit !== null && form.checkDigit.trim() === expectedDigit)

  const passChecks = {
    minLength: form.password.length >= 8,
    hasUpper: /[A-Z]/.test(form.password),
    hasSpecial: /[!@#$%^&*(),.?":{}|<>_\-+=]/.test(form.password),
  }
  const isPasswordStrong =
    passChecks.minLength && passChecks.hasUpper && passChecks.hasSpecial
  const passwordsMatch =
    form.password.length > 0 && form.password === form.confirmPassword

  const canSubmit =
    form.email.includes('@') &&
    form.documentNumber.trim().length >= 8 &&
    isCheckDigitValid &&
    form.issueDate &&
    form.birthDate &&
    form.lastNamePaternal.trim() &&
    form.lastNameMaternal.trim() &&
    form.firstName.trim() &&
    form.district &&
    form.address.trim() &&
    isPasswordStrong &&
    passwordsMatch &&
    form.acceptTerms

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!canSubmit) {
      setErrorMsg('Completa todos los campos obligatorios correctamente.')
      return
    }

    const res = registerUser({
      email: form.email.trim(),
      documentType: form.documentType,
      documentNumber: form.documentNumber.trim(),
      checkDigit: form.checkDigit.trim(),
      issueDate: form.issueDate,
      birthDate: form.birthDate,
      lastNamePaternal: form.lastNamePaternal.trim(),
      lastNameMaternal: form.lastNameMaternal.trim(),
      firstName: form.firstName.trim(),
      gender: form.gender,
      landline: form.landline.trim(),
      mobile: form.mobile.trim(),
      district: form.district,
      address: form.address.trim(),
      password: form.password,
    })

    if (!res.ok) {
      setErrorMsg(res.error)
      return
    }

    setSuccessModalOpen(true)
  }

  return (
    <div className="w-full min-h-[calc(100vh-5rem)] bg-slate-100/80 py-10 px-4 sm:px-6 flex justify-center">
      <div className="w-full max-w-3xl">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-emerald-700 mb-4 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al inicio
        </Link>

        <div className="w-full bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          {/* Cabecera estilo institucional */}
          <div className="bg-emerald-900 text-white px-6 py-8 text-center">
            <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/20 mx-auto mb-3 flex items-center justify-center">
              <UserPlus className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">Registro de Usuario</h1>
            <p className="text-xs sm:text-sm text-emerald-100 mt-1">
              Complete los datos para crear su cuenta en la plataforma municipal
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6 text-left">
            {errorMsg && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
                {errorMsg}
              </div>
            )}

            {/* Correo electrónico */}
            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1.5">
                <Mail className="w-3.5 h-3.5 text-slate-500" />
                Correo Electrónico <span className="text-rose-500">*</span>
              </label>
              <input
                type="email"
                required
                placeholder="correo@ejemplo.com"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15"
              />
            </div>

            {/* Separador Datos Personales */}
            <div className="relative flex py-1 items-center">
              <div className="grow border-t border-slate-200" />
              <span className="shrink mx-3 text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                Datos Personales
              </span>
              <div className="grow border-t border-slate-200" />
            </div>

            {/* Tipo, Número y Dígito verificador */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-3">
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Tipo <span className="text-rose-500">*</span>
                </label>
                <select
                  value={form.documentType}
                  onChange={(e) => handleChange('documentType', e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-emerald-600"
                >
                  <option value="DNI">DNI</option>
                  <option value="CE">Carnet Ext.</option>
                  <option value="RUC">RUC</option>
                </select>
              </div>

              <div className="sm:col-span-5">
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Número <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  maxLength={form.documentType === 'DNI' ? 8 : 11}
                  placeholder="8 dígitos"
                  value={form.documentNumber}
                  onChange={(e) =>
                    handleChange('documentNumber', e.target.value.replace(/\D/g, ''))
                  }
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div className="sm:col-span-4">
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Dígito verificador <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  maxLength={1}
                  disabled={form.documentType !== 'DNI'}
                  value={form.checkDigit}
                  onChange={(e) =>
                    handleChange('checkDigit', e.target.value.replace(/\D/g, ''))
                  }
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-center font-bold focus:outline-none ${form.documentType === 'DNI' &&
                      form.documentNumber.length === 8 &&
                      form.checkDigit.length === 1
                      ? isCheckDigitValid
                        ? 'border-emerald-600 bg-emerald-50/40 text-emerald-800'
                        : 'border-rose-500 bg-rose-50/40 text-rose-700'
                      : 'border-slate-300'
                    }`}
                />
                {form.documentType === 'DNI' &&
                  form.documentNumber.length === 8 &&
                  form.checkDigit.length === 1 && (
                    <p
                      className={`text-[11px] font-semibold mt-1 ${isCheckDigitValid ? 'text-emerald-600' : 'text-rose-600'
                        }`}
                    >
                      {isCheckDigitValid ? 'Correcto' : 'Dígito no coincide con el DNI'}
                    </p>
                  )}
              </div>
            </div>

            {/* Fechas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Fecha de Emisión <span className="text-rose-500">*</span>
                </label>
                <input
                  type="date"
                  required
                  value={form.issueDate}
                  onChange={(e) => handleChange('issueDate', e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Fecha de Nacimiento <span className="text-rose-500">*</span>
                </label>
                <input
                  type="date"
                  required
                  value={form.birthDate}
                  onChange={(e) => handleChange('birthDate', e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            {/* Apellidos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Apellido Paterno <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.lastNamePaternal}
                  onChange={(e) => handleChange('lastNamePaternal', e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Apellido Materno <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.lastNameMaternal}
                  onChange={(e) => handleChange('lastNameMaternal', e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            {/* Nombres y Género */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Nombres <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.firstName}
                  onChange={(e) => handleChange('firstName', e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Género <span className="text-rose-500">*</span>
                </label>
                <select
                  value={form.gender}
                  onChange={(e) => handleChange('gender', e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-emerald-600"
                >
                  <option value="MASCULINO">MASCULINO</option>
                  <option value="FEMENINO">FEMENINO</option>
                </select>
              </div>
            </div>

            {/* Separador Información de Contacto */}
            <div className="relative flex py-1 items-center">
              <div className="grow border-t border-slate-200" />
              <span className="shrink mx-3 text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                Información de Contacto
              </span>
              <div className="grow border-t border-slate-200" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Teléfono Fijo
                </label>
                <input
                  type="tel"
                  value={form.landline}
                  onChange={(e) => handleChange('landline', e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Celular
                </label>
                <input
                  type="tel"
                  value={form.mobile}
                  onChange={(e) => handleChange('mobile', e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Distrito <span className="text-rose-500">*</span>
                </label>
                <select
                  value={form.district}
                  onChange={(e) => handleChange('district', e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-emerald-600"
                >
                  {DISTRICTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Dirección <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Av. / Jr. / Mz. Lt."
                  value={form.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            {/* Separador Contraseña */}
            <div className="relative flex py-1 items-center">
              <div className="grow border-t border-slate-200" />
              <span className="shrink mx-3 text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                Contraseña
              </span>
              <div className="grow border-t border-slate-200" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Contraseña <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    value={form.password}
                    onChange={(e) => handleChange('password', e.target.value)}
                    className="w-full rounded-xl border border-slate-300 pl-3.5 pr-10 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Confirmar Contraseña <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPass ? 'text' : 'password'}
                    required
                    value={form.confirmPassword}
                    onChange={(e) => handleChange('confirmPassword', e.target.value)}
                    className="w-full rounded-xl border border-slate-300 pl-3.5 pr-10 py-2.5 text-sm focus:outline-none focus:border-emerald-600"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPass((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showConfirmPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Checklist de seguridad de contraseña */}
            <ul className="space-y-1 text-xs">
              <li
                className={`flex items-center gap-1.5 ${passChecks.minLength ? 'text-emerald-600 font-medium' : 'text-slate-400'
                  }`}
              >
                <Check className="w-3.5 h-3.5" /> Mínimo 8 caracteres
              </li>
              <li
                className={`flex items-center gap-1.5 ${passChecks.hasUpper ? 'text-emerald-600 font-medium' : 'text-slate-400'
                  }`}
              >
                <Check className="w-3.5 h-3.5" /> Al menos 1 mayúscula
              </li>
              <li
                className={`flex items-center gap-1.5 ${passChecks.hasSpecial ? 'text-emerald-600 font-medium' : 'text-slate-400'
                  }`}
              >
                <Check className="w-3.5 h-3.5" /> Al menos 1 carácter especial (!@#$...)
              </li>
            </ul>

            {/* Términos */}
            <label className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 cursor-pointer">
              <input
                type="checkbox"
                checked={form.acceptTerms}
                onChange={(e) => handleChange('acceptTerms', e.target.checked)}
                className="w-4 h-4 rounded accent-emerald-700"
              />
              <span className="text-xs sm:text-sm text-slate-700">
                He leído y acepto los{' '}
                <span className="underline font-medium text-slate-900">términos y condiciones</span>
              </span>
            </label>

            <button
              type="submit"
              disabled={!canSubmit}
              className="w-full py-3 rounded-xl font-semibold text-sm text-white bg-emerald-700 hover:bg-emerald-800 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
            >
              Registrarse
            </button>

            <p className="text-center text-xs sm:text-sm text-slate-600">
              ¿Ya tienes una cuenta?{' '}
              <Link
                to="/iniciar-sesion"
                state={{ from: redirectTo }}
                className="font-semibold text-emerald-700 hover:underline"
              >
                Iniciar Sesión
              </Link>
            </p>
          </form>
        </div>
      </div>

      {/* Modal de Registro exitoso */}
      {successModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-8 text-center shadow-xl border border-slate-200 space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Registro exitoso</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Su cuenta ha sido creada con el correo{' '}
              <strong className="text-slate-900">{form.email}</strong>.
            </p>
            <p className="text-sm text-slate-500 leading-relaxed">
              Se ha enviado un <strong className="text-slate-700">correo de verificación</strong> a
              su bandeja. Por favor, verifique su correo antes de iniciar sesión.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('/iniciar-sesion', { state: { from: redirectTo } })}
                className="px-7 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm transition-colors"
              >
                Aceptar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}