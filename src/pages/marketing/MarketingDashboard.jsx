import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { campaignService } from '../../services/services'
import DashboardCard from '../../components/DashboardCard'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'

export default function MarketingDashboard() {
  const { user } = useSelector((s) => s.auth)
  const [campaigns, setCampaigns] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    campaignService.getMy({ page: 0, size: 100 })
      .then(res => setCampaigns(res.data.data?.content || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const active = campaigns.filter(c => c.status === 'ACTIVE').length
  const completed = campaigns.filter(c => c.status === 'COMPLETED').length
  const totalBudget = campaigns.reduce((sum, c) => sum + (c.budget || 0), 0)

  const pieData = [
    { name: 'Active', value: active || 0 },
    { name: 'Completed', value: completed || 0 },
    { name: 'Paused', value: campaigns.filter(c => c.status === 'PAUSED').length || 0 },
  ].filter(d => d.value > 0)

  const COLORS = ['#FF6B35', '#2D6A4F', '#D4A017']

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-gray-900">Marketing Dashboard</h1>
          <p className="text-gray-500 mt-1">Welcome, {user?.name}!</p>
        </div>
        <Link to="/marketing/campaigns" className="btn-primary">Manage Campaigns</Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        <DashboardCard title="Total Campaigns" value={campaigns.length} icon="📢" color="orange" />
        <DashboardCard title="Active" value={active} icon="🟢" color="green" />
        <DashboardCard title="Completed" value={completed} icon="✅" color="blue" />
        <DashboardCard title="Total Budget" value={`₹${totalBudget.toLocaleString()}`} icon="💰" color="yellow" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {pieData.length > 0 && (
          <div className="card p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Campaign Status</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label>
                  {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}

        <div className="card p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Recent Campaigns</h3>
          {loading ? (
            <div className="animate-pulse space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="h-12 bg-gray-100 rounded-lg" />)}</div>
          ) : campaigns.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4">No campaigns yet</p>
              <Link to="/marketing/campaigns" className="btn-primary text-sm">Create Campaign</Link>
            </div>
          ) : (
            <div className="space-y-3">
              {campaigns.slice(0, 5).map(c => (
                <div key={c.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{c.title}</p>
                    <p className="text-xs text-gray-500">{c.targetAudience}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-handloom-saffron">₹{c.budget?.toLocaleString()}</p>
                    <span className={`badge text-xs ${c.status === 'ACTIVE' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>{c.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
