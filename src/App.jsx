import { Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/buyer/Cart'
import Wishlist from './pages/buyer/Wishlist'
import Checkout from './pages/buyer/Checkout'
import Orders from './pages/buyer/Orders'
import BuyerDashboard from './pages/buyer/BuyerDashboard'
import AdminDashboard from './pages/admin/AdminDashboard'
import ManageUsers from './pages/admin/ManageUsers'
import ManageProducts from './pages/admin/ManageProducts'
import ArtisanDashboard from './pages/artisan/ArtisanDashboard'
import AddProduct from './pages/artisan/AddProduct'
import ArtisanOrders from './pages/artisan/ArtisanOrders'
import MarketingDashboard from './pages/marketing/MarketingDashboard'
import Campaigns from './pages/marketing/Campaigns'
import Profile from './pages/Profile'

const ProtectedRoute = ({ children, roles }) => {
  const { isAuthenticated, user } = useSelector((s) => s.auth)
  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user?.role)) return <Navigate to="/" replace />
  return children
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />

          {/* Buyer Routes */}
          <Route path="/cart" element={<ProtectedRoute roles={['BUYER']}><Cart /></ProtectedRoute>} />
          <Route path="/wishlist" element={<ProtectedRoute roles={['BUYER']}><Wishlist /></ProtectedRoute>} />
          <Route path="/checkout" element={<ProtectedRoute roles={['BUYER']}><Checkout /></ProtectedRoute>} />
          <Route path="/orders" element={<ProtectedRoute roles={['BUYER']}><Orders /></ProtectedRoute>} />
          <Route path="/buyer/dashboard" element={<ProtectedRoute roles={['BUYER']}><BuyerDashboard /></ProtectedRoute>} />

          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<ProtectedRoute roles={['ADMIN']}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute roles={['ADMIN']}><ManageUsers /></ProtectedRoute>} />
          <Route path="/admin/products" element={<ProtectedRoute roles={['ADMIN']}><ManageProducts /></ProtectedRoute>} />

          {/* Artisan Routes */}
          <Route path="/artisan/dashboard" element={<ProtectedRoute roles={['ARTISAN']}><ArtisanDashboard /></ProtectedRoute>} />
          <Route path="/artisan/products/add" element={<ProtectedRoute roles={['ARTISAN']}><AddProduct /></ProtectedRoute>} />
          <Route path="/artisan/orders" element={<ProtectedRoute roles={['ARTISAN']}><ArtisanOrders /></ProtectedRoute>} />

          {/* Marketing Routes */}
          <Route path="/marketing/dashboard" element={<ProtectedRoute roles={['MARKETING']}><MarketingDashboard /></ProtectedRoute>} />
          <Route path="/marketing/campaigns" element={<ProtectedRoute roles={['MARKETING']}><Campaigns /></ProtectedRoute>} />

          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
