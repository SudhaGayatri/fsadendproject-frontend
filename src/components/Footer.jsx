import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">🧵</span>
            <span className="font-display font-bold text-xl text-handloom-saffron">HandloomHub</span>
          </div>
          <p className="text-sm text-gray-400">Promoting handloom fashion products to global buyers. Connecting artisans with the world.</p>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-handloom-saffron transition-colors">Home</Link></li>
            <li><Link to="/products" className="hover:text-handloom-saffron transition-colors">Products</Link></li>
            <li><Link to="/register" className="hover:text-handloom-saffron transition-colors">Join as Artisan</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3">Categories</h4>
          <ul className="space-y-2 text-sm">
            {['Sarees', 'Shawls', 'Kurtas', 'Dupattas', 'Stoles'].map(c => (
              <li key={c}><Link to={`/products?category=${c}`} className="hover:text-handloom-saffron transition-colors">{c}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3">Contact</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>📧 support@handloomhub.com</li>
            <li>📞 +91 98765 43210</li>
            <li>🌍 Global Marketplace</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 py-4 text-center text-sm text-gray-500">
        © 2024 HandloomHub - HandlooM FashioN. All rights reserved.
      </div>
    </footer>
  )
}
