import { useEffect, useState } from 'react'
import { campaignService } from '../../services/services'
import { Plus, X } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Campaigns() {
  const [campaigns, setCampaigns] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', description: '', budget: '', targetAudience: '', startDate: '', endDate: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const fetchCampaigns = async () => {
    try {
      const res = await campaignService.getMy({ page: 0, size: 50 })
      setCampaigns(res.data.data?.content || [])
    } catch { toast.error('Failed to load campaigns') }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchCampaigns() }, [])

  const validate = () => {
    const e = {}
    if (!form.title.trim()) e.title = 'Title is required'
    if (!form.budget || isNaN(form.budget)) e.budget = 'Valid budget required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    try {
      await campaignService.create({ ...form, budget: Number(form.budget) })
      toast.success('Campaign created!')
      setShowForm(false)
      setForm({ title: '', description: '', budget: '', targetAudience: '', startDate: '', endDate: '' })
      fetchCampaigns()
    } catch { toast.error('Failed to create campaign') }
    finally { setSubmitting(false) }
  }

  const f = (field) => ({ value: form[field], onChange: (e) => setForm({ ...form, [field]: e.target.value }) })

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-3xl font-bold text-gray-900">Campaigns</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2">
          {showForm ? <><X size={18} /> Cancel</> : <><Plus size={18} /> New Campaign</>}
        </button>
      </div>

      {showForm && (
        <div className="card p-6 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">Create Campaign</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-gray-700 block mb-1.5">Campaign Title *</label>
                <input type="text" className="input-field" placeholder="e.g. Diwali Handloom Sale" {...f('title')} />
                {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1.5">Budget (₹) *</label>
                <input type="number" className="input-field" placeholder="50000" {...f('budget')} />
                {errors.budget && <p className="text-red-500 text-xs mt-1">{errors.budget}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1.5">Target Audience</label>
                <input type="text" className="input-field" placeholder="e.g. Global buyers, 25-45 age" {...f('targetAudience')} />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1.5">Start Date</label>
                <input type="date" className="input-field" {...f('startDate')} />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1.5">End Date</label>
                <input type="date" className="input-field" {...f('endDate')} />
              </div>
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-gray-700 block mb-1.5">Description</label>
                <textarea className="input-field resize-none" rows={3} placeholder="Campaign description..." {...f('description')} />
              </div>
            </div>
            <button type="submit" disabled={submitting} className="btn-primary py-2.5 px-8">
              {submitting ? 'Creating...' : 'Create Campaign'}
            </button>
          </form>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-handloom-saffron" /></div>
      ) : campaigns.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          <p className="text-5xl mb-4">📢</p>
          <p className="text-lg">No campaigns yet. Create your first campaign!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {campaigns.map(c => (
            <div key={c.id} className="card p-5">
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-semibold text-gray-900">{c.title}</h3>
                <span className={`badge ${c.status === 'ACTIVE' ? 'bg-green-100 text-green-700' : c.status === 'COMPLETED' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>
                  {c.status}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">{c.description}</p>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-gray-50 rounded-lg p-2">
                  <p className="text-gray-500 text-xs">Budget</p>
                  <p className="font-semibold text-handloom-saffron">₹{c.budget?.toLocaleString()}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-2">
                  <p className="text-gray-500 text-xs">Audience</p>
                  <p className="font-medium text-gray-800 truncate">{c.targetAudience || '—'}</p>
                </div>
                {c.startDate && (
                  <div className="bg-gray-50 rounded-lg p-2">
                    <p className="text-gray-500 text-xs">Start</p>
                    <p className="font-medium text-gray-800">{c.startDate}</p>
                  </div>
                )}
                {c.endDate && (
                  <div className="bg-gray-50 rounded-lg p-2">
                    <p className="text-gray-500 text-xs">End</p>
                    <p className="font-medium text-gray-800">{c.endDate}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
