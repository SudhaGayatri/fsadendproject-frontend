export default function FilterSection({ filters, onChange, onApply, onReset }) {
  const categories = ['Sarees', 'Shawls', 'Kurtas', 'Dupattas', 'Stoles', 'Scarves', 'Bedsheets']
  const fabricTypes = ['Cotton', 'Silk', 'Wool', 'Linen', 'Jute', 'Khadi']
  const regions = ['Varanasi', 'Kanchipuram', 'Assam', 'Bengal', 'Rajasthan', 'Odisha', 'Kerala']

  return (
    <div className="bg-white rounded-xl shadow-md p-5 space-y-5">
      <h3 className="font-semibold text-gray-900 text-lg">Filters</h3>

      <div>
        <label className="text-sm font-medium text-gray-700 block mb-2">Category</label>
        <select className="input-field text-sm" value={filters.category || ''} onChange={(e) => onChange('category', e.target.value)}>
          <option value="">All Categories</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700 block mb-2">Fabric Type</label>
        <select className="input-field text-sm" value={filters.fabricType || ''} onChange={(e) => onChange('fabricType', e.target.value)}>
          <option value="">All Fabrics</option>
          {fabricTypes.map(f => <option key={f} value={f}>{f}</option>)}
        </select>
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700 block mb-2">Region</label>
        <select className="input-field text-sm" value={filters.origin || ''} onChange={(e) => onChange('origin', e.target.value)}>
          <option value="">All Regions</option>
          {regions.map(r => <option key={r} value={r}>{r}</option>)}
        </select>
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700 block mb-2">Price Range</label>
        <div className="flex gap-2">
          <input type="number" placeholder="Min" className="input-field text-sm" value={filters.minPrice || ''} onChange={(e) => onChange('minPrice', e.target.value)} />
          <input type="number" placeholder="Max" className="input-field text-sm" value={filters.maxPrice || ''} onChange={(e) => onChange('maxPrice', e.target.value)} />
        </div>
      </div>

      <div className="flex gap-2">
        <button onClick={onApply} className="btn-primary flex-1 text-sm py-2">Apply</button>
        <button onClick={onReset} className="btn-outline flex-1 text-sm py-2">Reset</button>
      </div>
    </div>
  )
}
