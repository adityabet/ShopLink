import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { CATEGORIES } from '../../lib/mockData'
import { ArrowLeft, Package } from 'lucide-react'
import toast from 'react-hot-toast'

export default function AddProduct() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', price: '', stock: '', unit: 'piece', image: '', category: 'clothing' })
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.price || !form.stock) return toast.error('Fill all required fields')
    setSaving(true)
    await new Promise(r => setTimeout(r, 800))
    const products = JSON.parse(localStorage.getItem('supplier_products') || '[]')
    products.unshift({ ...form, id: `p_${Date.now()}`, price: Number(form.price), stock: Number(form.stock), supplierId: 'current' })
    localStorage.setItem('supplier_products', JSON.stringify(products))
    toast.success('Product added!')
    navigate('/supplier/products')
    setSaving(false)
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-4">
      <Link to="/supplier/products" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline mb-4">
        <ArrowLeft size={16} /> Back to Products
      </Link>

      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2 bg-orange-100 rounded-lg"><Package size={22} className="text-orange-600" /></div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Add New Product</h1>
            <p className="text-sm text-gray-500">Retailers will see this in search results</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product Name *</label>
            <input value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))}
              placeholder="e.g. White Cotton Shirt"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹) *</label>
              <input type="number" value={form.price} onChange={e => setForm(f => ({...f, price: e.target.value}))}
                placeholder="800"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:border-orange-400" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Stock *</label>
              <input type="number" value={form.stock} onChange={e => setForm(f => ({...f, stock: e.target.value}))}
                placeholder="500"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:border-orange-400" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Unit</label>
              <select value={form.unit} onChange={e => setForm(f => ({...f, unit: e.target.value}))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:border-orange-400 bg-white">
                {['piece', 'box', 'case', 'dozen', 'kg', 'litre', 'pack'].map(u => (
                  <option key={u} value={u}>{u}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select value={form.category} onChange={e => setForm(f => ({...f, category: e.target.value}))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:border-orange-400 bg-white">
                {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.icon} {c.label.split(' ')[0]}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product Image URL</label>
            <input value={form.image} onChange={e => setForm(f => ({...f, image: e.target.value}))}
              placeholder="https://..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:border-orange-400" />
            <p className="text-xs text-gray-400 mt-1">Paste an image URL or leave empty for placeholder</p>
          </div>

          {form.image && (
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <img src={form.image} alt="Preview" className="w-full h-32 object-cover"
                onError={e => { e.target.style.display = 'none' }} />
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={saving}
              className="flex-1 bg-orange-400 hover:bg-orange-500 text-black font-bold py-2.5 rounded-lg text-sm disabled:opacity-50">
              {saving ? 'Adding...' : '✅ Add Product'}
            </button>
            <Link to="/supplier/products" className="flex-1 text-center py-2.5 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
