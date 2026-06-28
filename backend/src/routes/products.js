import { Router } from 'express'
import { authenticate, requireRole } from '../middleware/auth.js'
import { getProducts, getProductById, createProduct, updateProduct, deleteProduct, getSupplierById } from '../services/db.js'

const router = Router()

// GET /api/products?supplierId=&category=&search=
router.get('/', (req, res) => {
  const { supplierId, category, search } = req.query
  const products = getProducts({ supplierId, category, search })
  res.json(products)
})

// GET /api/products/:id
router.get('/:id', (req, res) => {
  const product = getProductById(req.params.id)
  if (!product) return res.status(404).json({ error: 'Product not found' })
  res.json(product)
})

// POST /api/products  (supplier only)
router.post('/', authenticate, requireRole('supplier'), (req, res, next) => {
  try {
    const { name, price, stock, unit, image, category } = req.body
    if (!name || !price || !stock) return res.status(400).json({ error: 'name, price and stock are required' })

    const supplier = getSupplierById(req.user.uid)
    if (!supplier) return res.status(403).json({ error: 'Complete your supplier profile first' })

    const product = createProduct(req.user.uid, {
      name, price: Number(price), stock: Number(stock),
      unit: unit || 'piece', image: image || '', category: category || supplier.category,
    })
    res.status(201).json(product)
  } catch (err) { next(err) }
})

// PUT /api/products/:id  (supplier only, own products)
router.put('/:id', authenticate, requireRole('supplier'), (req, res, next) => {
  try {
    const product = getProductById(req.params.id)
    if (!product) return res.status(404).json({ error: 'Product not found' })
    if (product.supplierId !== req.user.uid) return res.status(403).json({ error: 'Not your product' })

    const allowed = ['name', 'price', 'stock', 'unit', 'image', 'category']
    const data = Object.fromEntries(allowed.filter(k => req.body[k] !== undefined).map(k => [k, req.body[k]]))
    res.json(updateProduct(req.params.id, data))
  } catch (err) { next(err) }
})

// DELETE /api/products/:id  (supplier only, own products)
router.delete('/:id', authenticate, requireRole('supplier'), (req, res, next) => {
  try {
    const product = getProductById(req.params.id)
    if (!product) return res.status(404).json({ error: 'Product not found' })
    if (product.supplierId !== req.user.uid) return res.status(403).json({ error: 'Not your product' })
    deleteProduct(req.params.id)
    res.json({ message: 'Product deleted' })
  } catch (err) { next(err) }
})

export default router
