import { Link } from 'react-router-dom'
import flexIguana from '../assets/851.png'

export default function Checkout() {
  return (
    <div className="section" style={{ textAlign: 'center' }}>
      <img src={flexIguana} alt="Neon iguana flexing in celebration" style={{ maxHeight: '40vh', width: 'auto', margin: '0 auto 1.5rem' }} />
      <h1 className="glow-text">ORDER RECEIVED</h1>
      <p style={{ margin: '1rem auto 2rem', maxWidth: 480 }}>
        The iguana is flexing in your honor. Since this is a demo, your card was charged exactly $0.00 — but the gains? The gains are real.
      </p>
      <Link to="/store" className="btn-neon">KEEP SHOPPING</Link>
    </div>
  )
}
