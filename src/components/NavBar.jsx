import { NavLink, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function NavBar() {
  const { count, openCart } = useCart()
  return (
    <header className="navbar">
      <Link to="/" className="navbar-brand glow-text">IGUANA GAINS</Link>
      <nav className="navbar-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/meals">Meals</NavLink>
        <NavLink to="/workouts">Workouts</NavLink>
        <NavLink to="/store">Store</NavLink>
      </nav>
      <button className="navbar-cart" onClick={openCart} aria-label={`Open cart, ${count} items`}>
        🛒{count > 0 && <span className="cart-badge">{count}</span>}
      </button>
    </header>
  )
}
