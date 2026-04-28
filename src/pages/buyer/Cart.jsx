import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { cartService } from '../../services/services'
import { setCart } from '../../store/slices/cartSlice'
import { Trash2, ShoppingBag } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Cart() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()

  const fetchCart = async () => {
    try {
      const res = await cartService.get()
      setItems(res.data.data || [])
      dispatch(setCart(res.data.data || []))
    } catch { toast.error('Failed to load cart') }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchCart() }, [])

  const removeItem = async (id) => {
    try {
      await cartService.remove(id)
      fetchCart()
      toast.success('Item removed')
    } catch { toast.error('Failed to remove') }
  }

  const total = items.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0)

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-handloom-saffron" /></div>

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="font-display text-3xl font-bold text-gray-900 mb-6">Shopping Cart</h1>

      {items.length === 0 ? (
        <div className="text-center py-20">
          <ShoppingBag size={64} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 text-lg mb-4">Your cart is empty</p>
          <Link to="/products" className="btn-primary">Browse Products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {items.map(item => (
              <div key={item.id} className="card p-4 flex gap-4">
                <img
                  src={item.product?.imageUrl ? `http://localhost:8080${item.product.imageUrl}` : 'https://placehold.co/80x80/FFF8E7/8B4513?text=H'}
                  alt={item.product?.productName}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{item.product?.productName}</h3>
                  <p className="text-sm text-gray-500">{item.product?.category}</p>
                  <p className="text-handloom-saffron font-bold mt-1">₹{item.product?.price?.toLocaleString()}</p>
                  <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                </div>
                <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500 transition-colors self-start">
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>

          <div className="card p-6 h-fit space-y-4">
            <h3 className="font-semibold text-gray-900 text-lg">Order Summary</h3>
            <div className="space-y-2 text-sm">
              {items.map(item => (
                <div key={item.id} className="flex justify-between text-gray-600">
                  <span className="truncate max-w-32">{item.product?.productName}</span>
                  <span>₹{((item.product?.price || 0) * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="border-t pt-3 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span className="text-handloom-saffron">₹{total.toLocaleString()}</span>
            </div>
            <Link to="/checkout" className="btn-primary w-full text-center block py-3">Proceed to Checkout</Link>
          </div>
        </div>
      )}
    </div>
  )
}
