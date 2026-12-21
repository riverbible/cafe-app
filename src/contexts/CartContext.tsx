import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { CartItem, Menu } from "../type";

type CartContextValue = {
  cart: CartItem[];
  cartCount: number;
  addToCart: (menu: Menu, count: number) => void;
  changeCount: (id: number, delta: 1 | -1) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null)

const CART_KEY = 'cafe-cart'

function loadCart(): CartItem[] {
  const saved = localStorage.getItem(CART_KEY)
  if (saved == null) return []
  return JSON.parse(saved)
}

type CartProviderProps = {
  children: ReactNode
}

export function CartProvider({ children }: CartProviderProps) {
  const [cart, setCart] = useState<CartItem[]>(loadCart)

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
  }, [cart])

  const addToCart = (menu: Menu, count: number) => {
    const found = cart.find((item) => item.id == menu.id)
    if (found) {
      setCart(
        cart.map((item) =>
          item.id == menu.id ? { ...item, count: item.count + count } : item)
      )
    } else {
      setCart([...cart, { ...menu, count: count }])
    }
  }

  const cartCount = cart.reduce((sum, item) => sum + item.count, 0)

  const changeCount = (id: number, delta: 1 | -1) => {
    setCart(
      cart.map((item) => item.id == id ? { ...item, count: item.count + delta } : item)
    )
  }

  const removeFromCart = (id: number) => {
    setCart(cart.filter((item) => item.id != id))
  }

  const clearCart = () => {
    setCart([])
  }

  return (
    <CartContext.Provider
      value={{ cart, cartCount, addToCart, changeCount, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const value = useContext(CartContext)
  if (value == null) {
    throw new Error("useCart는 <CartProvider>에서만 쓸수 있어요")
  }
  return value
}