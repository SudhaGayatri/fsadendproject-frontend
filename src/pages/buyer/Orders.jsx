import { useEffect, useState } from 'react'
import { orderService } from '../../services/services'
import { Package } from 'lucide-react'
import toast from 'react-hot-toast'

const STATUS_COLORS = {
  PENDING: 'bg-yellow-100 text-yellow-700',
  CONFIRMED: 'bg-blue-100 text-blue-700',
  SHIPPED: 'bg-purple-100 text-purple-700',
  DELIVERED: 'bg-green-100 text-green-700',
  CANCELLED: 'bg-red-100 text-red-700',
}

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(0)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    orderService.getMyOrders({ page, size: 10 })
      .then(res => { setOrders(res.data.data?.content || []); setTotal(res.data.data?.totalElements || 0) })
      .catch(() => toast.error('Failed to load orders'))
      .finally(() => setLoading(false))
  }, [page])

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-handloom-saffron" /></div>

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="font-display text-3xl font-bold text-gray-900 mb-6">My Orders</h1>

      {orders.length === 0 ? (
        <div className="text-center py-20">
          <Package size={64} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 text-lg">No orders yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order.id} className="card p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold text-gray-900">Order #{order.id}</p>
                  <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <span className={`badge ${STATUS_COLORS[order.orderStatus] || 'bg-gray-100 text-gray-700'}`}>
                  {order.orderStatus}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <img
                  src={order.product?.imageUrl ? `http://localhost:8080${order.product.imageUrl}` : 'https://placehold.co/60x60/FFF8E7/8B4513?text=H'}
                  alt={order.product?.productName}
                  className="w-14 h-14 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{order.product?.productName}</p>
                  <p className="text-sm text-gray-500">Qty: {order.quantity}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-handloom-saffron">₹{order.totalPrice?.toLocaleString()}</p>
                  <span className={`badge text-xs ${order.paymentStatus === 'PAID' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {order.paymentStatus}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
