/**
 * In-memory demo database.
 * In production, replace all reads/writes with Firestore calls.
 */

import { v4 as uuid } from 'uuid'

// ── Seed data ──────────────────────────────────────────────────────────────────

const SUPPLIERS = [
  { id: 's1', name: 'Swargate Shirt Company', category: 'clothing', location: 'Swargate, Pune', rating: 4.8, reviews: 124, phone: '+919876543211', image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=300&h=200&fit=crop', description: 'Premium shirt manufacturer since 1995.', minOrder: 10, deliveryDays: 3, verified: true, featured: true, totalOrders: 1240, upiId: 'swargate@upi' },
  { id: 's2', name: 'Lonavala Clothing Hub', category: 'clothing', location: 'Lonavala, Pune', rating: 4.2, reviews: 89, phone: '+919876543212', image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=300&h=200&fit=crop', description: 'Wholesale clothing for retailers.', minOrder: 20, deliveryDays: 5, verified: true, featured: false, totalOrders: 890, upiId: 'lonavala@upi' },
  { id: 's3', name: 'Camp Fashion Hub', category: 'clothing', location: 'Camp, Pune', rating: 4.9, reviews: 210, phone: '+919876543213', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&h=200&fit=crop', description: 'Trendy fashion for modern retailers.', minOrder: 5, deliveryDays: 2, verified: true, featured: true, totalOrders: 2100, upiId: 'camp@upi' },
  { id: 's4', name: 'Cadbury Authorized Distributor', category: 'grocery', location: 'Hadapsar, Pune', rating: 4.7, reviews: 340, phone: '+919876543214', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=300&h=200&fit=crop', description: 'Authorized distributor for Cadbury products.', minOrder: 50, deliveryDays: 1, verified: true, featured: true, totalOrders: 3400, upiId: 'cadbury@upi' },
  { id: 's5', name: 'Pune FMCG Wholesale', category: 'grocery', location: 'Pimpri, Pune', rating: 4.4, reviews: 156, phone: '+919876543215', image: 'https://images.unsplash.com/photo-1534723328310-e82dad3ee43f?w=300&h=200&fit=crop', description: 'All FMCG brands at wholesale prices.', minOrder: 100, deliveryDays: 2, verified: true, featured: false, totalOrders: 1560, upiId: 'fmcg@upi' },
  { id: 's6', name: 'TechBridge Electronics', category: 'electronics', location: 'Wakad, Pune', rating: 4.6, reviews: 98, phone: '+919876543216', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=300&h=200&fit=crop', description: 'Mobile accessories at wholesale rates.', minOrder: 20, deliveryDays: 3, verified: true, featured: false, totalOrders: 980, upiId: 'tech@upi' },
]

const PRODUCTS = [
  { id: 'p1', supplierId: 's1', name: 'White Cotton Shirt', price: 800, stock: 500, image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=200&h=200&fit=crop', unit: 'piece', category: 'clothing' },
  { id: 'p2', supplierId: 's1', name: 'Blue Formal Shirt', price: 750, stock: 300, image: 'https://images.unsplash.com/photo-1602810319428-019690571b5b?w=200&h=200&fit=crop', unit: 'piece', category: 'clothing' },
  { id: 'p3', supplierId: 's1', name: 'Black Shirt', price: 850, stock: 200, image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=200&h=200&fit=crop', unit: 'piece', category: 'clothing' },
  { id: 'p4', supplierId: 's2', name: 'White Shirt (Economy)', price: 720, stock: 800, image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=200&h=200&fit=crop', unit: 'piece', category: 'clothing' },
  { id: 'p5', supplierId: 's2', name: 'Denim Jeans', price: 1200, stock: 400, image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=200&h=200&fit=crop', unit: 'piece', category: 'clothing' },
  { id: 'p6', supplierId: 's3', name: 'Casual T-Shirt', price: 350, stock: 1000, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&h=200&fit=crop', unit: 'piece', category: 'clothing' },
  { id: 'p7', supplierId: 's4', name: 'Cadbury Dairy Milk (48pc box)', price: 600, stock: 200, image: 'https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=200&h=200&fit=crop', unit: 'box', category: 'grocery' },
  { id: 'p8', supplierId: 's4', name: 'Oreo Cookies (24 pack case)', price: 480, stock: 150, image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&h=200&fit=crop', unit: 'case', category: 'grocery' },
  { id: 'p9', supplierId: 's5', name: 'Maggi Noodles (48 pack case)', price: 960, stock: 300, image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=200&h=200&fit=crop', unit: 'case', category: 'grocery' },
  { id: 'p10', supplierId: 's6', name: 'Phone Charging Cable (10 pcs)', price: 450, stock: 500, image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=200&h=200&fit=crop', unit: 'pack', category: 'electronics' },
]

// Mutable in-memory stores
const users = new Map()
const orders = new Map()
const supplierStore = new Map(SUPPLIERS.map(s => [s.id, s]))
const productStore = new Map(PRODUCTS.map(p => [p.id, p]))

// ── User ops ───────────────────────────────────────────────────────────────────

export const findUserByPhone = (phone) =>
  [...users.values()].find(u => u.phone === phone) || null

export const createUser = (data) => {
  const user = { id: uuid(), createdAt: new Date().toISOString(), ...data }
  users.set(user.id, user)
  return user
}

export const getUserById = (id) => users.get(id) || null

export const updateUser = (id, data) => {
  const user = users.get(id)
  if (!user) return null
  const updated = { ...user, ...data, updatedAt: new Date().toISOString() }
  users.set(id, updated)
  return updated
}

// ── Supplier ops ───────────────────────────────────────────────────────────────

export const getSuppliers = ({ category, search, featured } = {}) => {
  let list = [...supplierStore.values()]
  if (category) list = list.filter(s => s.category === category)
  if (featured) list = list.filter(s => s.featured)
  if (search) {
    const q = search.toLowerCase()
    list = list.filter(s =>
      s.name.toLowerCase().includes(q) || s.location.toLowerCase().includes(q)
    )
  }
  return list
}

export const getSupplierById = (id) => supplierStore.get(id) || null

export const createSupplier = (userId, data) => {
  const supplier = { id: userId, totalOrders: 0, rating: 0, reviews: 0, verified: false, featured: false, ...data }
  supplierStore.set(supplier.id, supplier)
  return supplier
}

export const updateSupplier = (id, data) => {
  const s = supplierStore.get(id)
  if (!s) return null
  const updated = { ...s, ...data }
  supplierStore.set(id, updated)
  return updated
}

// ── Product ops ────────────────────────────────────────────────────────────────

export const getProducts = ({ supplierId, category, search } = {}) => {
  let list = [...productStore.values()]
  if (supplierId) list = list.filter(p => p.supplierId === supplierId)
  if (category) list = list.filter(p => p.category === category)
  if (search) {
    const q = search.toLowerCase()
    list = list.filter(p => p.name.toLowerCase().includes(q))
  }
  return list
}

export const getProductById = (id) => productStore.get(id) || null

export const createProduct = (supplierId, data) => {
  const product = { id: uuid(), supplierId, createdAt: new Date().toISOString(), ...data }
  productStore.set(product.id, product)
  return product
}

export const updateProduct = (id, data) => {
  const p = productStore.get(id)
  if (!p) return null
  const updated = { ...p, ...data }
  productStore.set(id, updated)
  return updated
}

export const deleteProduct = (id) => productStore.delete(id)

// ── Order ops ──────────────────────────────────────────────────────────────────

export const createOrder = (data) => {
  const order = {
    id: uuid(),
    orderNumber: `SL-${Date.now().toString(36).toUpperCase()}`,
    status: 'pending',
    paymentStatus: 'pending',
    commission: data.total * 0.02,
    createdAt: new Date().toISOString(),
    ...data,
  }
  orders.set(order.id, order)
  return order
}

export const getOrderById = (id) => orders.get(id) || null

export const getOrdersByRetailer = (retailerId) =>
  [...orders.values()].filter(o => o.retailerId === retailerId).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

export const getOrdersBySupplier = (supplierId) =>
  [...orders.values()].filter(o => o.supplierId === supplierId).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

export const updateOrder = (id, data) => {
  const o = orders.get(id)
  if (!o) return null
  const updated = { ...o, ...data, updatedAt: new Date().toISOString() }
  orders.set(id, updated)
  return updated
}
