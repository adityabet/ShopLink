import { Router } from 'express'
import { authenticate, requireRole } from '../middleware/auth.js'
import { getUserById, updateUser } from '../services/db.js'

const router = Router()

// GET /api/retailers/profile
router.get('/profile', authenticate, requireRole('retailer'), (req, res) => {
  const user = getUserById(req.user.uid)
  if (!user) return res.status(404).json({ error: 'User not found' })
  const { id, phone, name, location, categories, createdAt } = user
  res.json({ id, phone, name, location, categories, createdAt })
})

// PUT /api/retailers/profile
router.put('/profile', authenticate, requireRole('retailer'), (req, res, next) => {
  try {
    const { name, location, categories } = req.body
    const updated = updateUser(req.user.uid, { name, location, categories })
    res.json(updated)
  } catch (err) { next(err) }
})

export default router
