import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { CATEGORIES } from '../../lib/mockData'
import toast from 'react-hot-toast'
import { Store, Truck, ArrowRight, Check } from 'lucide-react'

export default function Register() {
  const [step, setStep] = useState(1) // 1: choose type, 2: details, 3: otp
  const [userType, setUserType] = useState('')
  const [form, setForm] = useState({ name: '', phone: '', location: '', categories: [], category: '' })
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleTypeSelect = (type) => {
    setUserType(type)
    setStep(2)
  }

  const handleDetailsSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.phone || !form.location) return toast.error('Fill all fields')
    if (form.phone.length !== 10) return toast.error('Enter valid phone number')
    if (userType === 'retailer' && form.categories.length === 0) return toast.error('Select at least one category')
    if (userType === 'supplier' && !form.category) return toast.error('Select your category')
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    setLoading(false)
    setStep(3)
    toast.success('OTP sent! Use 123456 for demo')
  }

  const handleOtpVerify = async (e) => {
    e.preventDefault()
    if (otp !== '123456') return toast.error('Invalid OTP. Use 123456')
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    const profile = userType === 'retailer'
      ? { name: form.name, phone: form.phone, location: form.location, categories: form.categories }
      : { name: form.name, phone: form.phone, location: form.location, category: form.category, rating: 0, reviews: 0, totalOrders: 0, verified: false }
    login({ phone: form.phone, uid: `user_${form.phone}_${Date.now()}` }, userType, profile)
    toast.success('Account created! Welcome to ShopLink 🎉')
    navigate(userType === 'retailer' ? '/retailer/dashboard' : '/supplier/dashboard')
    setLoading(false)
  }

  const toggleCategory = (catId) => {
    setForm(f => ({
      ...f,
      categories: f.categories.includes(catId)
        ? f.categories.filter(c => c !== catId)
        : [...f.categories, catId]
    }))
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <Link to="/" className="mb-6 flex items-center gap-2">
        <div className="bg-orange-400 text-black font-bold text-2xl px-3 py-1 rounded">SL</div>
        <span className="text-2xl font-bold text-gray-800">ShopLink</span>
      </Link>

      <div className="bg-white rounded-lg border border-gray-300 p-6 w-full max-w-md shadow-sm">
        {/* Progress */}
        <div className="flex items-center gap-2 mb-6">
          {[1,2,3].map(s => (
            <div key={s} className={`flex-1 h-1 rounded ${s <= step ? 'bg-orange-400' : 'bg-gray-200'}`} />
          ))}
        </div>

        {step === 1 && (
          <>
            <h1 className="text-xl font-semibold text-gray-900 mb-1">Join ShopLink</h1>
            <p className="text-sm text-gray-600 mb-5">Who are you?</p>
            <div className="grid grid-cols-2 gap-4">
              <button onClick={() => handleTypeSelect('retailer')}
                className="flex flex-col items-center gap-3 p-5 border-2 border-gray-200 hover:border-orange-400 rounded-lg transition-colors group">
                <Store size={40} className="text-gray-400 group-hover:text-orange-400" />
                <div className="text-center">
                  <p className="font-semibold text-gray-900">I'm a Retailer</p>
                  <p className="text-xs text-gray-500 mt-1">I buy products from suppliers</p>
                </div>
              </button>
              <button onClick={() => handleTypeSelect('supplier')}
                className="flex flex-col items-center gap-3 p-5 border-2 border-gray-200 hover:border-orange-400 rounded-lg transition-colors group">
                <Truck size={40} className="text-gray-400 group-hover:text-orange-400" />
                <div className="text-center">
                  <p className="font-semibold text-gray-900">I'm a Supplier</p>
                  <p className="text-xs text-gray-500 mt-1">I sell products to retailers</p>
                </div>
              </button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h1 className="text-xl font-semibold text-gray-900 mb-1">
              {userType === 'retailer' ? 'Retailer' : 'Supplier'} Details
            </h1>
            <p className="text-sm text-gray-600 mb-4">Fill in your business information</p>
            <form onSubmit={handleDetailsSubmit} className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {userType === 'retailer' ? 'Store Name' : 'Business Name'}
                </label>
                <input value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))}
                  placeholder={userType === 'retailer' ? "Ramesh's Store" : "ABC Traders"}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-orange-400" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
                <div className="flex">
                  <span className="flex items-center px-3 bg-gray-50 border border-r-0 border-gray-300 rounded-l-md text-sm text-gray-600">+91</span>
                  <input type="tel" value={form.phone}
                    onChange={e => setForm(f => ({...f, phone: e.target.value.replace(/\D/g,'').slice(0,10)}))}
                    placeholder="10-digit number"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-r-md text-sm outline-none focus:border-orange-400" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location / Area</label>
                <input value={form.location} onChange={e => setForm(f => ({...f, location: e.target.value}))}
                  placeholder="Camp, Pune"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-orange-400" />
              </div>

              {userType === 'retailer' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Your Business Categories</label>
                  <div className="grid grid-cols-2 gap-2">
                    {CATEGORIES.map(cat => (
                      <button key={cat.id} type="button" onClick={() => toggleCategory(cat.id)}
                        className={`flex items-center gap-2 p-2 border rounded-md text-xs transition-colors ${
                          form.categories.includes(cat.id)
                            ? 'border-orange-400 bg-orange-50 text-orange-700'
                            : 'border-gray-200 hover:border-gray-300 text-gray-700'
                        }`}>
                        <span>{cat.icon}</span>
                        <span>{cat.label.split(' ')[0]}</span>
                        {form.categories.includes(cat.id) && <Check size={12} className="ml-auto text-orange-500" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {userType === 'supplier' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Your Business Category</label>
                  <div className="grid grid-cols-2 gap-2">
                    {CATEGORIES.map(cat => (
                      <button key={cat.id} type="button" onClick={() => setForm(f => ({...f, category: cat.id}))}
                        className={`flex items-center gap-2 p-2 border rounded-md text-xs transition-colors ${
                          form.category === cat.id
                            ? 'border-orange-400 bg-orange-50 text-orange-700'
                            : 'border-gray-200 hover:border-gray-300 text-gray-700'
                        }`}>
                        <span>{cat.icon}</span>
                        <span>{cat.label.split(' ')[0]}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <button type="submit" disabled={loading}
                className="w-full bg-orange-400 hover:bg-orange-500 text-black font-medium py-2 rounded-md text-sm flex items-center justify-center gap-2 disabled:opacity-50 mt-2">
                {loading ? 'Processing...' : <><ArrowRight size={16} /> Continue</>}
              </button>
              <button type="button" onClick={() => setStep(1)} className="w-full text-sm text-gray-500 hover:underline">Back</button>
            </form>
          </>
        )}

        {step === 3 && (
          <>
            <h1 className="text-xl font-semibold text-gray-900 mb-1">Verify OTP</h1>
            <p className="text-sm text-gray-600 mb-5">Sent to +91 {form.phone}</p>
            <form onSubmit={handleOtpVerify} className="space-y-4">
              <input type="text" value={otp} onChange={e => setOtp(e.target.value.replace(/\D/g,'').slice(0,6))}
                placeholder="Enter 6-digit OTP"
                className="w-full px-3 py-3 border border-gray-300 rounded-md text-center text-xl tracking-widest outline-none focus:border-orange-400" />
              <div className="bg-blue-50 border border-blue-200 rounded p-2 text-xs text-blue-700 text-center">
                Demo OTP: <strong>123456</strong>
              </div>
              <button type="submit" disabled={loading}
                className="w-full bg-orange-400 hover:bg-orange-500 text-black font-medium py-2 rounded-md text-sm flex items-center justify-center gap-2 disabled:opacity-50">
                {loading ? 'Creating account...' : 'Create Account 🚀'}
              </button>
            </form>
          </>
        )}

        {step < 3 && (
          <>
            <hr className="my-4" />
            <p className="text-xs text-center text-gray-600">
              Already have an account?{' '}
              <Link to="/auth/login" className="text-blue-600 hover:underline font-medium">Sign In</Link>
            </p>
          </>
        )}
      </div>
    </div>
  )
}
