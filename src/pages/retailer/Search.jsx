import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { MOCK_SUPPLIERS, CATEGORIES } from '../../lib/mockData'
import SupplierCard from '../../components/SupplierCard'
import { Search, SlidersHorizontal, X } from 'lucide-react'

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '')
  const [sortBy, setSortBy] = useState('rating')
  const [showFilters, setShowFilters] = useState(false)

  const filtered = useMemo(() => {
    let list = [...MOCK_SUPPLIERS]
    if (query) {
      const q = query.toLowerCase()
      list = list.filter(s => s.name.toLowerCase().includes(q) || s.location.toLowerCase().includes(q))
    }
    if (selectedCategory) list = list.filter(s => s.category === selectedCategory)
    if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating)
    if (sortBy === 'delivery') list.sort((a, b) => a.deliveryDays - b.deliveryDays)
    if (sortBy === 'orders') list.sort((a, b) => b.totalOrders - a.totalOrders)
    return list
  }, [query, selectedCategory, sortBy])

  const handleSearch = (e) => {
    e.preventDefault()
    setSearchParams(q => { q.set('q', query); return q })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-4">
      {/* Search bar */}
      <form onSubmit={handleSearch} className="flex gap-2 mb-4">
        <div className="flex flex-1 bg-white border border-gray-300 rounded-lg overflow-hidden shadow-sm">
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search suppliers by name, location, product..."
            className="flex-1 px-4 py-2.5 text-sm outline-none"
          />
          {query && <button type="button" onClick={() => setQuery('')} className="px-2 text-gray-400 hover:text-gray-600"><X size={16} /></button>}
          <button type="submit" className="bg-orange-400 hover:bg-orange-500 px-4 flex items-center">
            <Search size={18} className="text-black" />
          </button>
        </div>
        <button type="button" onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm hover:bg-gray-50 shadow-sm">
          <SlidersHorizontal size={16} /> Filters
        </button>
      </form>

      {/* Category tabs */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-1 scrollbar-hide">
        <button onClick={() => setSelectedCategory('')}
          className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${!selectedCategory ? 'bg-orange-400 text-black' : 'bg-white text-gray-700 border border-gray-200 hover:border-gray-300'}`}>
          All
        </button>
        {CATEGORIES.map(cat => (
          <button key={cat.id} onClick={() => setSelectedCategory(cat.id === selectedCategory ? '' : cat.id)}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${selectedCategory === cat.id ? 'bg-orange-400 text-black' : 'bg-white text-gray-700 border border-gray-200 hover:border-gray-300'}`}>
            {cat.icon} {cat.label.split(' ')[0]}
          </button>
        ))}
      </div>

      {/* Sort + results count */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-600">
          {filtered.length} supplier{filtered.length !== 1 ? 's' : ''} found
          {query && <> for "<strong>{query}</strong>"</>}
        </p>
        <select value={sortBy} onChange={e => setSortBy(e.target.value)}
          className="text-sm border border-gray-200 rounded px-2 py-1 outline-none bg-white">
          <option value="rating">Sort: Top Rated</option>
          <option value="delivery">Sort: Fastest Delivery</option>
          <option value="orders">Sort: Most Orders</option>
        </select>
      </div>

      {/* Results */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {filtered.map(s => <SupplierCard key={s.id} supplier={s} />)}
        </div>
      ) : (
        <div className="text-center py-16">
          <Search size={48} className="text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-700 mb-2">No suppliers found</h3>
          <p className="text-sm text-gray-500">Try different keywords or categories</p>
          <button onClick={() => { setQuery(''); setSelectedCategory('') }}
            className="mt-4 text-sm text-blue-600 hover:underline">Clear filters</button>
        </div>
      )}
    </div>
  )
}
