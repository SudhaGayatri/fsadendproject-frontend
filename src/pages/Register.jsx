import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { authService } from '../services/services'
import { setCredentials } from '../store/slices/authSlice'
import toast from 'react-hot-toast'

const ROLES = ['BUYER', 'ARTISAN', 'MARKETING', 'ADMIN']

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', address: '', role: 'BUYER' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email'
    if (!form.password) e.password = 'Password is required'
    else if (form.password.length < 6) e.password = 'Minimum 6 characters'
    if (!form.role) e.role = 'Role is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      const res = await authService.register(form)
      const { token, role, name, id, email } = res.data.data
      dispatch(setCredentials({ token, user: { id, name, email, role } }))
      toast.success('Registration successful!')
      const routes = { ADMIN: '/admin/dashboard', ARTISAN: '/artisan/dashboard', BUYER: '/buyer/dashboard', MARKETING: '/marketing/dashboard' }
      navigate(routes[role] || '/')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  const f = (field) => ({ value: form[field], onChange: (e) => setForm({ ...form, [field]: e.target.value }) })

  return (
    <div className="min-h-screen bg-handloom-cream flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-8">
        <div className="text-center mb-8">
          <span className="text-4xl">🧵</span>
          <h2 className="font-display text-2xl font-bold text-gray-900 mt-2">Create Account</h2>
          <p className="text-gray-500 text-sm mt-1">Join the HandloomHub community</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Full Name *</label>
              <input type="text" className="input-field" placeholder="Your name" {...f('name')} />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Role *</label>
              <select className="input-field" {...f('role')}>
                {ROLES.map(r => <option key={r} value={r}>{r.charAt(0) + r.slice(1).toLowerCase()}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1.5">Email *</label>
            <input type="email" className="input-field" placeholder="you@example.com" {...f('email')} />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1.5">Password *</label>
            <input type="password" className="input-field" placeholder="Min 6 characters" {...f('password')} />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Phone</label>
              <input type="tel" className="input-field" placeholder="+91 98765 43210" {...f('phone')} />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Address</label>
              <input type="text" className="input-field" placeholder="City, State" {...f('address')} />
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full py-3 text-base mt-2">
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-handloom-saffron font-medium hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
