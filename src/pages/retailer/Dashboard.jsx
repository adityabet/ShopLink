import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { MOCK_SUPPLIERS, MOCK_ORDERS, CATEGORIES } from '../../lib/mockData'
import SupplierCard from '../../components/SupplierCard'
import { formatCurrency, formatDate } from '../../utils/helpers'
import OrderStatusBadge from '../../components/OrderStatusBadge'
import { TrendingUp, Package, ShoppingCart, Clock, ArrowRight, Search, Star } from 'lucide-react'

const BANNERS = [
  { bg: 'from-orange-500 to-yellow-400', title: 'Save Time, Save Money', sub: 'Compare 100+ suppliers in seconds', cta: 'Find Suppliers', link: '/retailer/search' },
  { bg: 'from-blue-600 to-purple-600', title: 'GST Invoice on Every Order', sub: 'Digital payments, zero disputes', cta: 'Place Order', link: '/retailer/search' },
  { bg: 'from-green-500 to-teal-500', title: 'Analytics Dashboard', sub: 'Know what sells, reduce dead stock', cta: 'View Analytics', link: '/retailer/analytics' },
]

export default function RetailerDashboard() {
  const { profile } = useAuth()
  const [bannerIdx, setBannerIdx] = useState(0)

  const myCategories = profile?.categories || []
  const featuredSuppliers = MOCK_SUPPLIERS.filter(s =>
    myCategories.includes(s.category) && s.featured
  ).slice(0, 4)
  const allMySuppliers = MOCK_SUPPLIERS.filter(s => myCategories.includes(s.category)).slice(0, 8)
  const recentOrders = MOCK_ORDERS.slice(0, 3)

  const banner = BANNERS[bannerIdx]

  return (
    <div className="max-w-7xl mx-auto px-4 py-4">
      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        {[
          { icon: <ShoppingCart size={20} className="text-orange-500" />, label: 'Total Orders', value: '45', sub: 'This month' },
          { icon: <TrendingUp size={20} className="text-green-500" />, label: 'Total Spent', value: '₹4.5L', sub: 'This month' },
          { icon: <Package size={20} className="text-blue-500" />, label: 'Active Suppliers', value: '12', sub: 'Connected' },
          { icon: <Clock size={20} className="text-purple-500" />, label: 'Time Saved', value: '16 hrs', sub: 'This month' },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 bg-gray-50 rounded-lg">{stat.icon}</div>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm font-medium text-gray-700">{stat.label}</p>
            <p className="text-xs text-gray-500">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Hero banner */}
      <div className={`bg-gradient-to-r ${banner.bg} rounded-xl p-6 mb-5 text-white relative overflow-hidden`}>
        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-1">{banner.title}</h2>
          <p className="text-white/90 mb-4">{banner.sub}</p>
          <Link to={banner.link} className="bg-white text-gray-900 font-semibold px-4 py-2 rounded-lg text-sm hover:bg-gray-100 inline-flex items-center gap-2">
            {banner.cta} <ArrowRight size={16} />
          </Link>
        </div>
        <div className="absolute right-6 top-1/2 -translate-y-1/2 flex gap-2">
          {BANNERS.map((_, i) => (
            <button key={i} onClick={() => setBannerIdx(i)}
              className={`w-2 h-2 rounded-full transition-all ${i === bannerIdx ? 'bg-white' : 'bg-white/40'}`} />
          ))}
        </div>
      </div>

      {/* Category chips */}
      <div className="flex gap-3 mb-5 overflow-x-auto pb-1 scrollbar-hide">
        {CATEGORIES.filter(c => myCategories.includes(c.id)).map(cat => (
          <Link key={cat.id} to={`/retailer/search?category=${cat.id}`}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap shrink-0 ${cat.color} hover:opacity-80 transition-opacity`}>
            <span>{cat.icon}</span> {cat.label}
          </Link>
        ))}
        <Link to="/retailer/search" className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap shrink-0 bg-gray-100 text-gray-700 hover:bg-gray-200">
          <Search size={14} /> All Suppliers
        </Link>
      </div>

      {/* Featured Suppliers */}
      {featuredSuppliers.length > 0 && (
        <section className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2"><Star size={18} className="text-orange-400" /> Featured Suppliers</h2>
            <Link to="/retailer/search" className="text-sm text-blue-600 hover:underline flex items-center gap-1">See all <ArrowRight size={14} /></Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {featuredSuppliers.map(s => <SupplierCard key={s.id} supplier={s} />)}
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* All Suppliers */}
        <section className="lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-gray-900">Suppliers for You</h2>
            <Link to="/retailer/search" className="text-sm text-blue-600 hover:underline flex items-center gap-1">See all <ArrowRight size={14} /></Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {allMySuppliers.map(s => <SupplierCard key={s.id} supplier={s} />)}
          </div>
        </section>

        {/* Recent Orders */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-gray-900">Recent Orders</h2>
            <Link to="/retailer/orders" className="text-sm text-blue-600 hover:underline flex items-center gap-1">See all <ArrowRight size={14} /></Link>
          </div>
          <div className="space-y-3">
            {recentOrders.map(order => (
              <div key={order.id} className="bg-white rounded-lg p-3 border border-gray-200 hover:shadow-sm transition-shadow">
                <div className="flex items-start justify-between mb-1">
                  <p className="text-sm font-medium text-gray-900">{order.orderNumber}</p>
                  <OrderStatusBadge status={order.status} />
                </div>
                <p className="text-xs text-gray-500 mb-1">{order.supplierName}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-gray-900">{formatCurrency(order.total)}</span>
                  <span className="text-xs text-gray-400">{formatDate(order.createdAt)}</span>
                </div>
              </div>
            ))}
            <Link to="/retailer/orders" className="block text-center text-sm text-blue-600 hover:underline py-2">
              View all orders →
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
