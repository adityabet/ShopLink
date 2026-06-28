import { Link } from 'react-router-dom'
import { Star, MapPin, Clock, Package, BadgeCheck } from 'lucide-react'

export default function SupplierCard({ supplier }) {
  return (
    <Link to={`/retailer/supplier/${supplier.id}`} className="block bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-all hover:border-orange-300 overflow-hidden group">
      <div className="relative">
        <img
          src={supplier.image}
          alt={supplier.name}
          className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {supplier.featured && (
          <span className="absolute top-2 left-2 bg-orange-400 text-black text-xs font-bold px-2 py-0.5 rounded">
            ⭐ Featured
          </span>
        )}
        {supplier.verified && (
          <span className="absolute top-2 right-2 bg-white rounded-full p-1">
            <BadgeCheck size={16} className="text-blue-500" />
          </span>
        )}
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-sm text-gray-900 line-clamp-2 mb-1">{supplier.name}</h3>
        <div className="flex items-center gap-1 mb-1">
          <div className="flex">
            {[1,2,3,4,5].map(s => (
              <Star key={s} size={12} className={s <= Math.floor(supplier.rating) ? 'text-orange-400 fill-orange-400' : 'text-gray-300'} />
            ))}
          </div>
          <span className="text-xs text-blue-600">({supplier.reviews})</span>
        </div>
        <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
          <MapPin size={11} /> {supplier.location}
        </div>
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span className="flex items-center gap-1"><Clock size={11} /> {supplier.deliveryDays}d delivery</span>
          <span className="flex items-center gap-1"><Package size={11} /> Min {supplier.minOrder} pcs</span>
        </div>
      </div>
    </Link>
  )
}
