import { Router } from 'express'
import { generateOTP, storeOTP, verifyOTP, signToken } from '../middleware/auth.js'
import { findUserByPhone, createUser } from '../services/db.js'
import { sendSMS } from '../config/twilio.js'

const router = Router()

// POST /api/auth/send-otp
router.post('/send-otp', async (req, res, next) => {
  try {
    const { phone } = req.body
    if (!phone || !/^\+?[0-9]{10,13}$/.test(phone.replace(/\s/g, ''))) {
      return res.status(400).json({ error: 'Invalid phone number' })
    }
    const otp = generateOTP()
    storeOTP(phone, otp)
    await sendSMS(phone, `Your ShopLink OTP is: ${otp}. Valid for 5 minutes.`)
    res.json({ message: 'OTP sent', demo: process.env.NODE_ENV === 'development' ? otp : undefined })
  } catch (err) { next(err) }
})

// POST /api/auth/verify-otp
router.post('/verify-otp', async (req, res, next) => {
  try {
    const { phone, otp, userType, name, location, categories, category } = req.body
    if (!phone || !otp) return res.status(400).json({ error: 'Phone and OTP required' })

    if (!verifyOTP(phone, otp)) {
      return res.status(401).json({ error: 'Invalid or expired OTP' })
    }

    let user = findUserByPhone(phone)
    if (!user) {
      if (!userType || !name) return res.status(400).json({ error: 'New user must provide name and userType' })
      user = createUser({ phone, name, userType, location: location || '', categories: categories || [], category: category || '' })
    }

    const token = signToken({ uid: user.id, phone: user.phone, userType: user.userType })
    res.json({ token, user: { id: user.id, phone: user.phone, name: user.name, userType: user.userType, location: user.location, categories: user.categories, category: user.category } })
  } catch (err) { next(err) }
})

// POST /api/auth/logout  (stateless JWT — client just drops the token)
router.post('/logout', (req, res) => res.json({ message: 'Logged out' }))

export default router
