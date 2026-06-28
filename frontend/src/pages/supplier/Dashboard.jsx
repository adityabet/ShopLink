import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { MOCK_ORDERS, MOCK_PRODUCTS } from '../../lib/mockData'
import { formatCurrency, formatDate } from '../../utils/helpers'
import OrderStatusBadge from '../../components/OrderStatusBadge'
import { Package, TrendingUp, DollarSign, Star, ArrowRight, Plus, Bell } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const weeklyOrders = [
  { day: 'Mon', orders: 5, revenue: 85000 },
  { day: 'Tue', orders: 8, revenue: 120000 },
  { day: 'Wed', orders: 6, revenue: 95000 },
  { day: 'Thu', orders: 10, revenue: 175000 },
  { day: 'Fri', orders: 12, revenue: 210000 },
  { day: 'Sat', orders: 9, revenue: 145000 },
  { day: 'Sun', orders: 4, revenue: 65000 },
]

export default function SupplierDashboard() {
  const { profile } = useAuth()
  const myProducts = MOCK_PRODUCTS.filter(p => p.supplierId === 's1').slice(0, 3)
  const pendingOrders = MOCK_ORDERS.filter(o => o.status === 'processing')
  const recentOrders = MOCK_ORDERS.slice(0, 4)

  return (
    <div className="max-w-7xl mx-auto px-4 py-4">
      {/* Welcome banner */}
      <div className="bg-gradient-to-r from-[#131921] to-[#232f3e] text-white rounded-xl p-5 mb-5 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold mb-1">Welcome back, {profile?.name?.split(' ')[0]} 👋</h1>
          <p className="text-gray-300 text-sm">You have <span className="text-orange-400 font-bold">{pendingOrders.length} pending orders</span> to review</p>
        </div>
        <Link to="/supplier/orders" className="bg-orange-400 hover:bg-orange-500 text-black font-bold px-4 py-2 rounded-lg text-sm flex items-center gap-2">
          <Bell size={16} /> View Orders
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        {[
          { icon: <DollarSign size={20} className="text-green-600" />, label: 'Revenue Today', value: '₹85,000', change: '+12%', bg: 'bg-green-50' },
          { icon: <Package size={20} className="text-blue-600" />, label: 'Orders Today', value: '12', change: '+3 new', bg: 'bg-blue-50' },
          { icon: <TrendingUp size={20} className="text-purple-600" />, label: 'This Month', value: '₹8.5L', change: '+18%', bg: 'bg-purple-50' },
          { icon: <Star size={20} className="text-orange-500" />, label: 'Avg Rating', value: '4.8', change: '124 reviews', bg: 'bg-orange-50' },
        ].map((s, i) => (
          <div key={i} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
            <div className={`inline-flex p-2 rounded-lg mb-2 ${s.bg}`}>{s.icon}</div>
            <p className="text-2xl font-bold text-gray-900">{s.value}</p>
            <p className="text-sm font-medium text-gray-700">{s.label}</p>
            <p className="text-xs text-green-600 mt-0.5">{s.change}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue chart */}
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-gray-900">Weekly Revenue</h2>
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">This Week</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyOrders}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `₹${v/1000}K`} />
              <Tooltip formatter={v => formatCurrency(v)} />
              <Bar dataKey="revenue" fill="#131921" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Quick actions + pending */}
        <div className="space-y-3">
          <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-3">Quick Actions</h2>
            <div className="space-y-2">
              <Link to="/supplier/products/add" className="flex items-center gap-2 p-2.5 bg-orange-50 border border-orange-200 rounded-lg text-sm text-orange-700 hover:bg-orange-100">
                <Plus size={16} /> Add New Product
              </Link>
              <Link to="/supplier/orders" className="flex items-center gap-2 p-2.5 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-700 hover:bg-blue-100">
                <Package size={16} /> Manage Orders ({pendingOrders.length} pending)
              </Link>
              <Link to="/supplier/analytics" className="flex items-center gap-2 p-2.5 bg-green-50 border border-green-200 rounded-lg text-sm text-green-700 hover:bg-green-100">
                <TrendingUp size={16} /> View Analytics
              </Link>
            </div>
          </div>

          {/* Pending orders alert */}
          {pendingOrders.length > 0 && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <p className="text-sm font-bold text-yellow-800 mb-2">⚠️ {pendingOrders.length} Orders Need Action</p>
              {pendingOrders.map(o => (
                <div key={o.id} className="text-xs text-yellow-700 py-1 border-t border-yellow-200 flex justify-between">
                  <span>{o.orderNumber}</span>
                  <span>{formatCurrency(o.total)}</span>
                </div>
              ))}
              <Link to="/supplier/orders" className="mt-2 block text-xs text-yellow-800 font-medium hover:underline text-center">
                Review all →
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Recent orders */}
      <section className="mt-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-gray-900">Recent Orders</h2>
          <Link to="/supplier/orders" className="text-sm text-blue-600 hover:underline flex items-center gap-1">View all <ArrowRight size={14} /></Link>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 font-medium text-gray-700">Order</th>
                <th className="text-left px-4 py-3 font-medium text-gray-700 hidden sm:table-cell">Date</th>
                <th className="text-left px-4 py-3 font-medium text-gray-700 hidden md:table-cell">Products</th>
                <th className="text-left px-4 py-3 font-medium text-gray-700">Amount</th>
                <th className="text-left px-4 py-3 font-medium text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentOrders.map(order => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{order.orderNumber}</td>
                  <td className="px-4 py-3 text-gray-500 hidden sm:table-cell">{formatDate(order.createdAt)}</td>
                  <td className="px-4 py-3 text-gray-500 hidden md:table-cell">
                    {order.products?.[0]?.name}
                  </td>
                  <td className="px-4 py-3 font-bold text-gray-900">{formatCurrency(order.total)}</td>
                  <td className="px-4 py-3"><OrderStatusBadge status={order.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* My products preview */}
      <section className="mt-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-gray-900">My Products</h2>
          <Link to="/supplier/products" className="text-sm text-blue-600 hover:underline flex items-center gap-1">Manage <ArrowRight size={14} /></Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {myProducts.map(p => (
            <div key={p.id} className="bg-white border border-gray-200 rounded-lg p-3 hover:shadow-sm transition-shadow">
              <img src={p.image} alt={p.name} className="w-full h-24 object-cover rounded mb-2"
                onError={e => { e.target.src = 'https://via.placeholder.com/200?text=P' }} />
              <p className="text-sm font-medium text-gray-900 line-clamp-2">{p.name}</p>
              <p className="text-sm font-bold text-gray-900 mt-1">{formatCurrency(p.price)}</p>
              <p className="text-xs text-green-600">Stock: {p.stock}</p>
            </div>
          ))}
          <Link to="/supplier/products/add" className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center gap-2 p-4 hover:border-orange-400 hover:bg-orange-50 transition-colors group">
            <Plus size={24} className="text-gray-400 group-hover:text-orange-400" />
            <span className="text-xs text-gray-500 group-hover:text-orange-600">Add Product</span>
          </Link>
        </div>
      </section>
    </div>
  )
}
