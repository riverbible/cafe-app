import './App.scss'
import { Routes, Route } from 'react-router'
import Header from './components/Header'
import MenuPage from './pages/MenuPage'
import DetailPage from './pages/DetailPage'
import CartPage from './pages/CartPage'
import DonePage from './pages/DonePage'
import NotFound from './pages/NotFound'

function App() {
  return (
    <>
      <Header />
      <main className='content'>
        <Routes>
          <Route path='/' element={<MenuPage/>} />
          <Route path='/menu/:id' element={<DetailPage/>} />
          <Route path='/cart' element={<CartPage/>} />
          <Route path='/done' element={<DonePage/>} />
          <Route path='*' element={<NotFound/>} />
        </Routes>
      </main>
    </>
  )
}

export default App
