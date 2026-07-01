import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import CartDrawer from './components/CartDrawer'
import Footer from './components/Footer'
import Home from './pages/Home'
import Meals from './pages/Meals'
import Workouts from './pages/Workouts'
import Store from './pages/Store'
import Checkout from './pages/Checkout'

export default function App() {
  return (
    <>
      <NavBar />
      <CartDrawer />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/meals" element={<Meals />} />
          <Route path="/workouts" element={<Workouts />} />
          <Route path="/store" element={<Store />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
