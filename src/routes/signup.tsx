import { useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/signup')({
  component: SignupPage,
})

const trades = ['Electrician', 'Fitter', 'Welder', 'COPA', 'Mechanic Motor Vehicle', 'Plumber', 'Turner', 'Diesel Mechanic', 'Other']

function SignupPage() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    trade: '',
    password: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const update = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!form.fullName.trim()) errs.fullName = 'Full name is required'
    if (!form.email) errs.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email'
    if (!form.phone) errs.phone = 'Phone number is required'
    else if (!/^\d{10}$/.test(form.phone)) errs.phone = 'Enter a valid 10-digit phone number'
    if (!form.trade) errs.trade = 'Please select your ITI trade'
    if (!form.password) errs.password = 'Password is required'
    else if (form.password.length < 8) errs.password = 'Password must be at least 8 characters'
    if (!form.confirmPassword) errs.confirmPassword = 'Please confirm your password'
    else if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match'
    return errs
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setErrors({})
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1200))
    setLoading(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-10 w-full max-w-md text-center">
          <div className="text-6xl mb-4">🎊</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Account Created!</h2>
          <p className="text-gray-500 mb-2">Welcome to Ishika Skills, {form.fullName}!</p>
          <p className="text-sm text-gray-400 mb-6">
            आपका खाता सफलतापूर्वक बनाया गया है। अब आप सभी अध्ययन सामग्री तक पहुंच सकते हैं।
          </p>
          <Link
            to="/login"
            className="block w-full py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors"
          >
            Login to Your Account →
          </Link>
        </div>
      </div>
    )
  }

  const Field = ({ name, label, type = 'text', placeholder }: { name: string; label: string; type?: string; placeholder: string }) => (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
      <input
        type={type}
        value={(form as any)[name]}
        onChange={(e) => update(name, e.target.value)}
        placeholder={placeholder}
        className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
          errors[name] ? 'border-red-400 bg-red-50' : 'border-gray-300 bg-white'
        }`}
      />
      {errors[name] && <p className="text-red-500 text-xs mt-1">{errors[name]}</p>}
    </div>
  )

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-12 h-12 bg-blue-900 rounded-xl flex items-center justify-center text-white font-bold text-xl">IS</div>
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Create Account</h1>
          <p className="text-gray-500 mt-1">निःशुल्क खाता बनाएं - Join Ishika Skills Free</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <Field name="fullName" label="Full Name" placeholder="Ramesh Kumar" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field name="email" label="Email Address" type="email" placeholder="you@example.com" />
              <Field name="phone" label="Phone Number" placeholder="9876543210" />
            </div>

            {/* Trade select */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">ITI Trade</label>
              <select
                value={form.trade}
                onChange={(e) => update('trade', e.target.value)}
                className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                  errors.trade ? 'border-red-400 bg-red-50' : 'border-gray-300 bg-white'
                }`}
              >
                <option value="">Select your trade...</option>
                {trades.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
              {errors.trade && <p className="text-red-500 text-xs mt-1">{errors.trade}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field name="password" label="Password" type="password" placeholder="Min. 8 characters" />
              <Field name="confirmPassword" label="Confirm Password" type="password" placeholder="Repeat password" />
            </div>

            <label className="flex items-start gap-2 cursor-pointer text-sm text-gray-600">
              <input type="checkbox" required className="mt-0.5 rounded border-gray-300" />
              <span>
                I agree to the{' '}
                <a href="#" className="text-blue-600 hover:underline">Terms of Service</a> and{' '}
                <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>
              </span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-orange-500 text-white font-bold rounded-xl hover:bg-orange-600 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                  Creating account...
                </span>
              ) : '🚀 Create Free Account'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">
              Already have an account?{' '}
              <Link to="/login" className="text-blue-600 hover:text-blue-800 font-semibold">
                Login here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
