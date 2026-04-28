import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { wishlistService } from '../../services/services'
import { Trash2, Heart } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Wishlist() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchWishlist = async () => {
    try {
      const res = await wishlistService.get()
      setItems(res.data.data || [])
    } catch { toast.error('Failed to load wishlist') }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchWishlist() }, [])

  const removeItem = async (id) => {
    try {
      await wishlistService.remove(id)
      fetchWishlist()
      toast.success('Removed from wishlist')
    } catch { toast.error('Failed to remove') }
  }

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-handloom-saffron" /></div>

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="font-display text-3xl font-bold text-gray-900 mb-6">My Wishlist</h1>

      {items.length === 0 ? (
        <div className="text-center py-20">
          <Heart size={64} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 text-lg mb-4">Your wishlist is empty</p>
          <Link to="/products" className="btn-primary">Discover Products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {items.map(item => (
            <div key={item.id} className="card overflow-hidden">
              <Link to={`/products/${item.product?.id}`}>
                <img
                  src={item.product?.imageUrl ? `http://localhost:8080${item.product.imageUrl}` : 'https://placehold.co/300x200/FFF8E7/8B4513?text=Handloom'}
                  alt={item.product?.productName}
                  className="w-full h-44 object-cover hover:scale-105 transition-transform duration-300"
                />
              </Link>
              <div className="p-4">
                <Link to={`/products/${item.product?.id}`}>
                  <h3 className="font-semibold text-gray-900 hover:text-handloom-saffron transition-colors">{item.product?.productName}</h3>
                </Link>
                <p className="text-handloom-saffron font-bold mt-1">₹{item.product?.price?.toLocaleString()}</p>
                <div className="flex justify-between items-center mt-3">
                  <Link to={`/products/${item.product?.id}`} className="text-sm text-handloom-teal hover:underline">View Product</Link>
                  <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
