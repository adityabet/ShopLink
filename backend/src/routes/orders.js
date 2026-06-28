import { Router } from 'express'
import { authenticate, requireRole } from '../middleware/auth.js'
import { createOrder, getOrderById, getOrdersByRetailer, getOrdersBySupplier, updateOrder, getProductById, getSupplierById, getUserById } from '../services/db.js'
import { sendWhatsApp } from '../config/twilio.js'

const router = Router()

// POST /api/orders  (retailer places order)
router.post('/', authenticate, requireRole('retailer'), async (req, res, next) => {
  try {
    const { supplierId, items } = req.body
    if (!supplierId || !items?.length) return res.status(400).json({ error: 'supplierId and items required' })

    const supplier = getSupplierById(supplierId)
    if (!supplier) return res.status(404).json({ error: 'Supplier not found' })

    // Validate items and compute total
    const resolvedItems = []
    let total = 0
    for (const item of items) {
      const product = getProductById(item.productId)
      if (!product) return res.status(400).json({ error: `Product ${item.productId} not found` })
      if (product.supplierId !== supplierId) return res.status(400).json({ error: 'Product does not belong to this supplier' })
      if (product.stock < item.quantity) return res.status(400).json({ error: `Insufficient stock for ${product.name}` })
      resolvedItems.push({ productId: product.id, name: product.name, quantity: item.quantity, price: product.price })
      total += product.price * item.quantity
    }

    const retailer = getUserById(req.user.uid)
    const order = createOrder({ retailerId: req.user.uid, supplierId, items: resolvedItems, total, supplierName: supplier.name, retailerName: retailer?.name || 'Retailer' })

    // Notify supplier via WhatsApp
    await sendWhatsApp(supplier.phone, `📦 New order ${order.orderNumber} from ${order.retailerName}!\nTotal: ₹${total.toLocaleString('en-IN')}\nOpen ShopLink to accept/decline.`)

    res.status(201).json(order)
  } catch (err) { next(err) }
})

// GET /api/orders  (retailer: their orders; supplier: their orders)
router.get('/', authenticate, (req, res) => {
  const { status } = req.query
  let orders = req.user.userType === 'retailer'
    ? getOrdersByRetailer(req.user.uid)
    : getOrdersBySupplier(req.user.uid)
  if (status) orders = orders.filter(o => o.status === status)
  res.json(orders)
})

// GET /api/orders/:id
router.get('/:id', authenticate, (req, res) => {
  const order = getOrderById(req.params.id)
  if (!order) return res.status(404).json({ error: 'Order not found' })
  if (order.retailerId !== req.user.uid && order.supplierId !== req.user.uid) {
    return res.status(403).json({ error: 'Not your order' })
  }
  res.json(order)
})

// PUT /api/orders/:id/status  (supplier updates status)
router.put('/:id/status', authenticate, requireRole('supplier'), async (req, res, next) => {
  try {
    const { status } = req.body
    const VALID = ['processing', 'packed', 'shipped', 'delivered', 'cancelled']
    if (!VALID.includes(status)) return res.status(400).json({ error: `Status must be one of: ${VALID.join(', ')}` })

    const order = getOrderById(req.params.id)
    if (!order) return res.status(404).json({ error: 'Order not found' })
    if (order.supplierId !== req.user.uid) return res.status(403).json({ error: 'Not your order' })

    const updated = updateOrder(req.params.id, { status })

    // Notify retailer
    const retailer = getUserById(order.retailerId)
    if (retailer?.phone) {
      await sendWhatsApp(retailer.phone, `✅ Order ${order.orderNumber} status updated to: ${status.toUpperCase()}\nSupplier: ${order.supplierName}`)
    }

    res.json(updated)
  } catch (err) { next(err) }
})

export default router
