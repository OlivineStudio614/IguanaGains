import { useState } from 'react'
import { usePosts } from '../context/PostsContext'
import Modal from '../components/Modal'
import '../styles/posts.css'

const empty = { name: '', description: '', calories: '', protein: '', carbs: '', fat: '' }

export default function Meals() {
  const { meals, addMeal } = usePosts()
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const errs = {}
    if (!form.name.trim()) errs.name = 'Every legendary meal needs a name.'
    for (const k of ['calories', 'protein', 'carbs', 'fat']) {
      if (form[k] === '' || Number(form[k]) < 0 || Number.isNaN(Number(form[k]))) errs[k] = 'Number ≥ 0 required.'
    }
    setErrors(errs)
    if (Object.keys(errs).length) return
    addMeal({
      name: form.name.trim(),
      emoji: '🍽️',
      description: form.description.trim(),
      calories: Number(form.calories),
      protein: Number(form.protein),
      carbs: Number(form.carbs),
      fat: Number(form.fat),
    })
    setForm(empty)
    setOpen(false)
  }

  const numField = (key, label) => (
    <div className="field">
      <label htmlFor={`meal-${key}`}>{label}</label>
      <input id={`meal-${key}`} type="number" min="0" value={form[key]} onChange={set(key)} className={errors[key] ? 'invalid' : ''} />
      {errors[key] && <span className="error">{errors[key]}</span>}
    </div>
  )

  return (
    <div className="section">
      <div className="page-head">
        <h1 className="glow-text">MEALS OF THE MIGHTY</h1>
        <p>Fuel for cold-blooded machines. Post yours and feed the colony.</p>
        <button className="btn-neon" onClick={() => setOpen(true)}>POST A MEAL</button>
      </div>

      {meals.length === 0 ? (
        <p className="empty-state">The food bowl is empty. Even iguanas are concerned. Post the first meal!</p>
      ) : (
        <div className="grid">
          {meals.map((m) => (
            <div className="card" key={m.id}>
              <h3>{m.emoji} {m.name}</h3>
              <p className="post-desc">{m.description}</p>
              <div className="macro-row">
                <span className="macro">{m.calories} cal</span>
                <span className="macro">{m.protein}g P</span>
                <span className="macro">{m.carbs}g C</span>
                <span className="macro">{m.fat}g F</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {open && (
        <Modal title="POST A MEAL" onClose={() => setOpen(false)}>
          <form onSubmit={submit} noValidate>
            <div className="field">
              <label htmlFor="meal-name">Meal name</label>
              <input id="meal-name" value={form.name} onChange={set('name')} className={errors.name ? 'invalid' : ''} />
              {errors.name && <span className="error">{errors.name}</span>}
            </div>
            <div className="field">
              <label htmlFor="meal-desc">Description</label>
              <textarea id="meal-desc" rows="2" value={form.description} onChange={set('description')} />
            </div>
            <div className="num-grid">
              {numField('calories', 'Calories')}
              {numField('protein', 'Protein (g)')}
              {numField('carbs', 'Carbs (g)')}
              {numField('fat', 'Fat (g)')}
            </div>
            <button type="submit" className="btn-neon">FEED THE COLONY</button>
          </form>
        </Modal>
      )}
    </div>
  )
}
