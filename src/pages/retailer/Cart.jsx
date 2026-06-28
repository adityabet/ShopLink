import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../../contexts/CartContext'
import { useAuth } from '../../contexts/AuthContext'
import { formatCurrency, generateOrderId } from '../../utils/helpers'
import { Minus, Plus, Trash2, ShoppingCart, ArrowRight, ShieldCheck } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Cart() {
  const { items, removeFromCart, updateQty, clearCart, total } = useCart()
  const { profile } = useAuth()
  const navigate = useNavigate()
  const [placing, setPlacing] = useState(false)

  const commission = total * 0.02
  const gst = total * 0.18
  const grandTotal = total + gst

  const handleCheckout = async () => {
    setPlacing(true)
    // Simulate Razorpay demo payment
    await new Promise(r => setTimeout(r, 1500))
    const orderId = generateOrderId()

    // Store order in localStorage for demo
    const orders = JSON.parse(localStorage.getItem('shoplink_orders') || '[]')
    const newOrder = {
      id: `ord_${Date.now()}`,
      orderNumber: orderId,
      retailerId: 'current_user',
      items: items,
      total,
      commission,
      status: 'processing',
      paymentStatus: 'paid',
      createdAt: new Date().toISOString(),
    }
    orders.unshift(newOrder)
    localStorage.setItem('shoplink_orders', JSON.stringify(orders))
    clearCart()
    toast.success(`Order ${orderId} placed! 🎉`)
    navigate('/retailer/orders')
    setPlacing(false)
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <ShoppingCart size={64} className="text-gray-300 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-gray-700 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-6">Add products from suppliers to your cart</p>
        <Link to="/retailer/search" className="bg-orange-400 hover:bg-orange-500 text-black font-medium px-6 py-2.5 rounded-lg inline-flex items-center gap-2">
          <ShoppingCart size={18} /> Find Suppliers
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-4">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">Shopping Cart ({items.length} items)</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Cart items */}
        <div className="lg:col-span-2 space-y-3">
          {items.map(item => (
            <div key={item.id} className="bg-white border border-gray-200 rounded-lg p-4 flex gap-3">
              <img src={item.image} alt={item.name}
                className="w-20 h-20 object-cover rounded"
                onError={e => { e.target.src = 'https://via.placeholder.com/80?text=P' }} />
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-gray-900 text-sm mb-0.5">{item.name}</h3>
                <p className="text-xs text-gray-500 mb-2">by {item.supplierName}</p>
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center border border-gray-300 rounded">
                    <button onClick={() => updateQty(item.id, item.quantity - 1)} className="px-2.5 py-1 hover:bg-gray-100 text-gray-600"><Minus size={13} /></button>
                    <span className="px-3 py-1 text-sm font-medium">{item.quantity}</span>
                    <button onClick={() => updateQty(item.id, item.quantity + 1)} className="px-2.5 py-1 hover:bg-gray-100 text-gray-600"><Plus size={13} /></button>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-gray-900">{formatCurrency(item.price * item.quantity)}</span>
                    <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order summary */}
        <div className="space-y-3">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h2 className="font-bold text-gray-900 mb-3">Order Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({items.length} items)</span>
                <span>{formatCurrency(total)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>GST (18%)</span>
                <span>{formatCurrency(gst)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Platform Fee (2%)</span>
                <span className="text-green-600">Paid by supplier</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery</span>
                <span className="text-green-600">Negotiated with supplier</span>
              </div>
              <hr />
              <div className="flex justify-between font-bold text-gray-900 text-base">
                <span>Total</span>
                <span>{formatCurrency(grandTotal)}</span>
              </div>
            </div>

            <button onClick={handleCheckout} disabled={placing}
              className="w-full mt-4 bg-orange-400 hover:bg-orange-500 text-black font-bold py-3 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50 text-sm">
              {placing ? (
                <><span className="animate-spin">⏳</span> Processing Payment...</>
              ) : (
                <><ArrowRight size={18} /> Proceed to Pay {formatCurrency(grandTotal)}</>
              )}
            </button>

            <p className="text-xs text-gray-500 text-center mt-2">
              🔒 Secured by Razorpay (Demo Mode)
            </p>
          </div>

          {/* Trust */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <p className="text-xs font-medium text-green-800 flex items-center gap-1 mb-1">
              <ShieldCheck size={14} /> ShopLink Guarantee
            </p>
            <ul className="text-xs text-green-700 space-y-0.5">
              <li>✅ GST invoice on every order</li>
              <li>✅ No cash, no disputes</li>
              <li>✅ Supplier paid only after delivery</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
