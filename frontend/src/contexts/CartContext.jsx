import { createContext, useContext, useState, useEffect } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([])

  useEffect(() => {
    const stored = localStorage.getItem('shoplink_cart')
    if (stored) setItems(JSON.parse(stored))
  }, [])

  const save = (newItems) => {
    setItems(newItems)
    localStorage.setItem('shoplink_cart', JSON.stringify(newItems))
  }

  const addToCart = (product, supplier, quantity = 1) => {
    const existing = items.find(i => i.productId === product.id && i.supplierId === supplier.id)
    if (existing) {
      save(items.map(i =>
        i.productId === product.id && i.supplierId === supplier.id
          ? { ...i, quantity: i.quantity + quantity }
          : i
      ))
    } else {
      save([...items, {
        id: `${product.id}-${supplier.id}`,
        productId: product.id,
        supplierId: supplier.id,
        name: product.name,
        price: product.price,
        image: product.image,
        supplierName: supplier.name,
        quantity
      }])
    }
  }

  const removeFromCart = (itemId) => save(items.filter(i => i.id !== itemId))

  const updateQty = (itemId, quantity) => {
    if (quantity < 1) return removeFromCart(itemId)
    save(items.map(i => i.id === itemId ? { ...i, quantity } : i))
  }

  const clearCart = () => save([])

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const count = items.reduce((sum, i) => sum + i.quantity, 0)

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQty, clearCart, total, count }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
