import { Router } from 'express'
import { getSuppliers, getProducts } from '../services/db.js'

const router = Router()

// GET /api/search/suppliers?q=&category=&sortBy=
router.get('/suppliers', (req, res) => {
  const { q, category, sortBy = 'rating', featured } = req.query
  let suppliers = getSuppliers({ category, search: q, featured: featured === 'true' })

  if (sortBy === 'rating') suppliers.sort((a, b) => b.rating - a.rating)
  else if (sortBy === 'delivery') suppliers.sort((a, b) => a.deliveryDays - b.deliveryDays)
  else if (sortBy === 'orders') suppliers.sort((a, b) => b.totalOrders - a.totalOrders)

  res.json(suppliers)
})

// GET /api/search/products?q=&category=&supplierId=
router.get('/products', (req, res) => {
  const { q, category, supplierId } = req.query
  const products = getProducts({ category, search: q, supplierId })
  res.json(products)
})

export default router
