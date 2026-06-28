import { useState, useEffect } from 'react'
import { MOCK_ORDERS } from '../../lib/mockData'
import { formatCurrency, formatDate } from '../../utils/helpers'
import OrderStatusBadge from '../../components/OrderStatusBadge'
import { Package, Check, X, Truck } from 'lucide-react'
import toast from 'react-hot-toast'

const TABS = ['All', 'Pending', 'Processing', 'Shipped', 'Delivered']

export default function SupplierOrders() {
  const [tab, setTab] = useState('All')
  const [orders, setOrders] = useState([])

  useEffect(() => {
    setOrders(MOCK_ORDERS)
  }, [])

  const handleAction = async (orderId, newStatus, label) => {
    await new Promise(r => setTimeout(r, 500))
    setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o))
    toast.success(`Order ${label}!`)
    // Demo Twilio notification
    console.log(`[TWILIO DEMO] WhatsApp sent: Order ${orderId} status → ${newStatus}`)
  }

  const filtered = orders.filter(o => {
    if (tab === 'All') return true
    if (tab === 'Pending') return o.status === 'pending'
    return o.status === tab.toLowerCase()
  })

  return (
    <div className="max-w-5xl mx-auto px-4 py-4">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">Manage Orders</h1>

      {/* Tabs */}
      <div className="flex gap-1 bg-white border border-gray-200 rounded-lg p-1 mb-4 overflow-x-auto scrollbar-hide shadow-sm">
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded text-sm font-medium whitespace-nowrap transition-colors ${
              tab === t ? 'bg-[#131921] text-white' : 'text-gray-600 hover:bg-gray-100'
            }`}>
            {t}
            {t !== 'All' && (
              <span className="ml-1 text-xs bg-gray-200 text-gray-600 px-1.5 py-0.5 rounded-full">
                {orders.filter(o => t === 'Pending' ? o.status === 'pending' : o.status === t.toLowerCase()).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <Package size={48} className="text-gray-300 mx-auto mb-3" />
          <h3 className="text-lg font-medium text-gray-700">No orders in this category</h3>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map(order => (
            <div key={order.id} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
              <div className="flex items-start justify-between gap-4 mb-3 flex-wrap">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-gray-900">{order.orderNumber}</h3>
                    <OrderStatusBadge status={order.status} />
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                      {order.paymentStatus === 'paid' ? '💰 Paid' : '⏳ Unpaid'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">{formatDate(order.createdAt)}</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-gray-900">{formatCurrency(order.total)}</p>
                  <p className="text-xs text-gray-500">You get: {formatCurrency(order.total * 0.98)} (after 2% fee)</p>
                </div>
              </div>

              {/* Products */}
              <div className="bg-gray-50 rounded-lg p-3 mb-3">
                <p className="text-xs font-medium text-gray-500 mb-2">ORDER ITEMS</p>
                {order.products?.map((p, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-gray-700">{p.name} × {p.quantity}</span>
                    <span className="font-medium text-gray-900">{formatCurrency(p.price * p.quantity)}</span>
                  </div>
                ))}
              </div>

              {/* WhatsApp demo note */}
              <div className="bg-green-50 border border-green-200 rounded p-2 mb-3 text-xs text-green-700">
                📱 <strong>Twilio Demo:</strong> Order notification sent via WhatsApp to retailer
              </div>

              {/* Actions */}
              <div className="flex gap-2 flex-wrap">
                {order.status === 'pending' && (
                  <>
                    <button onClick={() => handleAction(order.id, 'processing', 'accepted')}
                      className="flex items-center gap-1.5 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm font-medium">
                      <Check size={16} /> Accept Order
                    </button>
                    <button onClick={() => handleAction(order.id, 'cancelled', 'declined')}
                      className="flex items-center gap-1.5 px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg text-sm font-medium">
                      <X size={16} /> Decline
                    </button>
                  </>
                )}
                {order.status === 'processing' && (
                  <button onClick={() => handleAction(order.id, 'packed', 'marked as packed')}
                    className="flex items-center gap-1.5 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg text-sm font-medium">
                    <Package size={16} /> Mark as Packed
                  </button>
                )}
                {order.status === 'packed' && (
                  <button onClick={() => handleAction(order.id, 'shipped', 'marked as shipped')}
                    className="flex items-center gap-1.5 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg text-sm font-medium">
                    <Truck size={16} /> Mark as Shipped
                  </button>
                )}
                {order.status === 'shipped' && (
                  <button onClick={() => handleAction(order.id, 'delivered', 'marked as delivered')}
                    className="flex items-center gap-1.5 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm font-medium">
                    <Check size={16} /> Mark as Delivered
                  </button>
                )}
                {(order.status === 'delivered' || order.status === 'cancelled') && (
                  <span className="text-xs text-gray-400 py-2">No further actions needed</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
