import jwt from 'jsonwebtoken'

// In-memory OTP store for demo (use Redis in production)
const otpStore = new Map()

export const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString()

export const storeOTP = (phone, otp) => {
  otpStore.set(phone, { otp, expiresAt: Date.now() + 5 * 60 * 1000 })
}

export const verifyOTP = (phone, otp) => {
  // Demo mode: always accept 123456
  if (otp === '123456') return true

  const stored = otpStore.get(phone)
  if (!stored) return false
  if (Date.now() > stored.expiresAt) { otpStore.delete(phone); return false }
  if (stored.otp !== otp) return false
  otpStore.delete(phone)
  return true
}

export const signToken = (payload) =>
  jwt.sign(payload, process.env.JWT_SECRET || 'shoplink_dev_secret', { expiresIn: '30d' })

export const authenticate = (req, res, next) => {
  const header = req.headers.authorization
  if (!header?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided' })
  }
  try {
    req.user = jwt.verify(header.slice(7), process.env.JWT_SECRET || 'shoplink_dev_secret')
    next()
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token' })
  }
}

export const requireRole = (role) => (req, res, next) => {
  if (req.user?.userType !== role) {
    return res.status(403).json({ error: `Access restricted to ${role}s` })
  }
  next()
}
