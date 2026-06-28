import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useCart } from '../contexts/CartContext'
import { ShoppingCart, Bell, ChevronDown, Store, Package, BarChart2, LogOut, Menu, X, Search } from 'lucide-react'

export default function Navbar() {
  const { user, userType, profile, logout } = useAuth()
  const { count } = useCart()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [search, setSearch] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    if (search.trim()) {
      navigate(`/retailer/search?q=${encodeURIComponent(search)}`)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="bg-[#131921] text-white sticky top-0 z-50">
      {/* Main navbar */}
      <div className="flex items-center gap-2 px-4 py-2">
        {/* Logo */}
        <Link to={userType === 'supplier' ? '/supplier/dashboard' : userType === 'retailer' ? '/retailer/dashboard' : '/'} className="flex items-center gap-1 shrink-0">
          <div className="bg-orange-400 text-black font-bold text-xl px-2 py-1 rounded">SL</div>
          <span className="text-white font-bold text-lg hidden sm:block">ShopLink</span>
        </Link>

        {/* Deliver to */}
        {profile?.location && (
          <div className="hidden lg:flex flex-col text-xs ml-2 shrink-0">
            <span className="text-gray-300">Deliver to</span>
            <span className="font-bold text-white">{profile.location}</span>
          </div>
        )}

        {/* Search bar */}
        {userType === 'retailer' && (
          <form onSubmit={handleSearch} className="flex flex-1 mx-2">
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search suppliers, products..."
              className="flex-1 px-3 py-2 text-black text-sm rounded-l-md outline-none w-full"
            />
            <button type="submit" className="bg-orange-400 hover:bg-orange-500 px-3 py-2 rounded-r-md flex items-center">
              <Search size={18} className="text-black" />
            </button>
          </form>
        )}
        {userType !== 'retailer' && <div className="flex-1" />}

        {/* Right section */}
        <div className="flex items-center gap-1 shrink-0">
          {user ? (
            <>
              <div className="hidden md:flex flex-col text-xs px-2 cursor-pointer hover:border hover:border-white rounded p-1">
                <span className="text-gray-300">Hello, {profile?.name?.split(' ')[0] || 'User'}</span>
                <span className="font-bold flex items-center gap-1">
                  Account <ChevronDown size={12} />
                </span>
              </div>

              {userType === 'retailer' && (
                <>
                  <Link to="/retailer/orders" className="hidden md:flex flex-col text-xs px-2 hover:border hover:border-white rounded p-1">
                    <span className="text-gray-300">Returns</span>
                    <span className="font-bold">& Orders</span>
                  </Link>
                  <Link to="/retailer/cart" className="relative px-2 hover:border hover:border-white rounded p-1 flex items-center gap-1">
                    <div className="relative">
                      <ShoppingCart size={26} />
                      {count > 0 && (
                        <span className="absolute -top-2 -right-1 bg-orange-400 text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                          {count > 9 ? '9+' : count}
                        </span>
                      )}
                    </div>
                    <span className="font-bold text-sm hidden sm:block">Cart</span>
                  </Link>
                </>
              )}

              <button onClick={handleLogout} className="hidden md:flex items-center gap-1 text-xs px-2 hover:border hover:border-white rounded p-1">
                <LogOut size={16} />
                <span>Sign out</span>
              </button>

              <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
                {menuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </>
          ) : (
            <div className="flex gap-2">
              <Link to="/auth/login" className="text-sm hover:border hover:border-white rounded px-3 py-1">Sign In</Link>
              <Link to="/auth/register" className="text-sm bg-orange-400 hover:bg-orange-500 text-black font-bold rounded px-3 py-1">Join Free</Link>
            </div>
          )}
        </div>
      </div>

      {/* Sub navbar */}
      <nav className="bg-[#232f3e] px-4 py-1 flex items-center gap-4 text-sm overflow-x-auto scrollbar-hide">
        <button className="flex items-center gap-1 hover:border hover:border-white rounded px-1 py-0.5 whitespace-nowrap shrink-0">
          <Menu size={16} /> All
        </button>
        {userType === 'retailer' && (
          <>
            <Link to="/retailer/dashboard" className="hover:border hover:border-white rounded px-1 py-0.5 whitespace-nowrap shrink-0">Dashboard</Link>
            <Link to="/retailer/search" className="hover:border hover:border-white rounded px-1 py-0.5 whitespace-nowrap shrink-0">Find Suppliers</Link>
            <Link to="/retailer/orders" className="hover:border hover:border-white rounded px-1 py-0.5 whitespace-nowrap shrink-0">My Orders</Link>
            <Link to="/retailer/analytics" className="hover:border hover:border-white rounded px-1 py-0.5 whitespace-nowrap shrink-0">Analytics</Link>
          </>
        )}
        {userType === 'supplier' && (
          <>
            <Link to="/supplier/dashboard" className="hover:border hover:border-white rounded px-1 py-0.5 whitespace-nowrap shrink-0">Dashboard</Link>
            <Link to="/supplier/products" className="hover:border hover:border-white rounded px-1 py-0.5 whitespace-nowrap shrink-0">My Products</Link>
            <Link to="/supplier/orders" className="hover:border hover:border-white rounded px-1 py-0.5 whitespace-nowrap shrink-0">Orders</Link>
            <Link to="/supplier/analytics" className="hover:border hover:border-white rounded px-1 py-0.5 whitespace-nowrap shrink-0">Analytics</Link>
          </>
        )}
        <span className="text-orange-400 ml-auto whitespace-nowrap shrink-0">🛡️ ShopLink Guarantee</span>
      </nav>

      {/* Mobile menu */}
      {menuOpen && user && (
        <div className="md:hidden bg-[#232f3e] border-t border-gray-600 p-4 flex flex-col gap-3">
          {userType === 'retailer' && (
            <>
              <Link to="/retailer/dashboard" onClick={() => setMenuOpen(false)} className="flex items-center gap-2"><Store size={16} /> Dashboard</Link>
              <Link to="/retailer/orders" onClick={() => setMenuOpen(false)} className="flex items-center gap-2"><Package size={16} /> Orders</Link>
              <Link to="/retailer/analytics" onClick={() => setMenuOpen(false)} className="flex items-center gap-2"><BarChart2 size={16} /> Analytics</Link>
            </>
          )}
          {userType === 'supplier' && (
            <>
              <Link to="/supplier/dashboard" onClick={() => setMenuOpen(false)} className="flex items-center gap-2"><Store size={16} /> Dashboard</Link>
              <Link to="/supplier/orders" onClick={() => setMenuOpen(false)} className="flex items-center gap-2"><Package size={16} /> Orders</Link>
            </>
          )}
          <button onClick={handleLogout} className="flex items-center gap-2 text-red-400"><LogOut size={16} /> Sign Out</button>
        </div>
      )}
    </header>
  )
}
