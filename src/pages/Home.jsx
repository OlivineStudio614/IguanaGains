import { useState } from 'react'
import { Link } from 'react-router-dom'
import { usePosts } from '../context/PostsContext'
import { products } from '../data/seed'
import DripDivider from '../components/DripDivider'
import squatIguana from '../assets/852.png'
import flexIguana from '../assets/851.png'
import '../styles/home.css'

export default function Home() {
  const { meals, workouts } = usePosts()
  const [email, setEmail] = useState('')
  const [subState, setSubState] = useState('idle') // idle | invalid | done
  const featured = products.slice(0, 3)

  const subscribe = (e) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setSubState('invalid')
    setSubState('done')
  }

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-glow" aria-hidden="true" />
        <img className="hero-img" src={squatIguana} alt="Neon iguana squatting a dripping barbell" />
        <h1 className="glow-text hero-title">COLD-BLOODED GAINS</h1>
        <p className="hero-sub">Shed your weakness. Grow your scales. The terrarium is your temple.</p>
        <Link to="/store" className="btn-neon">SHOP THE GAINS</Link>
      </section>

      <DripDivider />

      <section className="section stats">
        <div className="stat"><span className="stat-num glow-text">10,000+</span><span>scales gained</span></div>
        <div className="stat"><span className="stat-num glow-text">4.9★</span><span>from 6,200 cold-blooded reviews</span></div>
        <div className="stat"><span className="stat-num glow-text">0</span><span>warm-blooded excuses</span></div>
      </section>

      <section className="section">
        <h2 className="glow-text section-title">FRESH FROM THE TERRARIUM</h2>
        <div className="grid">
          {featured.map((p) => (
            <div className="card featured-card" key={p.id}>
              {p.image
                ? <img src={p.image} alt={p.name} className="featured-img" />
                : <span className="featured-emoji">{p.emoji}</span>}
              <h3>{p.name}</h3>
              <p className="price">${p.price.toFixed(2)}</p>
              <Link to="/store" className="btn-ghost">View in store</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="glow-text section-title">TODAY'S FUEL & FIRE</h2>
        <div className="home-duo">
          <div className="card">
            <h3>{meals[0].emoji} {meals[0].name}</h3>
            <p>{meals[0].description}</p>
            <Link to="/meals" className="btn-ghost">All meals</Link>
          </div>
          <div className="card">
            <h3>💪 {workouts[0].name}</h3>
            <p>{workouts[0].description}</p>
            <Link to="/workouts" className="btn-ghost">All workouts</Link>
          </div>
        </div>
      </section>

      <DripDivider />

      <section className="section club">
        <img className="club-img" src={flexIguana} alt="Neon iguana flexing with a coral barbell" />
        <div className="club-copy">
          <h2 className="glow-text section-title">JOIN THE COLD-BLOODED CLUB</h2>
          <p>Weekly meals, workouts, and merch drops. No spam — iguanas don't even like spam.</p>
          {subState === 'done' ? (
            <p className="club-done">You're in. The iguana is flexing in your honor. 🦎</p>
          ) : (
            <form className="club-form" onSubmit={subscribe} noValidate>
              <div className="field">
                <input
                  type="email"
                  placeholder="you@terrarium.com"
                  value={email}
                  className={subState === 'invalid' ? 'invalid' : ''}
                  onChange={(e) => { setEmail(e.target.value); setSubState('idle') }}
                  aria-label="Email address"
                />
                {subState === 'invalid' && <span className="error">That email is cold-blooded in the wrong way. Try again.</span>}
              </div>
              <button type="submit" className="btn-neon">SIGN ME UP</button>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}
