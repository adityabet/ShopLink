import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { CartProvider } from './contexts/CartContext'

import Landing from './pages/Landing'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import MainLayout from './layouts/MainLayout'

// Retailer
import RetailerDashboard from './pages/retailer/Dashboard'
import SearchPage from './pages/retailer/Search'
import SupplierDetail from './pages/retailer/SupplierDetail'
import Cart from './pages/retailer/Cart'
import RetailerOrders from './pages/retailer/Orders'
import RetailerAnalytics from './pages/retailer/Analytics'

// Supplier
import SupplierDashboard from './pages/supplier/Dashboard'
import SupplierProducts from './pages/supplier/Products'
import AddProduct from './pages/supplier/AddProduct'
import SupplierOrders from './pages/supplier/Orders'
import SupplierAnalytics from './pages/supplier/Analytics'

function ProtectedRoute({ children, requiredType }) {
  const { user, userType, loading } = useAuth()
  if (loading) return <div className="flex items-center justify-center min-h-screen"><div className="animate-spin w-8 h-8 border-4 border-orange-400 border-t-transparent rounded-full" /></div>
  if (!user) return <Navigate to="/auth/login" replace />
  if (requiredType && userType !== requiredType) return <Navigate to="/" replace />
  return children
}

function AppRoutes() {
  const { user, userType } = useAuth()
  return (
    <Routes>
      <Route path="/" element={
        user
          ? <Navigate to={userType === 'retailer' ? '/retailer/dashboard' : '/supplier/dashboard'} replace />
          : <Landing />
      } />

      {/* Auth */}
      <Route path="/auth/login" element={<Login />} />
      <Route path="/auth/register" element={<Register />} />

      {/* Retailer routes */}
      <Route path="/retailer" element={
        <ProtectedRoute requiredType="retailer"><MainLayout /></ProtectedRoute>
      }>
        <Route path="dashboard" element={<RetailerDashboard />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="supplier/:id" element={<SupplierDetail />} />
        <Route path="cart" element={<Cart />} />
        <Route path="orders" element={<RetailerOrders />} />
        <Route path="analytics" element={<RetailerAnalytics />} />
      </Route>

      {/* Supplier routes */}
      <Route path="/supplier" element={
        <ProtectedRoute requiredType="supplier"><MainLayout /></ProtectedRoute>
      }>
        <Route path="dashboard" element={<SupplierDashboard />} />
        <Route path="products" element={<SupplierProducts />} />
        <Route path="products/add" element={<AddProduct />} />
        <Route path="orders" element={<SupplierOrders />} />
        <Route path="analytics" element={<SupplierAnalytics />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <AppRoutes />
          <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
