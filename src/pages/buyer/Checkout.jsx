import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { cartService, orderService } from '../../services/services'
import { clearCartState } from '../../store/slices/cartSlice'
import { useDispatch } from 'react-redux'
import { CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Checkout() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [placing, setPlacing] = useState(false)
  const [success, setSuccess] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState('COD')
  const navigate = useNavigate()
  const dispatch = useDispatch()

  useEffect(() => {
    cartService.get()
      .then(res => setItems(res.data.data || []))
      .catch(() => toast.error('Failed to load cart'))
      .finally(() => setLoading(false))
  }, [])

  const total = items.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0)

  const handlePlaceOrder = async () => {
    if (items.length === 0) { toast.error('Cart is empty'); return }
    setPlacing(true)
    try {
      for (const item of items) {
        await orderService.place({ productId: item.product.id, quantity: item.quantity })
      }
      await cartService.clear()
      dispatch(clearCartState())
      setSuccess(true)
      toast.success('Orders placed successfully!')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order')
    } finally {
      setPlacing(false)
    }
  }

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-handloom-saffron" /></div>

  if (success) return (
    <div className="max-w-md mx-auto px-4 py-20 text-center">
      <CheckCircle size={80} className="mx-auto text-green-500 mb-6" />
      <h2 className="font-display text-3xl font-bold text-gray-900 mb-3">Order Placed!</h2>
      <p className="text-gray-500 mb-8">Your handloom products are on their way. Thank you for supporting artisans!</p>
      <div className="flex gap-4 justify-center">
        <button onClick={() => navigate('/orders')} className="btn-primary">View Orders</button>
        <button onClick={() => navigate('/products')} className="btn-outline">Continue Shopping</button>
      </div>
    </div>
  )

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="font-display text-3xl font-bold text-gray-900 mb-6">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h2 className="font-semibold text-gray-900 text-lg">Order Items</h2>
          {items.map(item => (
            <div key={item.id} className="card p-4 flex gap-3">
              <img
                src={item.product?.imageUrl ? `http://localhost:8080${item.product.imageUrl}` : 'https://placehold.co/60x60/FFF8E7/8B4513?text=H'}
                alt={item.product?.productName}
                className="w-16 h-16 object-cover rounded-lg"
              />
              <div className="flex-1">
                <p className="font-medium text-gray-900">{item.product?.productName}</p>
                <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                <p className="text-handloom-saffron font-bold">₹{((item.product?.price || 0) * item.quantity).toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="font-semibold text-gray-900 text-lg mb-4">Payment Method</h2>
            <div className="space-y-3">
              {[
                { value: 'COD', label: '💵 Cash on Delivery' },
                { value: 'UPI', label: '📱 UPI Payment' },
                { value: 'CARD', label: '💳 Credit/Debit Card' },
              ].map(m => (
                <label key={m.value} className="flex items-center gap-3 cursor-pointer p-3 rounded-lg border-2 transition-colors hover:border-handloom-saffron"
                  style={{ borderColor: paymentMethod === m.value ? '#FF6B35' : '#e5e7eb' }}>
                  <input type="radio" name="payment" value={m.value} checked={paymentMethod === m.value}
                    onChange={() => setPaymentMethod(m.value)} className="accent-handloom-saffron" />
                  <span className="font-medium">{m.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="card p-6">
            <h2 className="font-semibold text-gray-900 text-lg mb-4">Order Summary</h2>
            <div className="space-y-2 text-sm text-gray-600 mb-4">
              <div className="flex justify-between"><span>Subtotal</span><span>₹{total.toLocaleString()}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span className="text-green-600">Free</span></div>
            </div>
            <div className="border-t pt-3 flex justify-between font-bold text-xl mb-6">
              <span>Total</span>
              <span className="text-handloom-saffron">₹{total.toLocaleString()}</span>
            </div>
            <button onClick={handlePlaceOrder} disabled={placing} className="btn-primary w-full py-3 text-base">
              {placing ? 'Placing Order...' : 'Place Order'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
