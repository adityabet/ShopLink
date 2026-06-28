import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { formatCurrency } from '../../utils/helpers'
import { TrendingUp, TrendingDown, DollarSign, Package, Clock, Zap } from 'lucide-react'

const monthlySpend = [
  { month: 'Jan', spend: 280000, orders: 28 },
  { month: 'Feb', spend: 310000, orders: 32 },
  { month: 'Mar', spend: 290000, orders: 29 },
  { month: 'Apr', spend: 380000, orders: 38 },
  { month: 'May', spend: 420000, orders: 42 },
  { month: 'Jun', spend: 450000, orders: 45 },
]

const categoryData = [
  { name: 'Clothing', value: 250000, color: '#6366f1' },
  { name: 'Grocery', value: 200000, color: '#22c55e' },
]

const topProducts = [
  { name: 'White Shirts', sold: 200, profit: 80000, trend: 'up' },
  { name: 'Cadbury Boxes', sold: 500, profit: 50000, trend: 'up' },
  { name: 'Denim Jeans', sold: 150, profit: 37500, trend: 'up' },
  { name: 'Blue Shirts', sold: 120, profit: 30000, trend: 'down' },
  { name: 'Black Shirts', sold: 50, profit: 12500, trend: 'down' },
]

const supplierPerformance = [
  { name: 'Swargate Shirts', onTime: 98, orders: 18 },
  { name: 'Cadbury Distrib.', onTime: 95, orders: 15 },
  { name: 'Camp Fashion', onTime: 88, orders: 12 },
]

export default function Analytics() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-4">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Analytics Dashboard</h1>
      <p className="text-sm text-gray-500 mb-5">June 2024 — Your business at a glance</p>

      {/* KPI cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        {[
          { icon: <DollarSign size={18} className="text-green-600" />, label: 'Total Spent', value: '₹4.5L', change: '+12%', up: true, bg: 'bg-green-50' },
          { icon: <Package size={18} className="text-blue-600" />, label: 'Orders', value: '45', change: '+8%', up: true, bg: 'bg-blue-50' },
          { icon: <TrendingUp size={18} className="text-purple-600" />, label: 'Profit Margin', value: '30%', change: '+3%', up: true, bg: 'bg-purple-50' },
          { icon: <Clock size={18} className="text-orange-600" />, label: 'Time Saved', value: '16h', change: 'This month', up: true, bg: 'bg-orange-50' },
          { icon: <Zap size={18} className="text-yellow-600" />, label: 'Savings', value: '₹43K', change: 'vs manual', up: true, bg: 'bg-yellow-50' },
          { icon: <TrendingUp size={18} className="text-teal-600" />, label: 'Net Benefit', value: '₹34K', change: 'After fees', up: true, bg: 'bg-teal-50' },
        ].map((kpi, i) => (
          <div key={i} className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm">
            <div className={`inline-flex p-1.5 rounded-lg mb-2 ${kpi.bg}`}>{kpi.icon}</div>
            <p className="text-xl font-bold text-gray-900">{kpi.value}</p>
            <p className="text-xs font-medium text-gray-600">{kpi.label}</p>
            <p className={`text-xs mt-0.5 ${kpi.up ? 'text-green-600' : 'text-red-600'}`}>{kpi.change}</p>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {/* Spend chart */}
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
          <h2 className="font-bold text-gray-900 mb-1">Monthly Spending</h2>
          <p className="text-xs text-gray-500 mb-4">Total orders placed per month</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthlySpend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `₹${v/1000}K`} />
              <Tooltip formatter={v => formatCurrency(v)} />
              <Bar dataKey="spend" fill="#fb923c" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category breakdown */}
        <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
          <h2 className="font-bold text-gray-900 mb-1">By Category</h2>
          <p className="text-xs text-gray-500 mb-4">Spend distribution</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={80}
                dataKey="value" paddingAngle={3}>
                {categoryData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={v => formatCurrency(v)} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1 mt-2">
            {categoryData.map(c => (
              <div key={c.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full" style={{ background: c.color }} />
                  <span className="text-gray-600">{c.name}</span>
                </div>
                <span className="font-medium text-gray-900">{formatCurrency(c.value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Products & Suppliers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Top Products */}
        <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
          <h2 className="font-bold text-gray-900 mb-3">Top Products This Month</h2>
          <div className="space-y-3">
            {topProducts.map((p, i) => (
              <div key={p.name} className="flex items-center gap-3">
                <span className="w-6 h-6 flex items-center justify-center rounded-full bg-gray-100 text-xs font-bold text-gray-600">{i + 1}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900">{p.name}</span>
                    {p.trend === 'up' ? <TrendingUp size={14} className="text-green-500" /> : <TrendingDown size={14} className="text-red-400" />}
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{p.sold} units sold</span>
                    <span className="font-medium text-green-600">{formatCurrency(p.profit)} profit</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Supplier performance */}
        <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
          <h2 className="font-bold text-gray-900 mb-3">Supplier Performance</h2>
          <div className="space-y-3">
            {supplierPerformance.map(s => (
              <div key={s.name}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-900">{s.name}</span>
                  <span className={`text-xs font-bold ${s.onTime >= 95 ? 'text-green-600' : s.onTime >= 85 ? 'text-yellow-600' : 'text-red-600'}`}>
                    {s.onTime}% on-time
                  </span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className={`h-2 rounded-full ${s.onTime >= 95 ? 'bg-green-500' : s.onTime >= 85 ? 'bg-yellow-500' : 'bg-red-500'}`}
                    style={{ width: `${s.onTime}%` }} />
                </div>
                <p className="text-xs text-gray-400 mt-0.5">{s.orders} orders this month</p>
              </div>
            ))}
          </div>

          {/* Savings breakdown */}
          <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-sm font-bold text-green-800 mb-2">💰 Monthly Savings via ShopLink</p>
            {[
              { label: 'Time saved on calls', value: 8000 },
              { label: 'Better pricing (comparison)', value: 12000 },
              { label: 'Reduced dead stock', value: 8000 },
              { label: 'Reduced stockouts', value: 15000 },
            ].map(s => (
              <div key={s.label} className="flex justify-between text-xs text-green-700 mb-1">
                <span>✅ {s.label}</span>
                <span className="font-medium">{formatCurrency(s.value)}</span>
              </div>
            ))}
            <div className="border-t border-green-300 pt-1 mt-1 flex justify-between text-sm font-bold text-green-800">
              <span>Total Savings</span>
              <span>{formatCurrency(43000)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
