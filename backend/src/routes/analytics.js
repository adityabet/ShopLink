import { Router } from 'express'
import { authenticate, requireRole } from '../middleware/auth.js'
import { getOrdersByRetailer, getOrdersBySupplier } from '../services/db.js'

const router = Router()

// GET /api/analytics/retailer
router.get('/retailer', authenticate, requireRole('retailer'), (req, res) => {
  const orders = getOrdersByRetailer(req.user.uid)
  const paid = orders.filter(o => o.paymentStatus === 'paid')

  const totalSpent = paid.reduce((s, o) => s + o.total, 0)
  const totalOrders = paid.length
  const totalCommission = paid.reduce((s, o) => s + o.commission, 0)

  // Spend by month (last 6 months)
  const monthMap = {}
  paid.forEach(o => {
    const m = new Date(o.createdAt).toLocaleString('en-IN', { month: 'short' })
    monthMap[m] = (monthMap[m] || 0) + o.total
  })

  res.json({
    totalSpent,
    totalOrders,
    totalCommission,
    monthlySpend: Object.entries(monthMap).map(([month, spend]) => ({ month, spend })),
    timeSavedHours: totalOrders * 0.35, // ~21 min saved per order
    estimatedSavings: totalSpent * 0.09, // ~9% better pricing + less dead stock
  })
})

// GET /api/analytics/supplier
router.get('/supplier', authenticate, requireRole('supplier'), (req, res) => {
  const orders = getOrdersBySupplier(req.user.uid)
  const paid = orders.filter(o => o.paymentStatus === 'paid')

  const totalRevenue = paid.reduce((s, o) => s + o.total, 0)
  const totalCommission = paid.reduce((s, o) => s + o.commission, 0)
  const netRevenue = totalRevenue - totalCommission

  const monthMap = {}
  paid.forEach(o => {
    const m = new Date(o.createdAt).toLocaleString('en-IN', { month: 'short' })
    monthMap[m] = (monthMap[m] || 0) + o.total
  })

  res.json({
    totalRevenue,
    totalCommission,
    netRevenue,
    totalOrders: paid.length,
    monthlyRevenue: Object.entries(monthMap).map(([month, revenue]) => ({ month, revenue })),
    savingsVsSalesTeam: Math.max(0, 30000 - totalCommission), // typical sales team cost: ₹30K/month
  })
})

export default router
