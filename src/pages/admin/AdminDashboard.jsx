import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { adminService } from '../../services/services'
import DashboardCard from '../../components/DashboardCard'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import toast from 'react-hot-toast'

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    adminService.getDashboard()
      .then(res => setStats(res.data.data))
      .catch(() => toast.error('Failed to load stats'))
      .finally(() => setLoading(false))
  }, [])

  const chartData = stats ? [
    { name: 'Users', value: stats.totalUsers },
    { name: 'Products', value: stats.totalProducts },
    { name: 'Orders', value: stats.totalOrders },
    { name: 'Artisans', value: stats.totalArtisans },
    { name: 'Buyers', value: stats.totalBuyers },
  ] : []

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-handloom-saffron" /></div>

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-500 mt-1">Platform overview and management</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        <DashboardCard title="Total Users" value={stats?.totalUsers || 0} icon="👥" color="blue" />
        <DashboardCard title="Total Products" value={stats?.totalProducts || 0} icon="🧵" color="orange" />
        <DashboardCard title="Total Orders" value={stats?.totalOrders || 0} icon="📦" color="green" />
        <DashboardCard title="Revenue" value={`₹${(stats?.totalRevenue || 0).toLocaleString()}`} icon="💰" color="yellow" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <DashboardCard title="Artisans" value={stats?.totalArtisans || 0} icon="🎨" color="purple" />
        <DashboardCard title="Buyers" value={stats?.totalBuyers || 0} icon="🛒" color="blue" />
        <DashboardCard title="Pending Approvals" value={stats?.pendingApprovals || 0} icon="⏳" color="orange" subtitle="Products awaiting review" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Platform Overview</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="value" fill="#FF6B35" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            {[
              { to: '/admin/users', label: '👥 Manage Users', desc: 'View and manage all users' },
              { to: '/admin/products', label: '🧵 Manage Products', desc: 'Approve and manage products' },
            ].map(item => (
              <Link key={item.to} to={item.to} className="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-orange-50 transition-colors group">
                <div>
                  <p className="font-medium text-gray-900 group-hover:text-handloom-saffron">{item.label}</p>
                  <p className="text-xs text-gray-500">{item.desc}</p>
                </div>
                <span className="text-gray-400 group-hover:text-handloom-saffron text-lg">→</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
