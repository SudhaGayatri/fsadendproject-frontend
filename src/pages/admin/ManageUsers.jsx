import { useEffect, useState } from 'react'
import { productService } from '../../services/services'
import { CheckCircle, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ManageProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(0)
  const [total, setTotal] = useState(0)

  const fetchProducts = async () => {
    try {
      const res = await productService.getAllAdmin({ page, size: 10 })
      setProducts(res.data.data?.content || [])
      setTotal(res.data.data?.totalElements || 0)
    } catch { toast.error('Failed to load products') }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchProducts() }, [page])

  const approve = async (id) => {
    try {
      await productService.approve(id)
      fetchProducts()
      toast.success('Product approved!')
    } catch { toast.error('Failed to approve') }
  }

  const remove = async (id) => {
    if (!confirm('Remove this product?')) return
    try {
      await productService.delete(id)
      fetchProducts()
      toast.success('Product removed')
    } catch { toast.error('Failed to remove') }
  }

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-handloom-saffron" /></div>

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="font-display text-3xl font-bold text-gray-900 mb-6">Manage Products ({total})</h1>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              {['Image', 'Product', 'Artisan', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map(h => (
                <th key={h} className="text-left px-4 py-3 font-semibold text-gray-700">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {products.map(p => (
              <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3">
                  <img src={p.imageUrl ? `http://localhost:8080${p.imageUrl}` : 'https://placehold.co/40x40/FFF8E7/8B4513?text=H'}
                    alt={p.productName} className="w-10 h-10 object-cover rounded-lg" />
                </td>
                <td className="px-4 py-3 font-medium text-gray-900 max-w-32 truncate">{p.productName}</td>
                <td className="px-4 py-3 text-gray-600">{p.artisanName}</td>
                <td className="px-4 py-3"><span className="badge bg-orange-100 text-orange-700">{p.category}</span></td>
                <td className="px-4 py-3 font-medium text-handloom-saffron">₹{p.price?.toLocaleString()}</td>
                <td className="px-4 py-3 text-gray-600">{p.stock}</td>
                <td className="px-4 py-3">
                  <span className={`badge ${p.approved ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {p.approved ? 'Approved' : 'Pending'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    {!p.approved && (
                      <button onClick={() => approve(p.id)} className="flex items-center gap-1 text-xs bg-green-50 text-green-600 hover:bg-green-100 px-2 py-1.5 rounded-lg transition-colors">
                        <CheckCircle size={12} /> Approve
                      </button>
                    )}
                    <button onClick={() => remove(p.id)} className="flex items-center gap-1 text-xs bg-red-50 text-red-600 hover:bg-red-100 px-2 py-1.5 rounded-lg transition-colors">
                      <Trash2 size={12} /> Remove
                    </button>
                  </div>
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
