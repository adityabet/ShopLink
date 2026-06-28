import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { MOCK_SUPPLIERS } from '../../lib/mockData'
import { sendOTP as apiSendOTP, verifyOTP as apiVerifyOTP } from '../../lib/api'
import toast from 'react-hot-toast'
import { Phone, ArrowRight, ShieldCheck } from 'lucide-react'

const DEMO_ACCOUNTS = [
  { phone: '9876543210', type: 'retailer', name: 'Ramesh Kumar', location: 'Camp, Pune', categories: ['clothing', 'grocery'] },
  { phone: '9876543211', type: 'supplier', name: 'Swargate Shirt Company', location: 'Swargate, Pune', supplierId: 's1' },
]

export default function Login() {
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [step, setStep] = useState('phone') // 'phone' | 'otp'
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const sendOtp = async (e) => {
    e.preventDefault()
    if (phone.length !== 10) return toast.error('Enter valid 10-digit number')
    setLoading(true)
    try {
      await apiSendOTP(`+91${phone}`)
    } catch { /* backend may not be running in demo */ }
    setLoading(false)
    setStep('otp')
    toast.success('OTP sent! Use 123456 for demo')
  }

  const verifyOtp = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await apiVerifyOTP(`+91${phone}`, otp)
      const { token, user } = res.data
      const profile = { name: user.name, location: user.location, phone: user.phone, categories: user.categories, category: user.category }
      login({ phone: user.phone, uid: user.id }, user.userType, profile, token)
      toast.success(`Welcome back, ${user.name}!`)
      navigate(user.userType === 'retailer' ? '/retailer/dashboard' : '/supplier/dashboard')
      setLoading(false)
      return
    } catch { /* fall through to demo mode */ }

    // Demo fallback
    if (otp !== '123456') { setLoading(false); return toast.error('Invalid OTP. Use 123456 for demo') }
    const demo = DEMO_ACCOUNTS.find(a => a.phone === phone)
    if (demo) {
      let profile = { name: demo.name, location: demo.location, phone: demo.phone }
      if (demo.type === 'retailer') profile.categories = demo.categories
      if (demo.type === 'supplier') {
        const sup = MOCK_SUPPLIERS.find(s => s.id === demo.supplierId)
        profile = { ...profile, ...sup }
      }
      login({ phone: demo.phone, uid: `demo_${demo.phone}` }, demo.type, profile, null)
      toast.success(`Welcome back, ${demo.name}! (Demo mode)`)
      navigate(demo.type === 'retailer' ? '/retailer/dashboard' : '/supplier/dashboard')
    } else {
      toast.error('Account not found. Please register first.')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <Link to="/" className="mb-6 flex items-center gap-2">
        <div className="bg-orange-400 text-black font-bold text-2xl px-3 py-1 rounded">SL</div>
        <span className="text-2xl font-bold text-gray-800">ShopLink</span>
      </Link>

      <div className="bg-white rounded-lg border border-gray-300 p-6 w-full max-w-sm shadow-sm">
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">Sign In</h1>
        <p className="text-sm text-gray-600 mb-5">Access your ShopLink account</p>

        {step === 'phone' ? (
          <form onSubmit={sendOtp} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
              <div className="flex">
                <span className="flex items-center px-3 bg-gray-50 border border-r-0 border-gray-300 rounded-l-md text-sm text-gray-600">+91</span>
                <input
                  type="tel"
                  value={phone}
                  onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="Enter 10-digit number"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-r-md text-sm outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-400 hover:bg-orange-500 text-black font-medium py-2 px-4 rounded-md text-sm flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? 'Sending OTP...' : <><Phone size={16} /> Continue</>}
            </button>
          </form>
        ) : (
          <form onSubmit={verifyOtp} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Enter OTP</label>
              <input
                type="text"
                value={otp}
                onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="6-digit OTP"
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400 text-center text-lg tracking-widest"
                required
              />
              <p className="text-xs text-gray-500 mt-1">OTP sent to +91 {phone}</p>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded p-2 text-xs text-blue-700">
              <ShieldCheck size={14} className="inline mr-1" />
              Demo OTP: <strong>123456</strong>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-400 hover:bg-orange-500 text-black font-medium py-2 px-4 rounded-md text-sm flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? 'Verifying...' : <><ArrowRight size={16} /> Verify & Sign In</>}
            </button>
            <button type="button" onClick={() => setStep('phone')} className="w-full text-sm text-blue-600 hover:underline">
              Change number
            </button>
          </form>
        )}

        <hr className="my-4" />
        <p className="text-xs text-center text-gray-600">
          New to ShopLink?{' '}
          <Link to="/auth/register" className="text-blue-600 hover:underline font-medium">Create account</Link>
        </p>

        {/* Demo accounts */}
        <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded text-xs">
          <p className="font-medium text-amber-800 mb-2">Demo Accounts (OTP: 123456)</p>
          {DEMO_ACCOUNTS.map(a => (
            <button key={a.phone} onClick={() => { setPhone(a.phone); setStep('phone') }}
              className="block w-full text-left text-amber-700 hover:text-amber-900 py-0.5">
              📱 {a.phone} — {a.name} ({a.type})
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-xs text-gray-500 text-center max-w-sm">
        By continuing, you agree to ShopLink's Terms of Service and Privacy Policy.
      </p>
    </div>
  )
}
