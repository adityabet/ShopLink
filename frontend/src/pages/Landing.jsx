import { Link } from 'react-router-dom'
import { ArrowRight, Check, Star, Zap, BarChart2, Shield, Package, TrendingUp, Store, Truck } from 'lucide-react'

const FEATURES = [
  { icon: <Zap size={24} className="text-orange-500" />, title: 'Find Suppliers in Seconds', desc: 'Compare 100+ verified suppliers with live prices, ratings, and delivery times.' },
  { icon: <Shield size={24} className="text-green-500" />, title: 'Secure Digital Payments', desc: 'UPI/Razorpay payments. GST invoice on every order. No cash, no disputes.' },
  { icon: <BarChart2 size={24} className="text-blue-500" />, title: 'Smart Analytics', desc: 'Know your bestsellers, track margins, reduce dead stock with AI insights.' },
  { icon: <TrendingUp size={24} className="text-purple-500" />, title: 'Grow Your Network', desc: 'Network effects: more suppliers means more value for retailers and vice versa.' },
]

const TESTIMONIALS = [
  { name: 'Ramesh Kumar', role: 'Clothing Retailer, Pune', text: '"I used to spend 4 hours calling suppliers every week. Now I browse, compare, and order in 10 minutes. Saved ₹43,000 last month!"', rating: 5 },
  { name: 'Priya Sharma', role: 'Grocery Store Owner, Mumbai', text: '"Digital invoices for every order solved my GST nightmare. My accountant loves ShopLink!"', rating: 5 },
  { name: 'Sanjay Traders', role: 'Supplier, Swargate', text: '"Without ShopLink, I spent ₹30,000/month on a sales team. Now I pay 2% commission and get 3x more orders."', rating: 5 },
]

const STATS = [
  { value: '12M+', label: 'Retail Shops in India' },
  { value: '₹2000Cr', label: 'Total Addressable Market' },
  { value: '2%', label: 'Transparent Commission' },
  { value: '4 hrs', label: 'Saved per Retailer/Week' },
]

export default function Landing() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <header className="bg-[#131921] text-white px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-orange-400 text-black font-bold text-xl px-2 py-1 rounded">SL</div>
          <span className="font-bold text-xl">ShopLink</span>
          <span className="hidden sm:block text-xs text-gray-400 ml-2">B2B Marketplace</span>
        </div>
        <div className="flex gap-2">
          <Link to="/auth/login" className="text-sm text-gray-300 hover:text-white px-3 py-1.5">Sign In</Link>
          <Link to="/auth/register" className="text-sm bg-orange-400 hover:bg-orange-500 text-black font-bold px-4 py-1.5 rounded">
            Join Free
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#131921] via-[#1e2a3a] to-[#131921] text-white py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-orange-400/20 border border-orange-400/30 rounded-full px-4 py-1.5 text-orange-300 text-sm mb-6">
            <Zap size={14} /> India's B2B Marketplace for Retailers & Suppliers
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Connect. Order. Grow.<br />
            <span className="text-orange-400">All in One Platform</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-8">
            Retailers save 4+ hours/week. Suppliers get 3x more orders. Digital payments, GST invoices, and smart analytics — all built in.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10">
            <Link to="/auth/register" className="bg-orange-400 hover:bg-orange-500 text-black font-bold px-8 py-3.5 rounded-xl text-lg flex items-center justify-center gap-2">
              Get Started Free <ArrowRight size={20} />
            </Link>
            <Link to="/auth/login" className="border border-white/30 hover:border-white text-white px-8 py-3.5 rounded-xl text-lg flex items-center justify-center gap-2">
              See Demo
            </Link>
          </div>
          {/* Trust row */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
            <span className="flex items-center gap-1.5"><Check size={14} className="text-green-400" /> Free to join</span>
            <span className="flex items-center gap-1.5"><Check size={14} className="text-green-400" /> No monthly fees for retailers</span>
            <span className="flex items-center gap-1.5"><Check size={14} className="text-green-400" /> GST Invoice on every order</span>
            <span className="flex items-center gap-1.5"><Check size={14} className="text-green-400" /> 2% commission only</span>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-orange-400 py-10 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {STATS.map(s => (
            <div key={s.value}>
              <p className="text-3xl font-bold text-black">{s.value}</p>
              <p className="text-sm text-black/70 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* For Retailers & Suppliers */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-3">Built for Both Sides</h2>
          <p className="text-center text-gray-600 mb-10">ShopLink creates value for retailers AND suppliers equally</p>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Retailers */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-blue-100 rounded-xl"><Store size={24} className="text-blue-600" /></div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">For Retailers</h3>
                  <p className="text-sm text-gray-500">Free forever</p>
                </div>
              </div>
              {[
                'Search 100+ suppliers across all categories',
                'Compare prices & delivery times instantly',
                'Digital payments — no cash, no disputes',
                'Track all orders in one dashboard',
                'Analytics: know what sells, cut dead stock',
                'GST invoice automatically generated',
              ].map(f => (
                <div key={f} className="flex items-start gap-2 mb-2">
                  <Check size={16} className="text-green-500 mt-0.5 shrink-0" />
                  <p className="text-sm text-gray-700">{f}</p>
                </div>
              ))}
              <Link to="/auth/register" className="mt-4 block text-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-xl text-sm">
                Join as Retailer →
              </Link>
            </div>

            {/* Suppliers */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-orange-100 rounded-xl"><Truck size={24} className="text-orange-600" /></div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">For Suppliers</h3>
                  <p className="text-sm text-gray-500">2% commission only</p>
                </div>
              </div>
              {[
                'List products once — reach all retailers',
                'Only 2% commission (vs ₹30K sales team cost)',
                'Guaranteed digital payment on every order',
                'WhatsApp notifications for new orders',
                'Analytics: top products, top retailers',
                'Featured listings for more visibility',
              ].map(f => (
                <div key={f} className="flex items-start gap-2 mb-2">
                  <Check size={16} className="text-green-500 mt-0.5 shrink-0" />
                  <p className="text-sm text-gray-700">{f}</p>
                </div>
              ))}
              <Link to="/auth/register" className="mt-4 block text-center bg-orange-400 hover:bg-orange-500 text-black font-medium py-2.5 rounded-xl text-sm">
                Join as Supplier →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-3">Why ShopLink Wins</h2>
          <p className="text-center text-gray-600 mb-10">Every feature designed to solve real retail pain points</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map(f => (
              <div key={f.title} className="text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  {f.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">Real Stories</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {TESTIMONIALS.map(t => (
              <div key={t.name} className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
                <div className="flex mb-3">
                  {[1,2,3,4,5].map(s => <Star key={s} size={14} className="text-orange-400 fill-orange-400" />)}
                </div>
                <p className="text-sm text-gray-700 italic mb-4">{t.text}</p>
                <div>
                  <p className="font-bold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#131921] text-white py-16 px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Business?</h2>
        <p className="text-gray-300 mb-8 max-w-xl mx-auto">
          Join thousands of retailers and suppliers already using ShopLink. Free to start, no credit card required.
        </p>
        <Link to="/auth/register"
          className="bg-orange-400 hover:bg-orange-500 text-black font-bold px-8 py-4 rounded-xl text-lg inline-flex items-center gap-2">
          Start for Free <ArrowRight size={20} />
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-[#232f3e] text-gray-400 py-8 px-4">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-orange-400 text-black font-bold px-2 py-0.5 rounded text-sm">SL</div>
            <span className="text-white font-medium">ShopLink</span>
          </div>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Support</a>
          </div>
          <p className="text-xs">© 2024 ShopLink. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
