import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { productService, cartService, wishlistService, reviewService } from '../services/services'
import { setCart } from '../store/slices/cartSlice'
import ReviewSection from '../components/ReviewSection'
import { ShoppingCart, Heart, MapPin, Layers, Package, ArrowLeft } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { isAuthenticated, user } = useSelector((s) => s.auth)
  const [product, setProduct] = useState(null)
  const [reviews, setReviews] = useState([])
  const [qty, setQty] = useState(1)
  const [loading, setLoading] = useState(true)

  const fetchProduct = async () => {
    try {
      const [pRes, rRes] = await Promise.all([
        productService.getById(id),
        reviewService.getByProduct(id),
      ])
      setProduct(pRes.data.data)
      setReviews(rRes.data.data || [])
    } catch {
      toast.error('Product not found')
      navigate('/products')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchProduct() }, [id])

  const handleAddToCart = async () => {
    if (!isAuthenticated || user?.role !== 'BUYER') { toast.error('Please login as a buyer'); return }
    try {
      await cartService.add({ productId: product.id, quantity: qty })
      const res = await cartService.get()
      dispatch(setCart(res.data.data))
      toast.success('Added to cart!')
    } catch { toast.error('Failed to add to cart') }
  }

  const handleWishlist = async () => {
    if (!isAuthenticated || user?.role !== 'BUYER') { toast.error('Please login as a buyer'); return }
    try {
      await wishlistService.add(product.id)
      toast.success('Added to wishlist!')
    } catch { toast.error('Already in wishlist') }
  }

  if (loading) return <div className="flex justify-center items-center min-h-96"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-handloom-saffron" /></div>
  if (!product) return null

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-handloom-saffron mb-6 transition-colors">
        <ArrowLeft size={18} /> Back to Products
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <img
            src={product.imageUrl ? `http://localhost:8080${product.imageUrl}` : 'https://placehold.co/600x500/FFF8E7/8B4513?text=Handloom'}
            alt={product.productName}
            className="w-full h-96 object-cover"
          />
        </div>

        <div className="space-y-5">
          <div>
            <span className="badge bg-handloom-teal/10 text-handloom-teal">{product.category}</span>
            <h1 className="font-display text-3xl font-bold text-gray-900 mt-2">{product.productName}</h1>
            <p className="text-gray-500 mt-1">By <span className="font-medium text-handloom-teal">{product.artisanName}</span></p>
          </div>

          <div className="text-4xl font-bold text-handloom-saffron">₹{product.price?.toLocaleString()}</div>

          <p className="text-gray-600 leading-relaxed">{product.description}</p>

          <div className="grid grid-cols-2 gap-4 bg-gray-50 rounded-xl p-4">
            <div className="flex items-center gap-2 text-sm">
              <MapPin size={16} className="text-handloom-saffron" />
              <div><p className="text-gray-500">Origin</p><p className="font-medium">{product.origin || 'N/A'}</p></div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Layers size={16} className="text-handloom-saffron" />
              <div><p className="text-gray-500">Fabric</p><p className="font-medium">{product.fabricType || 'N/A'}</p></div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Package size={16} className="text-handloom-saffron" />
              <div><p className="text-gray-500">Stock</p><p className="font-medium">{product.stock} units</p></div>
            </div>
          </div>

          {product.handmadeDetails && (
            <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
              <p className="text-sm font-medium text-amber-800 mb-1">✋ Handmade Process</p>
              <p className="text-sm text-amber-700">{product.handmadeDetails}</p>
            </div>
          )}

          <div className="flex items-center gap-4">
            <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-3 py-2 hover:bg-gray-100 transition-colors">−</button>
              <span className="px-4 py-2 font-medium">{qty}</span>
              <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} className="px-3 py-2 hover:bg-gray-100 transition-colors">+</button>
            </div>
            <button onClick={handleAddToCart} className="btn-primary flex items-center gap-2 flex-1 justify-center">
              <ShoppingCart size={18} /> Add to Cart
            </button>
            <button onClick={handleWishlist} className="p-3 border-2 border-gray-200 rounded-lg hover:border-red-400 hover:text-red-500 transition-colors">
              <Heart size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="border-t pt-10">
        <ReviewSection productId={product.id} reviews={reviews} onReviewAdded={fetchProduct} />
      </div>
    </div>
  )
}
