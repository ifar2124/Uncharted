import { createContext, useContext, useState, useCallback } from 'react'
import { orderApi } from '../api'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [cart, setCart]             = useState([])
  const [isOpen, setIsOpen]         = useState(false)
  const [lastOrder, setLastOrder]   = useState(null)
  const [orderLoading, setLoading]  = useState(false)
  const [orderError, setOrderError] = useState(null)

  const addToCart = useCallback((id, name, price) => {
    setCart(prev => {
      const existing = prev.find(i => i.name === name)
      if (existing) return prev.map(i => i.name === name ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { id, name, price, qty: 1 }]
    })
  }, [])

  const increaseQty = useCallback((name) => {
    setCart(prev => prev.map(i => i.name === name ? { ...i, qty: i.qty + 1 } : i))
  }, [])

  const decreaseQty = useCallback((name) => {
    setCart(prev => {
      const item = prev.find(i => i.name === name)
      if (!item) return prev
      if (item.qty <= 1) return prev.filter(i => i.name !== name)
      return prev.map(i => i.name === name ? { ...i, qty: i.qty - 1 } : i)
    })
  }, [])

  const removeItem = useCallback((name) => {
    setCart(prev => prev.filter(i => i.name !== name))
  }, [])

  const clearCart = useCallback(() => setCart([]), [])

  // POST order to MongoDB, then clear cart
  const placeOrder = useCallback(async (customerNote = '') => {
    if (!cart.length) return
    setLoading(true)
    setOrderError(null)
    try {
      const result = await orderApi.create({
        items: cart.map(({ id, qty }) => ({ menuItemId: id, qty })),
        customerNote,
      })
      setLastOrder(result.data)
      setCart([])
      return result.data
    } catch (err) {
      setOrderError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [cart])

  const totalQty   = cart.reduce((s, i) => s + i.qty, 0)
  const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0)

  return (
    <CartContext.Provider
      value={{
        cart, addToCart, increaseQty, decreaseQty, removeItem, clearCart,
        totalQty, totalPrice,
        isOpen, setIsOpen,
        placeOrder, lastOrder, orderLoading, orderError,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
