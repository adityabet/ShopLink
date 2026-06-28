import { useState, useEffect } from 'react'
import { MOCK_ORDERS } from '../../lib/mockData'
import { formatCurrency, formatDate } from '../../utils/helpers'
import OrderStatusBadge from '../../components/OrderStatusBadge'
import { Package, Search } from 'lucide-react'

const TABS = ['All', 'Processing', 'Shipped', 'Delivered', 'Cancelled']

export default function Orders() {
  const [tab, setTab] = useState('All')
  const [search, setSearch] = useState('')
  const [orders, setOrders] = useState([])

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('shoplink_orders') || '[]')
    setOrders([...stored, ...MOCK_ORDERS])
  }, [])

  const filtered = orders.filter(o => {
    if (tab !== 'All' && o.status !== tab.toLowerCase()) return false
    if (search && !o.orderNumber?.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  return (
    <div className="max-w-5xl mx-auto px-4 py-4">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">My Orders</h1>

      {/* Search */}
      <div className="relative mb-4">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input type="text" value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search orders by order number..."
          className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:border-orange-400 bg-white shadow-sm" />
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-white border border-gray-200 rounded-lg p-1 mb-4 overflow-x-auto scrollbar-hide shadow-sm">
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded text-sm font-medium whitespace-nowrap transition-colors ${
              tab === t ? 'bg-orange-400 text-black' : 'text-gray-600 hover:bg-gray-100'
            }`}>
            {t}
          </button>
        ))}
      </div>

      {/* Orders list */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <Package size={48} className="text-gray-300 mx-auto mb-3" />
          <h3 className="text-lg font-medium text-gray-700 mb-1">No orders found</h3>
          <p className="text-sm text-gray-500">Your orders will appear here</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(order => (
            <div key={order.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
              <div className="flex items-start justify-between gap-4 flex-wrap mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-gray-900">{order.orderNumber}</span>
                    <OrderStatusBadge status={order.status} />
                    {order.paymentStatus === 'paid' && (
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Paid</span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500">
                    {order.supplierName || (order.items && order.items[0]?.supplierName) || 'Multiple Suppliers'}
                  </p>
                  <p className="text-xs text-gray-400">{formatDate(order.createdAt)}</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-gray-900">{formatCurrency(order.total)}</p>
                  <p className="text-xs text-gray-500">
                    {order.products?.length || order.items?.length || 0} item(s)
                  </p>
                </div>
              </div>

              {/* Products preview */}
              <div className="flex gap-2 flex-wrap">
                {(order.products || order.items || []).map((item, i) => (
                  <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                    {item.name} × {item.quantity}
                  </span>
                ))}
              </div>

              {/* Timeline */}
              <div className="mt-3 pt-3 border-t border-gray-100">
                <div className="flex items-center gap-1">
                  {['pending', 'processing', 'packed', 'shipped', 'delivered'].map((s, i) => {
                    const statuses = ['pending', 'processing', 'packed', 'shipped', 'delivered']
                    const currentIdx = statuses.indexOf(order.status)
                    const isActive = i <= currentIdx
                    return (
                      <div key={s} className="flex items-center flex-1">
                        <div className={`w-3 h-3 rounded-full shrink-0 ${isActive ? 'bg-green-500' : 'bg-gray-300'}`} />
                        {i < 4 && <div className={`flex-1 h-0.5 ${i < currentIdx ? 'bg-green-500' : 'bg-gray-200'}`} />}
                      </div>
                    )
                  })}
                </div>
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>Ordered</span>
                  <span>Processing</span>
                  <span>Packed</span>
                  <span>Shipped</span>
                  <span>Delivered</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
