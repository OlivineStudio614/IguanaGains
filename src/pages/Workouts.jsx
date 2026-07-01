import { useState } from 'react'
import { usePosts } from '../context/PostsContext'
import Modal from '../components/Modal'
import '../styles/posts.css'

const empty = { name: '', description: '', duration: '', difficulty: 'Hatchling', exercises: [''] }
const badgeClass = { Hatchling: 'badge badge-hatchling', Juvenile: 'badge badge-juvenile', 'Apex Lizard': 'badge badge-apex' }

export default function Workouts() {
  const { workouts, addWorkout } = usePosts()
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const setExercise = (i) => (e) =>
    setForm({ ...form, exercises: form.exercises.map((x, j) => (j === i ? e.target.value : x)) })
  const addRow = () => setForm({ ...form, exercises: [...form.exercises, ''] })
  const removeRow = (i) => setForm({ ...form, exercises: form.exercises.filter((_, j) => j !== i) })

  const submit = (e) => {
    e.preventDefault()
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name your masterpiece of pain.'
    if (form.duration === '' || Number(form.duration) <= 0 || Number.isNaN(Number(form.duration))) errs.duration = 'Duration must be a number above 0.'
    const exercises = form.exercises.map((x) => x.trim()).filter(Boolean)
    if (exercises.length === 0) errs.exercises = 'A workout needs at least one exercise. Basking does not count.'
    setErrors(errs)
    if (Object.keys(errs).length) return
    addWorkout({
      name: form.name.trim(),
      description: form.description.trim(),
      duration: Number(form.duration),
      difficulty: form.difficulty,
      exercises,
    })
    setForm(empty)
    setOpen(false)
  }

  return (
    <div className="section">
      <div className="page-head">
        <h1 className="glow-text">WORKOUTS OF WRATH</h1>
        <p>Programs forged in the terrarium. Post yours and make the colony suffer.</p>
        <button className="btn-neon" onClick={() => setOpen(true)}>POST A WORKOUT</button>
      </div>

      {workouts.length === 0 ? (
        <p className="empty-state">No workouts yet. The dumbbells are collecting dust and shame.</p>
      ) : (
        <div className="grid">
          {workouts.map((w) => (
            <div className="card" key={w.id}>
              <span className={badgeClass[w.difficulty] ?? 'badge badge-hatchling'}>{w.difficulty}</span>
              <h3>{w.name}</h3>
              <p className="post-desc">{w.description}</p>
              <p className="macro">⏱ {w.duration} min</p>
              <ul className="exercise-list">
                {w.exercises.map((x, i) => <li key={i}>{x}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}

      {open && (
        <Modal title="POST A WORKOUT" onClose={() => setOpen(false)}>
          <form onSubmit={submit} noValidate>
            <div className="field">
              <label htmlFor="wo-name">Workout name</label>
              <input id="wo-name" value={form.name} onChange={set('name')} className={errors.name ? 'invalid' : ''} />
              {errors.name && <span className="error">{errors.name}</span>}
            </div>
            <div className="field">
              <label htmlFor="wo-desc">Description</label>
              <textarea id="wo-desc" rows="2" value={form.description} onChange={set('description')} />
            </div>
            <div className="num-grid">
              <div className="field">
                <label htmlFor="wo-duration">Duration (min)</label>
                <input id="wo-duration" type="number" min="1" value={form.duration} onChange={set('duration')} className={errors.duration ? 'invalid' : ''} />
                {errors.duration && <span className="error">{errors.duration}</span>}
              </div>
              <div className="field">
                <label htmlFor="wo-difficulty">Difficulty</label>
                <select id="wo-difficulty" value={form.difficulty} onChange={set('difficulty')}>
                  <option>Hatchling</option>
                  <option>Juvenile</option>
                  <option>Apex Lizard</option>
                </select>
              </div>
            </div>
            <div className="field">
              <label>Exercises</label>
              {form.exercises.map((x, i) => (
                <div className="exercise-row" key={i}>
                  <input value={x} onChange={setExercise(i)} placeholder="e.g. Tail slams 3x12" aria-label={`Exercise ${i + 1}`} />
                  {form.exercises.length > 1 && (
                    <button type="button" className="modal-close" onClick={() => removeRow(i)} aria-label={`Remove exercise ${i + 1}`}>✕</button>
                  )}
                </div>
              ))}
              {errors.exercises && <span className="error">{errors.exercises}</span>}
              <button type="button" className="btn-ghost" onClick={addRow}>+ Add exercise</button>
            </div>
            <button type="submit" className="btn-neon">UNLEASH IT</button>
          </form>
        </Modal>
      )}
    </div>
  )
}
