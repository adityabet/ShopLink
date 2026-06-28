import { useParams, Link } from 'react-router-dom'
import { MOCK_SUPPLIERS, MOCK_PRODUCTS } from '../../lib/mockData'
import ProductCard from '../../components/ProductCard'
import { Star, MapPin, Clock, Package, BadgeCheck, Phone, ArrowLeft, ShieldCheck } from 'lucide-react'

export default function SupplierDetail() {
  const { id } = useParams()
  const supplier = MOCK_SUPPLIERS.find(s => s.id === id)
  const products = MOCK_PRODUCTS.filter(p => p.supplierId === id)

  if (!supplier) return (
    <div className="max-w-4xl mx-auto px-4 py-16 text-center">
      <h2 className="text-xl font-bold text-gray-700">Supplier not found</h2>
      <Link to="/retailer/search" className="text-blue-600 hover:underline mt-2 inline-block">← Back to search</Link>
    </div>
  )

  return (
    <div className="max-w-5xl mx-auto px-4 py-4">
      <Link to="/retailer/search" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline mb-4">
        <ArrowLeft size={16} /> Back to suppliers
      </Link>

      {/* Supplier header */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-4 shadow-sm">
        <img src={supplier.image} alt={supplier.name} className="w-full h-48 object-cover" />
        <div className="p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-xl font-bold text-gray-900">{supplier.name}</h1>
                {supplier.verified && <BadgeCheck size={20} className="text-blue-500 shrink-0" />}
                {supplier.featured && <span className="text-xs bg-orange-100 text-orange-700 font-medium px-2 py-0.5 rounded-full">Featured</span>}
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600 flex-wrap">
                <span className="flex items-center gap-1"><MapPin size={14} /> {supplier.location}</span>
                <span className="flex items-center gap-1"><Clock size={14} /> {supplier.deliveryDays}-day delivery</span>
                <span className="flex items-center gap-1"><Package size={14} /> Min {supplier.minOrder} pcs</span>
              </div>
            </div>
            <div className="text-center bg-green-50 border border-green-200 rounded-lg p-3 shrink-0">
              <div className="flex items-center gap-1 justify-center">
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={14} className={s <= Math.floor(supplier.rating) ? 'text-orange-400 fill-orange-400' : 'text-gray-300'} />
                ))}
              </div>
              <p className="text-lg font-bold text-gray-900">{supplier.rating}</p>
              <p className="text-xs text-gray-500">{supplier.reviews} reviews</p>
            </div>
          </div>

          <p className="text-sm text-gray-600 mt-3 mb-4">{supplier.description}</p>

          <div className="grid grid-cols-3 gap-4 py-3 border-t border-gray-100">
            <div className="text-center">
              <p className="text-lg font-bold text-gray-900">{supplier.totalOrders}+</p>
              <p className="text-xs text-gray-500">Total Orders</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-gray-900">{supplier.rating}/5</p>
              <p className="text-xs text-gray-500">Avg Rating</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-gray-900">{supplier.deliveryDays}d</p>
              <p className="text-xs text-gray-500">Avg Delivery</p>
            </div>
          </div>
        </div>
      </div>

      {/* Trust badges */}
      <div className="flex gap-3 mb-5 overflow-x-auto scrollbar-hide">
        {[
          { icon: <ShieldCheck size={16} className="text-green-600" />, text: 'GST Invoice' },
          { icon: <BadgeCheck size={16} className="text-blue-500" />, text: 'Verified Supplier' },
          { icon: '🔒', text: 'Secure Payment' },
          { icon: '↩️', text: 'Easy Returns' },
        ].map((b, i) => (
          <div key={i} className="flex items-center gap-1.5 text-xs text-gray-600 bg-white border border-gray-200 rounded-full px-3 py-1.5 whitespace-nowrap shrink-0">
            {typeof b.icon === 'string' ? b.icon : b.icon} {b.text}
          </div>
        ))}
      </div>

      {/* Products */}
      <section>
        <h2 className="text-lg font-bold text-gray-900 mb-3">Products ({products.length})</h2>
        {products.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {products.map(p => <ProductCard key={p.id} product={p} supplier={supplier} />)}
          </div>
        ) : (
          <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
            <p className="text-gray-500">No products listed yet</p>
          </div>
        )}
      </section>
    </div>
  )
}
