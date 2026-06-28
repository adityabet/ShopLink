import { useState } from 'react'
import { useCart } from '../contexts/CartContext'
import { ShoppingCart, Plus, Minus, Check } from 'lucide-react'
import { formatCurrency } from '../utils/helpers'
import toast from 'react-hot-toast'

export default function ProductCard({ product, supplier }) {
  const { addToCart } = useCart()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addToCart(product, supplier, qty)
    setAdded(true)
    toast.success(`${product.name} added to cart`)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-32 object-cover rounded mb-2"
        onError={e => { e.target.src = 'https://via.placeholder.com/200x150?text=Product' }}
      />
      <h4 className="text-sm font-medium text-gray-900 line-clamp-2 mb-1">{product.name}</h4>
      <p className="text-xs text-gray-500 mb-1">{product.unit}</p>
      <div className="flex items-center justify-between mb-2">
        <span className="text-lg font-bold text-gray-900">{formatCurrency(product.price)}</span>
        <span className="text-xs text-green-600 font-medium">In stock: {product.stock}</span>
      </div>
      <div className="flex items-center gap-2 mb-2">
        <div className="flex items-center border border-gray-300 rounded">
          <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-2 py-1 hover:bg-gray-100"><Minus size={12} /></button>
          <span className="px-3 py-1 text-sm font-medium">{qty}</span>
          <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} className="px-2 py-1 hover:bg-gray-100"><Plus size={12} /></button>
        </div>
        <span className="text-xs text-gray-500">{formatCurrency(product.price * qty)}</span>
      </div>
      <button
        onClick={handleAdd}
        className={`w-full py-1.5 rounded text-sm font-medium flex items-center justify-center gap-1.5 transition-colors ${
          added ? 'bg-green-500 text-white' : 'bg-orange-400 hover:bg-orange-500 text-black'
        }`}
      >
        {added ? <><Check size={14} /> Added!</> : <><ShoppingCart size={14} /> Add to Cart</>}
      </button>
    </div>
  )
}
