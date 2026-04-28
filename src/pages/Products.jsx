import { useEffect, useState, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { productService } from '../services/services'
import ProductCard from '../components/ProductCard'
import SearchBar from '../components/SearchBar'
import FilterSection from '../components/FilterSection'
import { SlidersHorizontal, X } from 'lucide-react'

export default function Products() {
  const [searchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(0)
  const [loading, setLoading] = useState(true)
  const [keyword, setKeyword] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    fabricType: '',
    origin: '',
    minPrice: '',
    maxPrice: '',
  })
  const [activeFilters, setActiveFilters] = useState(false)
  const size = 12

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    try {
      let res
      if (keyword.trim()) {
        res = await productService.search(keyword, { page, size })
      } else if (activeFilters) {
        const params = {}
        Object.entries(filters).forEach(([k, v]) => { if (v) params[k] = v })
        res = await productService.filter({ ...params, page, size })
      } else {
        res = await productService.getAll({ page, size })
      }
      setProducts(res.data.data?.content || [])
      setTotal(res.data.data?.totalElements || 0)
    } catch {
      setProducts([])
    } finally {
      setLoading(false)
    }
  }, [keyword, filters, activeFilters, page])

  useEffect(() => { fetchProducts() }, [fetchProducts])

  const handleFilterChange = (key, value) => setFilters(prev => ({ ...prev, [key]: value }))
  const applyFilters = () => { setActiveFilters(true); setPage(0); setShowFilters(false) }
  const resetFilters = () => { setFilters({ category: '', fabricType: '', origin: '', minPrice: '', maxPrice: '' }); setActiveFilters(false); setPage(0) }

  const totalPages = Math.ceil(total / size)

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold text-gray-900 mb-2">Handloom Products</h1>
        <p className="text-gray-500">{total} products available</p>
      </div>

      <div className="flex gap-4 mb-6">
        <div className="flex-1">
          <SearchBar value={keyword} onChange={setKeyword} onSearch={() => { setPage(0); fetchProducts() }} />
        </div>
        <button onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 border border-gray-300 rounded-lg px-4 py-2.5 hover:border-handloom-saffron transition-colors text-sm font-medium">
          <SlidersHorizontal size={18} />
          Filters
          {activeFilters && <span className="w-2 h-2 bg-handloom-saffron rounded-full" />}
        </button>
      </div>

      <div className="flex gap-6">
        {showFilters && (
          <div className="w-64 flex-shrink-0">
            <FilterSection filters={filters} onChange={handleFilterChange} onApply={applyFilters} onReset={resetFilters} />
          </div>
        )}

        <div className="flex-1">
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => <div key={i} className="card h-72 animate-pulse bg-gray-100" />)}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-5xl mb-4">🧵</p>
              <p className="text-gray-500 text-lg">No products found</p>
              <button onClick={resetFilters} className="mt-4 text-handloom-saffron hover:underline flex items-center gap-1 mx-auto">
                <X size={16} /> Clear filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
              {totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-8">
                  <button disabled={page === 0} onClick={() => setPage(p => p - 1)}
                    className="px-4 py-2 border rounded-lg disabled:opacity-40 hover:border-handloom-saffron transition-colors text-sm">
                    Previous
                  </button>
                  <span className="px-4 py-2 text-sm text-gray-600">Page {page + 1} of {totalPages}</span>
                  <button disabled={page >= totalPages - 1} onClick={() => setPage(p => p + 1)}
                    className="px-4 py-2 border rounded-lg disabled:opacity-40 hover:border-handloom-saffron transition-colors text-sm">
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
