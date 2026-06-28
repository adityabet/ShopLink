import Razorpay from 'razorpay'

// Demo mode when keys not set
const isDemoMode = !process.env.RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID.includes('xxxx')

let razorpay = null

if (!isDemoMode) {
  razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  })
} else {
  console.log('[Razorpay] Running in DEMO mode')
}

export { razorpay, isDemoMode }
