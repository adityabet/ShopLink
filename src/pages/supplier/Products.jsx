import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MOCK_PRODUCTS } from '../../lib/mockData'
import { formatCurrency } from '../../utils/helpers'
import { Plus, Edit2, Trash2, Search, Package } from 'lucide-react'
import toast from 'react-hot-toast'

export default function SupplierProducts() {
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('supplier_products') || '[]')
    setProducts([...stored, ...MOCK_PRODUCTS.filter(p => p.supplierId === 's1')])
  }, [])

  const handleDelete = (id) => {
    if (!confirm('Delete this product?')) return
    setProducts(p => p.filter(prod => prod.id !== id))
    toast.success('Product deleted')
  }

  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="max-w-5xl mx-auto px-4 py-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-gray-900">My Products ({products.length})</h1>
        <Link to="/supplier/products/add"
          className="flex items-center gap-2 bg-orange-400 hover:bg-orange-500 text-black font-medium px-4 py-2 rounded-lg text-sm">
          <Plus size={16} /> Add Product
        </Link>
      </div>

      <div className="relative mb-4">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input type="text" value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search your products..."
          className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:border-orange-400 bg-white shadow-sm" />
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <Package size={48} className="text-gray-300 mx-auto mb-3" />
          <h3 className="text-lg font-medium text-gray-700 mb-1">No products yet</h3>
          <Link to="/supplier/products/add" className="text-sm text-blue-600 hover:underline">Add your first product</Link>
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 font-medium text-gray-700">Product</th>
                <th className="text-left px-4 py-3 font-medium text-gray-700">Price</th>
                <th className="text-left px-4 py-3 font-medium text-gray-700 hidden sm:table-cell">Stock</th>
                <th className="text-left px-4 py-3 font-medium text-gray-700 hidden md:table-cell">Unit</th>
                <th className="text-left px-4 py-3 font-medium text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(p => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={p.image} alt={p.name} className="w-10 h-10 object-cover rounded"
                        onError={e => { e.target.src = 'https://via.placeholder.com/40?text=P' }} />
                      <span className="font-medium text-gray-900">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-bold text-gray-900">{formatCurrency(p.price)}</td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    <span className={`font-medium ${p.stock < 50 ? 'text-red-600' : 'text-green-600'}`}>{p.stock}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{p.unit}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"><Edit2 size={15} /></button>
                      <button onClick={() => handleDelete(p.id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
