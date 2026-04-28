import { useEffect, useState } from 'react'
import { adminService } from '../../services/services'
import { UserCheck, UserX } from 'lucide-react'
import toast from 'react-hot-toast'

const ROLE_COLORS = { ADMIN: 'bg-red-100 text-red-700', ARTISAN: 'bg-orange-100 text-orange-700', BUYER: 'bg-blue-100 text-blue-700', MARKETING: 'bg-purple-100 text-purple-700' }

export default function ManageUsers() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(0)
  const [total, setTotal] = useState(0)

  const fetchUsers = async () => {
    try {
      const res = await adminService.getUsers({ page, size: 10 })
      setUsers(res.data.data?.content || [])
      setTotal(res.data.data?.totalElements || 0)
    } catch { toast.error('Failed to load users') }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchUsers() }, [page])

  const toggleUser = async (id) => {
    try {
      await adminService.toggleUser(id)
      fetchUsers()
      toast.success('User status updated')
    } catch { toast.error('Failed to update') }
  }

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-handloom-saffron" /></div>

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="font-display text-3xl font-bold text-gray-900 mb-6">Manage Users ({total})</h1>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              {['ID', 'Name', 'Email', 'Role', 'Phone', 'Status', 'Actions'].map(h => (
                <th key={h} className="text-left px-4 py-3 font-semibold text-gray-700">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {users.map(user => (
              <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-gray-500">#{user.id}</td>
                <td className="px-4 py-3 font-medium text-gray-900">{user.name}</td>
                <td className="px-4 py-3 text-gray-600">{user.email}</td>
                <td className="px-4 py-3"><span className={`badge ${ROLE_COLORS[user.role] || 'bg-gray-100 text-gray-700'}`}>{user.role}</span></td>
                <td className="px-4 py-3 text-gray-600">{user.phone || '—'}</td>
                <td className="px-4 py-3">
                  <span className={`badge ${user.active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {user.active ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => toggleUser(user.id)}
                    className={`flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg transition-colors ${user.active ? 'bg-red-50 text-red-600 hover:bg-red-100' : 'bg-green-50 text-green-600 hover:bg-green-100'}`}>
                    {user.active ? <><UserX size={14} /> Deactivate</> : <><UserCheck size={14} /> Activate</>}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {Math.ceil(total / 10) > 1 && (
        <div className="flex justify-center gap-2 mt-6">
          <button disabled={page === 0} onClick={() => setPage(p => p - 1)} className="px-4 py-2 border rounded-lg disabled:opacity-40 text-sm">Previous</button>
          <span className="px-4 py-2 text-sm text-gray-600">Page {page + 1}</span>
          <button disabled={page >= Math.ceil(total / 10) - 1} onClick={() => setPage(p => p + 1)} className="px-4 py-2 border rounded-lg disabled:opacity-40 text-sm">Next</button>
        </div>
      )}
    </div>
  )
}
