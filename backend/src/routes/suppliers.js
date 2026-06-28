import { Router } from 'express'
import { authenticate, requireRole } from '../middleware/auth.js'
import { getSupplierById, updateSupplier, createSupplier, getUserById } from '../services/db.js'

const router = Router()

// GET /api/suppliers/profile
router.get('/profile', authenticate, requireRole('supplier'), (req, res) => {
  const supplier = getSupplierById(req.user.uid)
  if (!supplier) return res.status(404).json({ error: 'Supplier profile not found' })
  res.json(supplier)
})

// POST /api/suppliers/setup  — create supplier profile on first login
router.post('/setup', authenticate, requireRole('supplier'), (req, res, next) => {
  try {
    const user = getUserById(req.user.uid)
    if (!user) return res.status(404).json({ error: 'User not found' })
    const { name, location, category, description, minOrder, deliveryDays, upiId, image } = req.body
    const supplier = createSupplier(req.user.uid, { name: name || user.name, location: location || user.location, category, description, minOrder: Number(minOrder) || 10, deliveryDays: Number(deliveryDays) || 3, upiId, image, phone: user.phone })
    res.status(201).json(supplier)
  } catch (err) { next(err) }
})

// PUT /api/suppliers/profile
router.put('/profile', authenticate, requireRole('supplier'), (req, res, next) => {
  try {
    const allowed = ['name', 'location', 'description', 'minOrder', 'deliveryDays', 'upiId', 'image']
    const data = Object.fromEntries(allowed.filter(k => req.body[k] !== undefined).map(k => [k, req.body[k]]))
    const updated = updateSupplier(req.user.uid, data)
    if (!updated) return res.status(404).json({ error: 'Supplier not found' })
    res.json(updated)
  } catch (err) { next(err) }
})

export default router
