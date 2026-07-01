import { useState } from 'react'
import { products } from '../data/seed'
import { useCart } from '../context/CartContext'
import '../styles/posts.css'
import '../styles/store.css'

const tabs = [
  { key: 'all', label: 'All' },
  { key: 'merch', label: 'Merch' },
  { key: 'supplements', label: 'Supplements' },
]

export default function Store() {
  const [filter, setFilter] = useState('all')
  const { addItem, openCart } = useCart()
  const shown = filter === 'all' ? products : products.filter((p) => p.category === filter)

  const buy = (product) => {
    addItem(product)
    openCart()
  }

  return (
    <div className="section">
      <div className="page-head">
        <h1 className="glow-text">THE GAINS EMPORIUM</h1>
        <p>Merch and supplements for the cold-blooded. Demo store — your wallet is safe, your gains are not.</p>
        <div className="filter-tabs" role="tablist" aria-label="Product category">
          {tabs.map((t) => (
            <button
              key={t.key}
              role="tab"
              aria-selected={filter === t.key}
              className={filter === t.key ? 'filter-tab active' : 'filter-tab'}
              onClick={() => setFilter(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid">
        {shown.map((p) => (
          <div className="card product-card" key={p.id}>
            {p.image
              ? <img src={p.image} alt={p.name} className="product-img" />
              : <span className="product-emoji">{p.emoji}</span>}
            <span className="product-cat">{p.category === 'merch' ? 'MERCH' : 'SUPPS'}</span>
            <h3>{p.name}</h3>
            <p className="post-desc">{p.description}</p>
            <div className="product-buy">
              <span className="price">${p.price.toFixed(2)}</span>
              <button className="btn-neon btn-small" onClick={() => buy(p)}>ADD TO CART</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
