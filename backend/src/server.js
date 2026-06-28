import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'

import authRoutes from './routes/auth.js'
import retailerRoutes from './routes/retailers.js'
import supplierRoutes from './routes/suppliers.js'
import productRoutes from './routes/products.js'
import searchRoutes from './routes/search.js'
import orderRoutes from './routes/orders.js'
import paymentRoutes from './routes/payments.js'
import analyticsRoutes from './routes/analytics.js'
import { notFound, errorHandler } from './middleware/errorHandler.js'

const app = express()
const PORT = process.env.PORT || 5000

// ── Middleware ─────────────────────────────────────────────────────────────────
app.use(helmet())
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}))
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// ── Health check ───────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'ShopLink API',
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development',
    timestamp: new Date().toISOString(),
  })
})

// ── Routes ─────────────────────────────────────────────────────────────────────
app.use('/api/auth', authRoutes)
app.use('/api/retailers', retailerRoutes)
app.use('/api/suppliers', supplierRoutes)
app.use('/api/products', productRoutes)
app.use('/api/search', searchRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/payments', paymentRoutes)
app.use('/api/analytics', analyticsRoutes)

// ── Error handling ─────────────────────────────────────────────────────────────
app.use(notFound)
app.use(errorHandler)

// ── Start ──────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`
  ┌────────────────────────────────────────┐
  │  🚀 ShopLink API running               │
  │  Port    : ${PORT}                        │
  │  Mode    : ${process.env.NODE_ENV || 'development'}              │
  │  Health  : http://localhost:${PORT}/api/health │
  └────────────────────────────────────────┘
  `)
})

export default app
