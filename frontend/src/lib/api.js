import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
})

// Attach JWT token from localStorage on every request
api.interceptors.request.use((config) => {
  const stored = localStorage.getItem('shoplink_user')
  if (stored) {
    const { token } = JSON.parse(stored)
    if (token) config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Handle 401 globally — redirect to login
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('shoplink_user')
      window.location.href = '/auth/login'
    }
    return Promise.reject(err)
  }
)

// ── Auth ───────────────────────────────────────────────────────────────────────
export const sendOTP = (phone) => api.post('/auth/send-otp', { phone })
export const verifyOTP = (phone, otp, extra) => api.post('/auth/verify-otp', { phone, otp, ...extra })

// ── Search ─────────────────────────────────────────────────────────────────────
export const searchSuppliers = (params) => api.get('/search/suppliers', { params })
export const searchProducts = (params) => api.get('/search/products', { params })

// ── Suppliers ──────────────────────────────────────────────────────────────────
export const getSupplierProfile = () => api.get('/suppliers/profile')
export const updateSupplierProfile = (data) => api.put('/suppliers/profile', data)

// ── Retailers ──────────────────────────────────────────────────────────────────
export const getRetailerProfile = () => api.get('/retailers/profile')
export const updateRetailerProfile = (data) => api.put('/retailers/profile', data)

// ── Products ───────────────────────────────────────────────────────────────────
export const getProducts = (params) => api.get('/products', { params })
export const createProduct = (data) => api.post('/products', data)
export const updateProduct = (id, data) => api.put(`/products/${id}`, data)
export const deleteProduct = (id) => api.delete(`/products/${id}`)

// ── Orders ─────────────────────────────────────────────────────────────────────
export const createOrder = (data) => api.post('/orders', data)
export const getOrders = (params) => api.get('/orders', { params })
export const getOrder = (id) => api.get(`/orders/${id}`)
export const updateOrderStatus = (id, status) => api.put(`/orders/${id}/status`, { status })

// ── Payments ───────────────────────────────────────────────────────────────────
export const initiatePayment = (orderId) => api.post('/payments/initiate', { orderId })
export const verifyPayment = (data) => api.post('/payments/verify', data)

// ── Analytics ──────────────────────────────────────────────────────────────────
export const getRetailerAnalytics = () => api.get('/analytics/retailer')
export const getSupplierAnalytics = () => api.get('/analytics/supplier')

export default api
