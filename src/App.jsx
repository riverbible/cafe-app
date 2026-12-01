import './App.scss'
import { Routes, Route, Navigate } from 'react-router'
import Header from './components/Header'
import MenuPage from './pages/MenuPage'
import DetailPage from './pages/DetailPage'
import CartPage from './pages/CartPage'
import DonePage from './pages/DonePage'
import NotFound from './pages/NotFound'
import Layout from './components/Layout'
import { useState } from 'react'

function App() {
  const [cart, setCart] = useState([]);

  const addCart = (menu, count) => {
    const found = cart.find((item) => item.id == menu.id)
    if (found) {
      setCart(
        cart.map((item) =>
          item.id == menu.id ? { ...item, count: item.count + count } : item
        )
      )
    } else {
      setCart([...cart, { ...menu, count: count }])
    }
  }

  const cartCount = cart.reduce((sum, item) => sum + item.count, 0)

  const clearCart = () => {
    setCart([]);
  }

  return (
    <>
      <Routes>
        <Route element={<Layout cartCount={cartCount} />}>
          <Route path='/' element={<MenuPage />} />
          <Route path='/menu/:id' element={<DetailPage onAdd={addCart} />} />
          <Route path='/cart' element={<CartPage cart={cart} onClear={clearCart} />} />
          <Route path='/done' element={<DonePage />} />
          <Route path='*' element={<NotFound />} />
          <Route path='/home' element={<Navigate to={'/'} replace />} />
        </Route>
      </Routes>

      {/* <Header cartCount={cartCount} />
      <main className='content'>
        <Routes>
          <Route path='/' element={<MenuPage />} />
          <Route path='/menu/:id' element={<DetailPage onAdd={addCart} />} />
          <Route path='/cart' element={<CartPage cart={cart} onClear={clearCart}/>} />
          <Route path='/done' element={<DonePage />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </main> */}
    </>
  )
}

export default App
