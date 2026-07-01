import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import '../styles/cart.css'

export default function CartDrawer() {
  const { items, total, isOpen, closeCart, updateQty, removeItem, clear } = useCart()
  const navigate = useNavigate()

  const checkout = () => {
    clear()
    closeCart()
    navigate('/checkout')
  }

  return (
    <>
      {isOpen && <div className="drawer-overlay" onClick={closeCart} />}
      <aside className={isOpen ? 'drawer open' : 'drawer'} aria-hidden={!isOpen} aria-label="Shopping cart">
        <div className="drawer-head">
          <h3 className="glow-text">YOUR HOARD</h3>
          <button className="modal-close" onClick={closeCart} aria-label="Close cart">✕</button>
        </div>

        {items.length === 0 ? (
          <p className="empty-state">Your hoard is empty. An iguana without gains is just a lizard.</p>
        ) : (
          <>
            <ul className="drawer-items">
              {items.map(({ product, qty }) => (
                <li className="drawer-item" key={product.id}>
                  <span className="drawer-item-emoji">{product.emoji}</span>
                  <div className="drawer-item-info">
                    <p className="drawer-item-name">{product.name}</p>
                    <p className="price">${(product.price * qty).toFixed(2)}</p>
                  </div>
                  <div className="qty-controls">
                    <button onClick={() => updateQty(product.id, qty - 1)} aria-label={`Decrease ${product.name} quantity`}>−</button>
                    <span>{qty}</span>
                    <button onClick={() => updateQty(product.id, qty + 1)} aria-label={`Increase ${product.name} quantity`}>+</button>
                    <button className="qty-remove" onClick={() => removeItem(product.id)} aria-label={`Remove ${product.name}`}>🗑</button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="drawer-total">
              <span>TOTAL</span>
              <span className="price drawer-total-num">${total.toFixed(2)}</span>
            </div>
            <button className="btn-neon drawer-checkout" onClick={checkout}>COLD-BLOODED CHECKOUT</button>
          </>
        )}
      </aside>
    </>
  )
}
