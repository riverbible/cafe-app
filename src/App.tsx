import './App.scss'
import { Routes, Route, Navigate } from 'react-router'
import MenuPage from './pages/MenuPage'
import DonePage from './pages/DonePage'
import NotFound from './pages/NotFound'
import DetailPage from './pages/DetailPage'
import CartPage from './pages/CartPage'
import Layout from './components/Layout'

function App() {
  
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path='/' element={<MenuPage />} />
          <Route path='/menu/:id' element={<DetailPage />} />
          <Route path='/cart' element={<CartPage />} />
          <Route path='/done' element={<DonePage />} />
          <Route path='*' element={<NotFound />} />
          <Route path='/home' element={<Navigate to="/" replace />} />
        </Route>
      </Routes>

    </>
  )
}

export default App
