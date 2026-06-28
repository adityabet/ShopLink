import { Router } from 'express'
import crypto from 'crypto'
import { authenticate, requireRole } from '../middleware/auth.js'
import { razorpay, isDemoMode } from '../config/razorpay.js'
import { getOrderById, updateOrder } from '../services/db.js'
import { sendWhatsApp } from '../config/twilio.js'

const router = Router()

// POST /api/payments/initiate  — create Razorpay order
router.post('/initiate', authenticate, requireRole('retailer'), async (req, res, next) => {
  try {
    const { orderId } = req.body
    const order = getOrderById(orderId)
    if (!order) return res.status(404).json({ error: 'Order not found' })
    if (order.retailerId !== req.user.uid) return res.status(403).json({ error: 'Not your order' })
    if (order.paymentStatus === 'paid') return res.status(400).json({ error: 'Already paid' })

    const amountPaise = Math.round(order.total * 100)

    if (isDemoMode) {
      // Demo payment — skip Razorpay, return fake order
      return res.json({
        demo: true,
        razorpayOrderId: `demo_order_${Date.now()}`,
        amount: amountPaise,
        currency: 'INR',
        keyId: 'rzp_test_demo',
        orderNumber: order.orderNumber,
      })
    }

    const rpOrder = await razorpay.orders.create({
      amount: amountPaise,
      currency: 'INR',
      receipt: order.orderNumber,
      notes: { shoplink_order_id: orderId },
    })

    res.json({
      razorpayOrderId: rpOrder.id,
      amount: rpOrder.amount,
      currency: rpOrder.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
      orderNumber: order.orderNumber,
    })
  } catch (err) { next(err) }
})

// POST /api/payments/verify  — verify Razorpay signature and confirm payment
router.post('/verify', authenticate, requireRole('retailer'), async (req, res, next) => {
  try {
    const { orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body

    if (!isDemoMode) {
      const body = `${razorpayOrderId}|${razorpayPaymentId}`
      const expectedSig = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET).update(body).digest('hex')
      if (expectedSig !== razorpaySignature) {
        return res.status(400).json({ error: 'Payment signature mismatch' })
      }
    }

    const order = getOrderById(orderId)
    if (!order) return res.status(404).json({ error: 'Order not found' })

    const updated = updateOrder(orderId, {
      paymentStatus: 'paid',
      status: 'processing',
      razorpayOrderId,
      razorpayPaymentId,
      paidAt: new Date().toISOString(),
    })

    // Confirm payment to supplier
    await sendWhatsApp('+910000000000', `💰 Payment received for order ${order.orderNumber}! ₹${order.total.toLocaleString('en-IN')} confirmed. Please proceed with packing.`)

    res.json({ message: 'Payment verified', order: updated })
  } catch (err) { next(err) }
})

// GET /api/payments/history
router.get('/history', authenticate, (req, res) => {
  // In production: query Firestore for user's payment records
  res.json({ message: 'Payment history — connect Firestore for production' })
})

export default router
