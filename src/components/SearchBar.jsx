import { Search } from 'lucide-react'

export default function SearchBar({ value, onChange, onSearch, placeholder = 'Search handloom products...' }) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSearch?.() }} className="relative">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="input-field pl-10 pr-4"
      />
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
    </form>
  )
}
