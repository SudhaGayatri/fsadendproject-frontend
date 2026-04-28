import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ShoppingCart, Heart, Star } from 'lucide-react'
import { cartService, wishlistService } from '../services/services'
import { setCart } from '../store/slices/cartSlice'
import toast from 'react-hot-toast'

export default function ProductCard({ product }) {
  const dispatch = useDispatch()
  const { user, isAuthenticated } = useSelector((s) => s.auth)

  const handleAddToCart = async (e) => {
    e.preventDefault()
    if (!isAuthenticated || user?.role !== 'BUYER') {
      toast.error('Please login as a buyer')
      return
    }
    try {
      await cartService.add({ productId: product.id, quantity: 1 })
      const res = await cartService.get()
      dispatch(setCart(res.data.data))
      toast.success('Added to cart!')
    } catch {
      toast.error('Failed to add to cart')
    }
  }

  const handleWishlist = async (e) => {
    e.preventDefault()
    if (!isAuthenticated || user?.role !== 'BUYER') {
      toast.error('Please login as a buyer')
      return
    }
    try {
      await wishlistService.add(product.id)
      toast.success('Added to wishlist!')
    } catch {
      toast.error('Already in wishlist')
    }
  }

  return (
    <Link to={`/products/${product.id}`} className="card group block overflow-hidden">
      <div className="relative overflow-hidden">
        <img
          src={product.imageUrl ? `http://localhost:8080${product.imageUrl}` : 'https://placehold.co/400x300/FFF8E7/8B4513?text=Handloom'}
          alt={product.productName}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.featured && (
          <span className="absolute top-2 left-2 badge bg-handloom-gold text-white">Featured</span>
        )}
        <button onClick={handleWishlist} className="absolute top-2 right-2 p-2 bg-white rounded-full shadow hover:text-red-500 transition-colors">
          <Heart size={16} />
        </button>
      </div>
      <div className="p-4">
        <p className="text-xs text-handloom-teal font-medium uppercase tracking-wide">{product.category}</p>
        <h3 className="font-semibold text-gray-900 mt-1 line-clamp-1">{product.productName}</h3>
        <p className="text-xs text-gray-500 mt-1">By {product.artisanName} • {product.origin}</p>
        {product.averageRating && (
          <div className="flex items-center gap-1 mt-1">
            <Star size={12} className="text-yellow-400 fill-yellow-400" />
            <span className="text-xs text-gray-600">{product.averageRating?.toFixed(1)}</span>
          </div>
        )}
        <div className="flex items-center justify-between mt-3">
          <span className="text-lg font-bold text-handloom-saffron">₹{product.price?.toLocaleString()}</span>
          <button
            onClick={handleAddToCart}
            className="flex items-center gap-1 bg-handloom-saffron text-white text-sm px-3 py-1.5 rounded-lg hover:bg-orange-600 transition-colors"
          >
            <ShoppingCart size={14} />
            Add
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-1">{product.fabricType}</p>
      </div>
    </Link>
  )
}
