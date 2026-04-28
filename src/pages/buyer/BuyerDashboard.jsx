import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { orderService, wishlistService, cartService } from '../../services/services'
import DashboardCard from '../../components/DashboardCard'

export default function BuyerDashboard() {
  const { user } = useSelector((s) => s.auth)
  const [stats, setStats] = useState({ orders: 0, wishlist: 0, cart: 0 })

  useEffect(() => {
    Promise.all([
      orderService.getMyOrders({ page: 0, size: 1 }),
      wishlistService.get(),
      cartService.get(),
    ]).then(([o, w, c]) => {
      setStats({
        orders: o.data.data?.totalElements || 0,
        wishlist: w.data.data?.length || 0,
        cart: c.data.data?.length || 0,
      })
    }).catch(() => {})
  }, [])

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-gray-900">Welcome, {user?.name}! 👋</h1>
        <p className="text-gray-500 mt-1">Your shopping dashboard</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <DashboardCard title="Total Orders" value={stats.orders} icon="📦" color="orange" />
        <DashboardCard title="Wishlist Items" value={stats.wishlist} icon="❤️" color="purple" />
        <DashboardCard title="Cart Items" value={stats.cart} icon="🛒" color="blue" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            {[
              { to: '/products', label: '🛍️ Browse Products', desc: 'Discover handloom items' },
              { to: '/cart', label: '🛒 View Cart', desc: `${stats.cart} items in cart` },
              { to: '/wishlist', label: '❤️ My Wishlist', desc: `${stats.wishlist} saved items` },
              { to: '/orders', label: '📦 My Orders', desc: 'Track your orders' },
            ].map(item => (
              <Link key={item.to} to={item.to} className="flex items-center justify-between p-3 rounded-lg hover:bg-orange-50 transition-colors group">
                <div>
                  <p className="font-medium text-gray-900 group-hover:text-handloom-saffron">{item.label}</p>
                  <p className="text-xs text-gray-500">{item.desc}</p>
                </div>
                <span className="text-gray-400 group-hover:text-handloom-saffron">→</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Discover Handloom</h3>
          <div className="space-y-3">
            {['Sarees', 'Shawls', 'Kurtas', 'Dupattas'].map(cat => (
              <Link key={cat} to={`/products?category=${cat}`}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-orange-50 transition-colors group">
                <span className="font-medium text-gray-700 group-hover:text-handloom-saffron">{cat}</span>
                <span className="text-gray-400 group-hover:text-handloom-saffron">→</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
