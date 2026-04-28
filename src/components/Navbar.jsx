import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../store/slices/authSlice'
import { clearCartState } from '../store/slices/cartSlice'
import { ShoppingCart, Heart, User, LogOut, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const { isAuthenticated, user } = useSelector((s) => s.auth)
  const { count } = useSelector((s) => s.cart)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    dispatch(logout())
    dispatch(clearCartState())
    navigate('/login')
  }

  const getDashboardLink = () => {
    const routes = { ADMIN: '/admin/dashboard', ARTISAN: '/artisan/dashboard', BUYER: '/buyer/dashboard', MARKETING: '/marketing/dashboard' }
    return routes[user?.role] || '/'
  }

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl">🧵</span>
            <span className="font-display font-bold text-xl text-handloom-saffron">HandloomHub</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link to="/products" className="text-gray-700 hover:text-handloom-saffron font-medium transition-colors">Products</Link>
            {isAuthenticated && (
              <Link to={getDashboardLink()} className="text-gray-700 hover:text-handloom-saffron font-medium transition-colors">Dashboard</Link>
            )}
          </div>

          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <>
                {user?.role === 'BUYER' && (
                  <>
                    <Link to="/wishlist" className="relative p-2 text-gray-600 hover:text-handloom-saffron transition-colors">
                      <Heart size={22} />
                    </Link>
                    <Link to="/cart" className="relative p-2 text-gray-600 hover:text-handloom-saffron transition-colors">
                      <ShoppingCart size={22} />
                      {count > 0 && (
                        <span className="absolute -top-1 -right-1 bg-handloom-saffron text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{count}</span>
                      )}
                    </Link>
                  </>
                )}
                <Link to="/profile" className="flex items-center gap-2 text-gray-700 hover:text-handloom-saffron transition-colors">
                  <User size={20} />
                  <span className="text-sm font-medium">{user?.name}</span>
                </Link>
                <button onClick={handleLogout} className="flex items-center gap-1 text-gray-500 hover:text-red-500 transition-colors">
                  <LogOut size={18} />
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-outline text-sm py-1.5 px-4">Login</Link>
                <Link to="/register" className="btn-primary text-sm py-1.5 px-4">Register</Link>
              </>
            )}
          </div>

          <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden py-4 border-t space-y-3">
            <Link to="/products" className="block text-gray-700 hover:text-handloom-saffron py-2" onClick={() => setMenuOpen(false)}>Products</Link>
            {isAuthenticated ? (
              <>
                <Link to={getDashboardLink()} className="block text-gray-700 hover:text-handloom-saffron py-2" onClick={() => setMenuOpen(false)}>Dashboard</Link>
                <Link to="/profile" className="block text-gray-700 hover:text-handloom-saffron py-2" onClick={() => setMenuOpen(false)}>Profile</Link>
                <button onClick={handleLogout} className="block text-red-500 py-2">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="block text-gray-700 py-2" onClick={() => setMenuOpen(false)}>Login</Link>
                <Link to="/register" className="block text-gray-700 py-2" onClick={() => setMenuOpen(false)}>Register</Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
