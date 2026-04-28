import { useSelector } from 'react-redux'
import { User, Mail, Phone, MapPin, Shield } from 'lucide-react'

const ROLE_COLORS = { ADMIN: 'bg-red-100 text-red-700', ARTISAN: 'bg-orange-100 text-orange-700', BUYER: 'bg-blue-100 text-blue-700', MARKETING: 'bg-purple-100 text-purple-700' }

export default function Profile() {
  const { user } = useSelector((s) => s.auth)

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="card p-8">
        <div className="flex items-center gap-6 mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-handloom-saffron to-orange-400 rounded-full flex items-center justify-center text-white text-3xl font-bold">
            {user?.name?.charAt(0)?.toUpperCase()}
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-gray-900">{user?.name}</h1>
            <span className={`badge mt-1 ${ROLE_COLORS[user?.role] || 'bg-gray-100 text-gray-700'}`}>
              <Shield size={12} className="mr-1" /> {user?.role}
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
            <User size={20} className="text-handloom-saffron" />
            <div>
              <p className="text-xs text-gray-500">Full Name</p>
              <p className="font-medium text-gray-900">{user?.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
            <Mail size={20} className="text-handloom-saffron" />
            <div>
              <p className="text-xs text-gray-500">Email</p>
              <p className="font-medium text-gray-900">{user?.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
            <Shield size={20} className="text-handloom-saffron" />
            <div>
              <p className="text-xs text-gray-500">Role</p>
              <p className="font-medium text-gray-900">{user?.role}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-handloom-cream rounded-xl border border-amber-200">
          <p className="text-sm text-amber-800">
            🧵 <strong>HandloomHub</strong> — Promoting authentic handloom fashion to global buyers. Thank you for being part of our community!
          </p>
        </div>
      </div>
    </div>
  )
}
