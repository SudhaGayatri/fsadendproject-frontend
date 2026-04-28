import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { productService } from '../services/services'
import ProductCard from '../components/ProductCard'
import { ArrowRight, Globe, Award, Users, ShoppingBag } from 'lucide-react'

export default function Home() {
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    productService.getFeatured()
      .then(res => setFeatured(res.data.data?.content || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const stats = [
    { icon: <Users size={28} />, value: '5000+', label: 'Artisans', color: 'text-handloom-saffron' },
    { icon: <ShoppingBag size={28} />, value: '20,000+', label: 'Products', color: 'text-handloom-teal' },
    { icon: <Globe size={28} />, value: '50+', label: 'Countries', color: 'text-blue-500' },
    { icon: <Award size={28} />, value: '100%', label: 'Handmade', color: 'text-purple-500' },
  ]

  const categories = [
    { name: 'Sarees', emoji: '👘', desc: 'Traditional silk & cotton' },
    { name: 'Shawls', emoji: '🧣', desc: 'Kashmiri & Pashmina' },
    { name: 'Kurtas', emoji: '👕', desc: 'Handwoven cotton' },
    { name: 'Dupattas', emoji: '🎀', desc: 'Embroidered & printed' },
  ]

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-handloom-cream via-orange-50 to-amber-50 py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="badge bg-handloom-saffron/10 text-handloom-saffron text-sm px-4 py-1.5 mb-4 inline-block">🌍 Global Handloom Marketplace</span>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Discover Authentic<br />
            <span className="text-handloom-saffron">Handloom Fashion</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Connect with skilled artisans from across India. Every thread tells a story of tradition, craftsmanship, and culture.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products" className="btn-primary text-lg py-3 px-8 inline-flex items-center gap-2">
              Explore Products <ArrowRight size={20} />
            </Link>
            <Link to="/register" className="btn-outline text-lg py-3 px-8">Join as Artisan</Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <div className={`flex justify-center mb-2 ${s.color}`}>{s.icon}</div>
                <div className="text-3xl font-bold text-gray-900">{s.value}</div>
                <div className="text-gray-500 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-display text-3xl font-bold text-center text-gray-900 mb-10">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <Link key={cat.name} to={`/products?category=${cat.name}`}
                className="card p-6 text-center hover:border-handloom-saffron border-2 border-transparent transition-all group">
                <div className="text-5xl mb-3">{cat.emoji}</div>
                <h3 className="font-semibold text-gray-900 group-hover:text-handloom-saffron transition-colors">{cat.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{cat.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <h2 className="font-display text-3xl font-bold text-gray-900">Featured Products</h2>
            <Link to="/products" className="text-handloom-saffron hover:underline flex items-center gap-1 font-medium">
              View All <ArrowRight size={16} />
            </Link>
          </div>
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="card h-72 animate-pulse bg-gray-100" />
              ))}
            </div>
          ) : featured.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {featured.slice(0, 8).map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div className="text-center py-16 text-gray-500">
              <p className="text-lg">No featured products yet.</p>
              <Link to="/products" className="text-handloom-saffron hover:underline mt-2 inline-block">Browse all products</Link>
            </div>
          )}
        </div>
      </section>

      {/* Artisan Story */}
      <section className="py-16 bg-gradient-to-r from-handloom-teal to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold mb-4">Every Product Has a Story</h2>
          <p className="text-green-100 text-lg max-w-2xl mx-auto mb-8">
            Our artisans pour generations of knowledge into every weave. When you buy handloom, you support a family, preserve a tradition, and own a piece of living heritage.
          </p>
          <Link to="/register" className="bg-white text-handloom-teal font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors inline-block">
            Become an Artisan
          </Link>
        </div>
      </section>
    </div>
  )
}
