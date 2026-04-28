import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { productService } from '../../services/services'
import DashboardCard from '../../components/DashboardCard'
import { Plus, Edit, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ArtisanDashboard() {
  const { user } = useSelector((s) => s.auth)
  const [products, setProducts] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)

  const fetchProducts = async () => {
    try {
      const res = await productService.getMyProducts({ page: 0, size: 100 })
      setProducts(res.data.data?.content || [])
      setTotal(res.data.data?.totalElements || 0)
    } catch { toast.error('Failed to load products') }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchProducts() }, [])

  const deleteProduct = async (id) => {
    if (!confirm('Delete this product?')) return
    try {
      await productService.delete(id)
      fetchProducts()
      toast.success('Product deleted')
    } catch { toast.error('Failed to delete') }
  }

  const approved = products.filter(p => p.approved).length
  const pending = products.filter(p => !p.approved).length

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-gray-900">Artisan Dashboard</h1>
          <p className="text-gray-500 mt-1">Welcome, {user?.name}!</p>
        </div>
        <Link to="/artisan/products/add" className="btn-primary flex items-center gap-2">
          <Plus size={18} /> Add Product
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        <DashboardCard title="Total Products" value={total} icon="🧵" color="orange" />
        <DashboardCard title="Approved" value={approved} icon="✅" color="green" />
        <DashboardCard title="Pending" value={pending} icon="⏳" color="yellow" />
        <DashboardCard title="Orders" value="—" icon="📦" color="blue" subtitle="View orders tab" />
      </div>

      <div className="card overflow-hidden">
        <div className="p-4 border-b flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">My Products</h3>
          <Link to="/artisan/products/add" className="text-sm text-handloom-saffron hover:underline flex items-center gap-1">
            <Plus size={14} /> Add New
          </Link>
        </div>
        {loading ? (
          <div className="p-8 text-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-handloom-saffron mx-auto" /></div>
        ) : products.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-gray-500 mb-4">No products yet</p>
            <Link to="/artisan/products/add" className="btn-primary">Add Your First Product</Link>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                {['Image', 'Product', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left px-4 py-3 font-semibold text-gray-700">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map(p => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <img src={p.imageUrl ? `http://localhost:8080${p.imageUrl}` : 'https://placehold.co/40x40/FFF8E7/8B4513?text=H'}
                      alt={p.productName} className="w-10 h-10 object-cover rounded-lg" />
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-900 max-w-40 truncate">{p.productName}</td>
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
                      <Link to={`/artisan/products/add?edit=${p.id}`} className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors">
                        <Edit size={14} />
                      </Link>
                      <button onClick={() => deleteProduct(p.id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
