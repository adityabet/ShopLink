import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { formatCurrency } from '../../utils/helpers'
import { TrendingUp, DollarSign, Package, Star } from 'lucide-react'

const monthlyData = [
  { month: 'Jan', revenue: 420000, orders: 42 },
  { month: 'Feb', revenue: 510000, orders: 51 },
  { month: 'Mar', revenue: 480000, orders: 48 },
  { month: 'Apr', revenue: 620000, orders: 62 },
  { month: 'May', revenue: 750000, orders: 75 },
  { month: 'Jun', revenue: 850000, orders: 85 },
]

const topRetailers = [
  { name: "Ramesh's Store", orders: 18, revenue: 320000 },
  { name: "Priya Enterprises", orders: 15, revenue: 280000 },
  { name: "Suresh Traders", orders: 12, revenue: 210000 },
  { name: "Mehta Store", orders: 8, revenue: 145000 },
]

export default function SupplierAnalytics() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-4">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Supplier Analytics</h1>
      <p className="text-sm text-gray-500 mb-5">Your business performance on ShopLink</p>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        {[
          { icon: <DollarSign size={20} className="text-green-600" />, label: 'Total Revenue', value: '₹48.5L', change: '+18% this month', bg: 'bg-green-50' },
          { icon: <Package size={20} className="text-blue-600" />, label: 'Total Orders', value: '363', change: '85 this month', bg: 'bg-blue-50' },
          { icon: <Star size={20} className="text-orange-500" />, label: 'Avg Rating', value: '4.8', change: '124 reviews', bg: 'bg-orange-50' },
          { icon: <TrendingUp size={20} className="text-purple-600" />, label: 'Commission Paid', value: '₹97K', change: 'vs ₹1.8L sales team', bg: 'bg-purple-50' },
        ].map((s, i) => (
          <div key={i} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
            <div className={`inline-flex p-2 rounded-lg mb-2 ${s.bg}`}>{s.icon}</div>
            <p className="text-2xl font-bold text-gray-900">{s.value}</p>
            <p className="text-sm font-medium text-gray-700">{s.label}</p>
            <p className="text-xs text-green-600 mt-0.5">{s.change}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-5">
        <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
          <h2 className="font-bold text-gray-900 mb-4">Monthly Revenue</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `₹${v/1000}K`} />
              <Tooltip formatter={v => formatCurrency(v)} />
              <Bar dataKey="revenue" fill="#131921" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
          <h2 className="font-bold text-gray-900 mb-4">Orders Growth</h2>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line type="monotone" dataKey="orders" stroke="#fb923c" strokeWidth={2} dot={{ fill: '#fb923c' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ROI Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
          <h2 className="font-bold text-gray-900 mb-3">Top Retailers</h2>
          <div className="space-y-3">
            {topRetailers.map((r, i) => (
              <div key={r.name} className="flex items-center gap-3">
                <span className="w-7 h-7 flex items-center justify-center rounded-full bg-gray-100 text-xs font-bold text-gray-600 shrink-0">
                  {i + 1}
                </span>
                <div className="flex-1">
                  <div className="flex justify-between mb-0.5">
                    <span className="text-sm font-medium text-gray-900">{r.name}</span>
                    <span className="text-sm font-bold text-gray-900">{formatCurrency(r.revenue)}</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1.5">
                    <div className="bg-orange-400 h-1.5 rounded-full" style={{ width: `${(r.revenue / topRetailers[0].revenue) * 100}%` }} />
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">{r.orders} orders</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
          <h2 className="font-bold text-gray-900 mb-3">ShopLink vs Traditional Sales</h2>
          <div className="space-y-3">
            {[
              { label: 'Traditional Sales Team Cost', value: '₹1,80,000/mo', bad: true },
              { label: 'ShopLink Commission (2%)', value: '₹97,000/mo', bad: false },
              { label: 'Monthly Savings', value: '₹83,000', savings: true },
            ].map(r => (
              <div key={r.label} className={`flex justify-between p-3 rounded-lg ${r.savings ? 'bg-green-50 border border-green-200' : 'bg-gray-50'}`}>
                <span className={`text-sm ${r.savings ? 'font-bold text-green-800' : 'text-gray-700'}`}>{r.label}</span>
                <span className={`text-sm font-bold ${r.savings ? 'text-green-700' : r.bad ? 'text-red-600' : 'text-blue-600'}`}>{r.value}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-700">
            💡 You save <strong>₹83,000/month</strong> by using ShopLink instead of a dedicated sales team.
          </div>
        </div>
      </div>
    </div>
  )
}
