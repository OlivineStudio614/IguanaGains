# IguanaGains Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the IguanaGains portfolio-showpiece site — psychedelic blacklight fitness brand with browsable/postable meals and workouts and a demo merch/supplement store with cart.

**Architecture:** Vite + React SPA with React Router. Two contexts (`PostsContext`, `CartContext`) hold all state and sync to `localStorage` with seed-data fallback. Four pages (Home, Meals, Workouts, Store) plus a checkout confirmation route and a global slide-out cart drawer. Plain CSS with custom properties.

**Tech Stack:** React 19, React Router 7, Vite 7, Vitest 3 + React Testing Library + jsdom, plain CSS, Google Fonts (Titan One, Outfit).

## Global Constraints

- Palette tokens (exact values): `--bg: #0a0a0f`, `--surface: #12121a`, `--green: #39ff14`, `--purple: #b026ff`, `--magenta: #ff2ec4`, `--cyan: #00f0ff`, `--cream: #f5f0c8`.
- Fonts: headings "Titan One", body "Outfit" (Google Fonts).
- localStorage keys: `iguanagains-posts`, `iguanagains-cart`. All storage access goes through `src/context/storage.js` (try/catch, fallback).
- Both assets must appear: `852.png` (squat) = Home hero; `851.png` (flex) = "Join the Cold-Blooded Club" section AND poster-product art. Assets are copied to `src/assets/` and imported.
- Brand voice: funny gym-bro meme energy ("COLD-BLOODED GAINS", "Shed Your Weakness").
- All decorative animation must be disabled under `@media (prefers-reduced-motion: reduce)`.
- No backend, no network calls, no real payments.
- Commit after every task. Repo already initialized on `master`.

---

### Task 1: Scaffold Vite + React project with design tokens

**Files:**
- Create: `package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`, `src/test/setup.js`, `src/styles/tokens.css`, `src/styles/global.css`
- Copy: `assets/851.png`, `assets/852.png` → `src/assets/`

**Interfaces:**
- Produces: working `npm run dev` / `npm run build` / `npm test`; CSS custom properties and utility classes (`.btn-neon`, `.card`, `.glow-text`, `.section`) used by every later task.

- [ ] **Step 1: Write `package.json`**

```json
{
  "name": "iguanagains",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "vitest run"
  },
  "dependencies": {
    "react": "^19.1.0",
    "react-dom": "^19.1.0",
    "react-router-dom": "^7.6.0"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.6.0",
    "@testing-library/react": "^16.3.0",
    "@vitejs/plugin-react": "^5.0.0",
    "jsdom": "^26.1.0",
    "vite": "^7.0.0",
    "vitest": "^3.2.0"
  }
}
```

- [ ] **Step 2: Write `vite.config.js`**

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    globals: true,
  },
})
```

- [ ] **Step 3: Write `index.html`**

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>IguanaGains — Cold-Blooded Gains</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Titan+One&family=Outfit:wght@400;600;800&display=swap"
      rel="stylesheet"
    />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

- [ ] **Step 4: Write `src/test/setup.js`**

```js
import '@testing-library/jest-dom'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(() => {
  cleanup()
  localStorage.clear()
})
```

- [ ] **Step 5: Write `src/styles/tokens.css`**

```css
:root {
  --bg: #0a0a0f;
  --surface: #12121a;
  --green: #39ff14;
  --purple: #b026ff;
  --magenta: #ff2ec4;
  --cyan: #00f0ff;
  --cream: #f5f0c8;
  --font-display: 'Titan One', cursive;
  --font-body: 'Outfit', sans-serif;
  --grad-brand: linear-gradient(100deg, var(--green), var(--cyan) 35%, var(--magenta) 70%, var(--purple));
}
```

- [ ] **Step 6: Write `src/styles/global.css`**

```css
* { margin: 0; padding: 0; box-sizing: border-box; }

body {
  background: var(--bg);
  color: var(--cream);
  font-family: var(--font-body);
  line-height: 1.6;
  min-height: 100vh;
}

h1, h2, h3 { font-family: var(--font-display); letter-spacing: 0.02em; }

a { color: var(--cyan); text-decoration: none; }

img { max-width: 100%; display: block; }

.section { max-width: 1100px; margin: 0 auto; padding: 4rem 1.5rem; }

.glow-text {
  background: var(--grad-brand);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 0 12px rgba(57, 255, 20, 0.45))
          drop-shadow(0 0 24px rgba(176, 38, 255, 0.35));
}

.btn-neon {
  display: inline-block;
  font-family: var(--font-display);
  font-size: 1rem;
  color: var(--bg);
  background: var(--grad-brand);
  border: none;
  border-radius: 999px;
  padding: 0.85rem 2.2rem;
  cursor: pointer;
  box-shadow: 0 0 14px rgba(255, 46, 196, 0.55), 0 0 34px rgba(57, 255, 20, 0.3);
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}
.btn-neon:hover {
  transform: scale(1.05);
  box-shadow: 0 0 22px rgba(255, 46, 196, 0.85), 0 0 48px rgba(57, 255, 20, 0.5);
}

.btn-ghost {
  display: inline-block;
  font-family: var(--font-display);
  font-size: 0.9rem;
  color: var(--green);
  background: transparent;
  border: 2px solid var(--green);
  border-radius: 999px;
  padding: 0.6rem 1.6rem;
  cursor: pointer;
  box-shadow: 0 0 10px rgba(57, 255, 20, 0.35), inset 0 0 10px rgba(57, 255, 20, 0.15);
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}
.btn-ghost:hover { transform: scale(1.04); box-shadow: 0 0 18px rgba(57, 255, 20, 0.7); }

.card {
  position: relative;
  background: var(--surface);
  border-radius: 16px;
  padding: 1.5rem;
  border: 1px solid rgba(176, 38, 255, 0.35);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}
.card:hover {
  transform: translateY(-4px);
  border-color: var(--green);
  box-shadow: 0 0 18px rgba(57, 255, 20, 0.35), 0 0 40px rgba(176, 38, 255, 0.25);
}

.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.5rem; }

.field { display: flex; flex-direction: column; gap: 0.3rem; margin-bottom: 1rem; }
.field label { font-weight: 600; color: var(--cyan); font-size: 0.9rem; }
.field input, .field textarea, .field select {
  background: var(--bg);
  border: 1px solid rgba(0, 240, 255, 0.4);
  border-radius: 8px;
  padding: 0.6rem 0.8rem;
  color: var(--cream);
  font-family: var(--font-body);
  font-size: 1rem;
}
.field input:focus, .field textarea:focus, .field select:focus {
  outline: none;
  border-color: var(--green);
  box-shadow: 0 0 10px rgba(57, 255, 20, 0.4);
}
.field .error { color: #ff4d6d; font-size: 0.85rem; }
.field input.invalid, .field textarea.invalid {
  border-color: #ff4d6d;
  box-shadow: 0 0 10px rgba(255, 77, 109, 0.6);
}

.empty-state { text-align: center; padding: 3rem 1rem; color: var(--purple); font-size: 1.1rem; }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
```

- [ ] **Step 7: Write minimal `src/main.jsx` and `src/App.jsx`**

`src/main.jsx`:

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles/tokens.css'
import './styles/global.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

`src/App.jsx`:

```jsx
export default function App() {
  return <h1 className="glow-text">IGUANA GAINS</h1>
}
```

- [ ] **Step 8: Copy assets and install**

```bash
mkdir -p src/assets
cp assets/851.png assets/852.png src/assets/
npm install
```

- [ ] **Step 9: Verify build works**

Run: `npm run build`
Expected: `✓ built in …` with no errors.

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "feat: scaffold Vite + React app with blacklight design tokens"
```

---

### Task 2: Seed data

**Files:**
- Create: `src/data/seed.js`

**Interfaces:**
- Produces:
  - `seedMeals`: `[{ id, name, emoji, description, calories, protein, carbs, fat }]`
  - `seedWorkouts`: `[{ id, name, duration, difficulty, exercises: string[], description }]` — `difficulty` ∈ `'Hatchling' | 'Juvenile' | 'Apex Lizard'`
  - `products`: `[{ id, name, category, price, emoji, image, description }]` — `category` ∈ `'merch' | 'supplements'`; `image` is an imported asset or `null`.

- [ ] **Step 1: Write `src/data/seed.js`**

```js
import flexPoster from '../assets/851.png'
import squatPoster from '../assets/852.png'

export const seedMeals = [
  { id: 'meal-1', name: 'Cricket Protein Power Bowl', emoji: '🦗', description: 'Crunchy, cold-blooded, and packed with insect gains. Tastes better than it sounds. Probably.', calories: 620, protein: 62, carbs: 48, fat: 18 },
  { id: 'meal-2', name: 'Basking Rock Burrito', emoji: '🌯', description: 'Dense as the rock you sunbathe on. Carb-load before Leg Day of Doom.', calories: 780, protein: 45, carbs: 82, fat: 24 },
  { id: 'meal-3', name: 'Swamp Greens Smoothie', emoji: '🥬', description: 'Blended straight from the enclosure. Chlorophyll is basically pre-workout.', calories: 340, protein: 28, carbs: 41, fat: 8 },
  { id: 'meal-4', name: 'Cold-Blooded Overnight Oats', emoji: '🥣', description: 'Prepped while you bask. Zero effort, maximum scales.', calories: 450, protein: 32, carbs: 58, fat: 12 },
  { id: 'meal-5', name: 'Apex Predator Steak Plate', emoji: '🥩', description: 'You did not climb to the top of the terrarium to eat lettuce.', calories: 720, protein: 68, carbs: 22, fat: 38 },
  { id: 'meal-6', name: 'Tail-Grow Salmon & Rice', emoji: '🍣', description: 'Omega-3s so your tail grows back stronger. Science-ish.', calories: 560, protein: 47, carbs: 52, fat: 16 },
]

export const seedWorkouts = [
  { id: 'workout-1', name: 'Leg Day of Doom', duration: 60, difficulty: 'Apex Lizard', exercises: ['Back squat 5x5', 'Bulgarian split squat 3x10', 'Leg press 4x12', 'Walking lunges 3x20', 'Calf raises 5x15'], description: 'The squat iguana does not skip leg day. Neither do you.' },
  { id: 'workout-2', name: 'Tail Whip HIIT', duration: 20, difficulty: 'Juvenile', exercises: ['Burpees 40s on / 20s off', 'Mountain climbers 40/20', 'Jump squats 40/20', 'Plank whips 40/20 — repeat x4'], description: 'Twenty minutes of pure reptilian cardio rage.' },
  { id: 'workout-3', name: 'Cold-Blooded Chest Crusher', duration: 45, difficulty: 'Juvenile', exercises: ['Bench press 5x5', 'Incline dumbbell press 4x10', 'Cable flys 3x12', 'Dips 3xAMRAP'], description: 'Build a chest plate worthy of the scale mail.' },
  { id: 'workout-4', name: 'Scale-Back Saturday', duration: 30, difficulty: 'Hatchling', exercises: ['Cat-cow 2x10', 'World’s greatest stretch 2x5/side', 'Foam roll quads 5 min', 'Deep squat hold 3x1 min'], description: 'Mobility and recovery. Even apex lizards shed and reset.' },
  { id: 'workout-5', name: 'Iguana Arms Annihilator', duration: 40, difficulty: 'Juvenile', exercises: ['Barbell curls 4x10', 'Skull crushers 4x10', 'Hammer curls 3x12', 'Rope pushdowns 3x15'], description: 'For a flex worthy of the poster. Sunglasses optional but encouraged.' },
  { id: 'workout-6', name: 'Basking Core Circuit', duration: 25, difficulty: 'Hatchling', exercises: ['Plank 3x1 min', 'Hanging knee raises 3x12', 'Russian twists 3x20', 'Dead bugs 3x10'], description: 'A core so strong you can bask on any rock, at any angle.' },
]

export const products = [
  { id: 'prod-1', name: 'Scale Mail Tank Top', category: 'merch', price: 34.99, emoji: '🦎', image: null, description: 'Blacklight-reactive scales printed on premium cotton. Shed your weakness.' },
  { id: 'prod-2', name: '"Squat Lizard" Blacklight Poster', category: 'merch', price: 24.99, emoji: '🖼️', image: squatPoster, description: 'The legend himself, mid-squat, dripping neon. Glows under UV.' },
  { id: 'prod-3', name: '"Flex Lizard" Blacklight Poster', category: 'merch', price: 24.99, emoji: '🖼️', image: flexPoster, description: 'The flex heard around the terrarium. Frame not included, gains included.' },
  { id: 'prod-4', name: 'Cold-Blooded Snapback', category: 'merch', price: 29.99, emoji: '🧢', image: null, description: 'Keeps the sun off while you bask between sets.' },
  { id: 'prod-5', name: 'Reptile Rage Pre-Workout', category: 'supplements', price: 49.99, emoji: '⚡', image: null, description: '300mg caffeine and pure lizard fury. Tingles guaranteed, tail optional.' },
  { id: 'prod-6', name: 'Cold-Blooded Creatine', category: 'supplements', price: 39.99, emoji: '🧊', image: null, description: '5g monohydrate per scoop. The coldest gains in the game.' },
  { id: 'prod-7', name: 'Shed Protein — Neon Vanilla', category: 'supplements', price: 54.99, emoji: '🥤', image: null, description: '27g protein per scoop so you come back bigger after every shed.' },
  { id: 'prod-8', name: 'Basking Burn Fat Shredder', category: 'supplements', price: 44.99, emoji: '🔥', image: null, description: 'Thermogenic heat for a cold-blooded metabolism.' },
]
```

- [ ] **Step 2: Verify it imports cleanly**

Run: `npm run build`
Expected: build succeeds (tree-shaken but parsed).

- [ ] **Step 3: Commit**

```bash
git add src/data/seed.js
git commit -m "feat: add seeded meals, workouts, and products"
```

---

### Task 3: Storage helpers + PostsContext (TDD)

**Files:**
- Create: `src/context/storage.js`, `src/context/PostsContext.jsx`
- Test: `src/context/PostsContext.test.jsx`

**Interfaces:**
- Consumes: `seedMeals`, `seedWorkouts` from `src/data/seed.js`.
- Produces:
  - `loadJSON(key, fallback)` / `saveJSON(key, value)` from `storage.js`
  - `<PostsProvider>` and `usePosts()` → `{ meals, workouts, addMeal(mealWithoutId), addWorkout(workoutWithoutId) }`. `addMeal`/`addWorkout` generate `id` via `crypto.randomUUID()` and prepend to the list.

- [ ] **Step 1: Write the failing tests — `src/context/PostsContext.test.jsx`**

```jsx
import { renderHook, act } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { PostsProvider, usePosts } from './PostsContext'
import { seedMeals, seedWorkouts } from '../data/seed'

const wrapper = ({ children }) => <PostsProvider>{children}</PostsProvider>

describe('PostsContext', () => {
  it('seeds meals and workouts on first load', () => {
    const { result } = renderHook(() => usePosts(), { wrapper })
    expect(result.current.meals).toHaveLength(seedMeals.length)
    expect(result.current.workouts).toHaveLength(seedWorkouts.length)
  })

  it('addMeal prepends a meal with a generated id and persists it', () => {
    const { result } = renderHook(() => usePosts(), { wrapper })
    act(() => {
      result.current.addMeal({ name: 'Test Bowl', emoji: '🥗', description: 'test', calories: 100, protein: 10, carbs: 10, fat: 2 })
    })
    expect(result.current.meals[0].name).toBe('Test Bowl')
    expect(result.current.meals[0].id).toBeTruthy()
    const stored = JSON.parse(localStorage.getItem('iguanagains-posts'))
    expect(stored.meals[0].name).toBe('Test Bowl')
  })

  it('addWorkout prepends a workout and persists it', () => {
    const { result } = renderHook(() => usePosts(), { wrapper })
    act(() => {
      result.current.addWorkout({ name: 'Test WOD', duration: 10, difficulty: 'Hatchling', exercises: ['Jumping jacks'], description: 'test' })
    })
    expect(result.current.workouts[0].name).toBe('Test WOD')
    const stored = JSON.parse(localStorage.getItem('iguanagains-posts'))
    expect(stored.workouts[0].name).toBe('Test WOD')
  })

  it('falls back to seeds when stored JSON is corrupt', () => {
    localStorage.setItem('iguanagains-posts', '{not json')
    const { result } = renderHook(() => usePosts(), { wrapper })
    expect(result.current.meals).toHaveLength(seedMeals.length)
  })
})
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test`
Expected: FAIL — cannot resolve `./PostsContext`.

- [ ] **Step 3: Write `src/context/storage.js`**

```js
export function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // storage unavailable — keep working in memory
  }
}
```

- [ ] **Step 4: Write `src/context/PostsContext.jsx`**

```jsx
import { createContext, useContext, useEffect, useState } from 'react'
import { seedMeals, seedWorkouts } from '../data/seed'
import { loadJSON, saveJSON } from './storage'

const PostsContext = createContext(null)
const KEY = 'iguanagains-posts'

export function PostsProvider({ children }) {
  const [posts, setPosts] = useState(() =>
    loadJSON(KEY, { meals: seedMeals, workouts: seedWorkouts }),
  )

  useEffect(() => {
    saveJSON(KEY, posts)
  }, [posts])

  const addMeal = (meal) =>
    setPosts((p) => ({ ...p, meals: [{ ...meal, id: crypto.randomUUID() }, ...p.meals] }))

  const addWorkout = (workout) =>
    setPosts((p) => ({ ...p, workouts: [{ ...workout, id: crypto.randomUUID() }, ...p.workouts] }))

  const value = { meals: posts.meals, workouts: posts.workouts, addMeal, addWorkout }
  return <PostsContext.Provider value={value}>{children}</PostsContext.Provider>
}

export function usePosts() {
  const ctx = useContext(PostsContext)
  if (!ctx) throw new Error('usePosts must be used inside PostsProvider')
  return ctx
}
```

- [ ] **Step 5: Run tests to verify they pass**

Run: `npm test`
Expected: 4 tests PASS.

- [ ] **Step 6: Commit**

```bash
git add src/context
git commit -m "feat: add storage helpers and PostsContext with seeding + persistence"
```

---

### Task 4: CartContext (TDD)

**Files:**
- Create: `src/context/CartContext.jsx`
- Test: `src/context/CartContext.test.jsx`

**Interfaces:**
- Consumes: `loadJSON`/`saveJSON` from `storage.js`.
- Produces: `<CartProvider>` and `useCart()` → `{ items: [{ product, qty }], addItem(product), removeItem(productId), updateQty(productId, qty), clear(), total: number, count: number, isOpen: boolean, openCart(), closeCart() }`.

- [ ] **Step 1: Write the failing tests — `src/context/CartContext.test.jsx`**

```jsx
import { renderHook, act } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { CartProvider, useCart } from './CartContext'

const wrapper = ({ children }) => <CartProvider>{children}</CartProvider>
const tank = { id: 'prod-1', name: 'Scale Mail Tank Top', price: 34.99 }
const pre = { id: 'prod-5', name: 'Reptile Rage Pre-Workout', price: 49.99 }

describe('CartContext', () => {
  it('adds items and increments qty for duplicates', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    act(() => result.current.addItem(tank))
    act(() => result.current.addItem(tank))
    act(() => result.current.addItem(pre))
    expect(result.current.items).toHaveLength(2)
    expect(result.current.items[0].qty).toBe(2)
    expect(result.current.count).toBe(3)
  })

  it('computes the total', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    act(() => result.current.addItem(tank))
    act(() => result.current.addItem(tank))
    act(() => result.current.addItem(pre))
    expect(result.current.total).toBeCloseTo(34.99 * 2 + 49.99)
  })

  it('updates quantity and removes at qty 0', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    act(() => result.current.addItem(tank))
    act(() => result.current.updateQty('prod-1', 5))
    expect(result.current.items[0].qty).toBe(5)
    act(() => result.current.updateQty('prod-1', 0))
    expect(result.current.items).toHaveLength(0)
  })

  it('removes items and clears the cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    act(() => result.current.addItem(tank))
    act(() => result.current.addItem(pre))
    act(() => result.current.removeItem('prod-1'))
    expect(result.current.items).toHaveLength(1)
    act(() => result.current.clear())
    expect(result.current.items).toHaveLength(0)
  })

  it('persists to localStorage', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    act(() => result.current.addItem(tank))
    const stored = JSON.parse(localStorage.getItem('iguanagains-cart'))
    expect(stored[0].product.id).toBe('prod-1')
  })

  it('toggles drawer open state', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    expect(result.current.isOpen).toBe(false)
    act(() => result.current.openCart())
    expect(result.current.isOpen).toBe(true)
    act(() => result.current.closeCart())
    expect(result.current.isOpen).toBe(false)
  })
})
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test`
Expected: FAIL — cannot resolve `./CartContext`.

- [ ] **Step 3: Write `src/context/CartContext.jsx`**

```jsx
import { createContext, useContext, useEffect, useState } from 'react'
import { loadJSON, saveJSON } from './storage'

const CartContext = createContext(null)
const KEY = 'iguanagains-cart'

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => loadJSON(KEY, []))
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    saveJSON(KEY, items)
  }, [items])

  const addItem = (product) =>
    setItems((prev) => {
      const found = prev.find((i) => i.product.id === product.id)
      return found
        ? prev.map((i) => (i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i))
        : [...prev, { product, qty: 1 }]
    })

  const removeItem = (productId) =>
    setItems((prev) => prev.filter((i) => i.product.id !== productId))

  const updateQty = (productId, qty) =>
    setItems((prev) =>
      qty < 1
        ? prev.filter((i) => i.product.id !== productId)
        : prev.map((i) => (i.product.id === productId ? { ...i, qty } : i)),
    )

  const clear = () => setItems([])
  const total = items.reduce((sum, i) => sum + i.product.price * i.qty, 0)
  const count = items.reduce((sum, i) => sum + i.qty, 0)

  const value = {
    items, addItem, removeItem, updateQty, clear, total, count,
    isOpen, openCart: () => setIsOpen(true), closeCart: () => setIsOpen(false),
  }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test`
Expected: all tests PASS (Task 3's included).

- [ ] **Step 5: Commit**

```bash
git add src/context
git commit -m "feat: add CartContext with cart math, persistence, and drawer state"
```

---

### Task 5: App shell — router, NavBar, Footer, DripDivider, page stubs

**Files:**
- Modify: `src/main.jsx`, `src/App.jsx`
- Create: `src/components/NavBar.jsx`, `src/components/Footer.jsx`, `src/components/DripDivider.jsx`, `src/pages/Home.jsx`, `src/pages/Meals.jsx`, `src/pages/Workouts.jsx`, `src/pages/Store.jsx`, `src/pages/Checkout.jsx`, `src/styles/shell.css`

**Interfaces:**
- Consumes: `useCart()` (`count`, `openCart`) from Task 4.
- Produces: routes `/`, `/meals`, `/workouts`, `/store`, `/checkout`; `<DripDivider />` used between sections in later tasks. Page files are stubs replaced by Tasks 6–10 (Checkout is completed in Task 10).

- [ ] **Step 1: Update `src/main.jsx` with router and providers**

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { PostsProvider } from './context/PostsContext'
import { CartProvider } from './context/CartContext'
import App from './App'
import './styles/tokens.css'
import './styles/global.css'
import './styles/shell.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <PostsProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </PostsProvider>
    </BrowserRouter>
  </StrictMode>,
)
```

- [ ] **Step 2: Update `src/App.jsx` with routes and layout**

```jsx
import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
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
```

- [ ] **Step 3: Write `src/components/NavBar.jsx`**

```jsx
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
```

- [ ] **Step 4: Write `src/components/Footer.jsx`**

```jsx
export default function Footer() {
  return (
    <footer className="footer">
      <p className="glow-text footer-title">IGUANA GAINS</p>
      <p>Cold-blooded gains. Warm-blooded prices. © {new Date().getFullYear()} IguanaGains.</p>
      <p className="footer-fine">Demo site — no real products, no real checkout, 100% real vibes.</p>
    </footer>
  )
}
```

- [ ] **Step 5: Write `src/components/DripDivider.jsx`**

```jsx
export default function DripDivider() {
  return (
    <svg className="drip-divider" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="dripGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--green)" />
          <stop offset="35%" stopColor="var(--cyan)" />
          <stop offset="70%" stopColor="var(--magenta)" />
          <stop offset="100%" stopColor="var(--purple)" />
        </linearGradient>
      </defs>
      <path
        fill="url(#dripGrad)"
        opacity="0.85"
        d="M0,0 H1200 V12 q-30,34 -60,6 q-25,40 -50,4 q-40,30 -80,6 q-30,44 -60,8 q-35,26 -70,4 q-25,38 -50,6 q-45,30 -90,4 q-30,42 -60,8 q-35,24 -70,6 q-30,36 -60,4 q-40,30 -80,8 q-25,40 -50,4 q-45,28 -90,6 q-30,38 -60,6 q-35,28 -70,4 q-30,40 -60,8 q-45,24 -90,4 L0,12 Z"
      />
    </svg>
  )
}
```

- [ ] **Step 6: Write page stubs (all five files, same pattern)**

`src/pages/Home.jsx` (same shape for `Meals.jsx` → "MEALS", `Workouts.jsx` → "WORKOUTS", `Store.jsx` → "STORE", `Checkout.jsx` → "ORDER RECEIVED"):

```jsx
export default function Home() {
  return (
    <div className="section">
      <h1 className="glow-text">HOME</h1>
    </div>
  )
}
```

- [ ] **Step 7: Write `src/styles/shell.css`**

```css
.navbar {
  position: sticky;
  top: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.9rem 1.5rem;
  background: rgba(10, 10, 15, 0.9);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid rgba(176, 38, 255, 0.4);
}
.navbar-brand { font-family: var(--font-display); font-size: 1.3rem; }
.navbar-links { display: flex; gap: 1.4rem; flex-wrap: wrap; }
.navbar-links a { color: var(--cream); font-weight: 600; transition: color 0.15s, text-shadow 0.15s; }
.navbar-links a:hover { color: var(--green); text-shadow: 0 0 10px var(--green); }
.navbar-links a.active { color: var(--magenta); text-shadow: 0 0 10px var(--magenta); }
.navbar-cart {
  position: relative;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  filter: drop-shadow(0 0 6px var(--cyan));
}
.cart-badge {
  position: absolute;
  top: -6px;
  right: -10px;
  background: var(--magenta);
  color: var(--bg);
  font-family: var(--font-body);
  font-weight: 800;
  font-size: 0.75rem;
  border-radius: 999px;
  padding: 0 6px;
  box-shadow: 0 0 8px var(--magenta);
}

.drip-divider { width: 100%; height: 48px; display: block; }

.footer { text-align: center; padding: 3rem 1.5rem 2rem; border-top: 1px solid rgba(176, 38, 255, 0.4); }
.footer-title { font-family: var(--font-display); font-size: 1.2rem; margin-bottom: 0.4rem; }
.footer-fine { color: var(--purple); font-size: 0.85rem; margin-top: 0.6rem; }

@media (max-width: 640px) {
  .navbar { flex-wrap: wrap; justify-content: center; }
  .navbar-links { gap: 1rem; }
}
```

- [ ] **Step 8: Verify in browser**

Run: `npm run dev`, open the shown URL.
Expected: sticky nav with glowing brand, four working nav links each showing their stub heading, cart button (badge hidden at 0), footer. `npm test` still passes.

- [ ] **Step 9: Commit**

```bash
git add -A
git commit -m "feat: add app shell with router, navbar, footer, drip divider"
```

---

### Task 6: Home page

**Files:**
- Modify: `src/pages/Home.jsx`
- Create: `src/styles/home.css` (import at top of `Home.jsx`)

**Interfaces:**
- Consumes: `usePosts()` (first meal + first workout), `products` from seed (first 3), `DripDivider`, assets `852.png` (hero) and `851.png` (club section).

- [ ] **Step 1: Write `src/pages/Home.jsx`**

```jsx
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
```

- [ ] **Step 2: Write `src/styles/home.css`**

```css
.hero {
  position: relative;
  min-height: 92vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 3rem 1.5rem;
  overflow: hidden;
}
.hero-glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse 60% 50% at 50% 45%, rgba(176, 38, 255, 0.28), rgba(57, 255, 20, 0.1) 55%, transparent 75%);
  animation: pulse 5s ease-in-out infinite;
}
@keyframes pulse { 0%, 100% { opacity: 0.7; } 50% { opacity: 1; } }
.hero-img { position: relative; max-height: 52vh; width: auto; }
.hero-title { position: relative; font-size: clamp(2.2rem, 6vw, 4.5rem); margin: 1rem 0 0.5rem; }
.hero-sub { position: relative; font-size: 1.15rem; margin-bottom: 1.8rem; max-width: 520px; }

.stats { display: flex; justify-content: space-around; flex-wrap: wrap; gap: 2rem; text-align: center; }
.stat { display: flex; flex-direction: column; }
.stat-num { font-family: var(--font-display); font-size: 2.4rem; }

.section-title { font-size: clamp(1.5rem, 3.5vw, 2.2rem); margin-bottom: 1.8rem; text-align: center; }

.featured-card { text-align: center; display: flex; flex-direction: column; gap: 0.6rem; align-items: center; }
.featured-img { max-height: 180px; width: auto; border-radius: 10px; }
.featured-emoji { font-size: 4rem; filter: drop-shadow(0 0 12px var(--cyan)); }
.price { color: var(--green); font-weight: 800; font-size: 1.2rem; text-shadow: 0 0 8px rgba(57, 255, 20, 0.6); }

.home-duo { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
.home-duo .card { display: flex; flex-direction: column; gap: 0.8rem; align-items: flex-start; }

.club { display: grid; grid-template-columns: 1fr 1.2fr; gap: 2.5rem; align-items: center; }
.club-img { border-radius: 16px; }
.club-form { display: flex; gap: 0.8rem; align-items: flex-start; flex-wrap: wrap; }
.club-form .field { flex: 1; min-width: 220px; margin-bottom: 0; }
.club-done { color: var(--green); font-weight: 600; text-shadow: 0 0 10px rgba(57, 255, 20, 0.6); }

@media (max-width: 760px) {
  .home-duo, .club { grid-template-columns: 1fr; }
}
```

- [ ] **Step 3: Verify in browser**

Run: `npm run dev`.
Expected: full-height hero with squat iguana on pulsing radial glow, gradient headline, CTA routes to `/store`; stats strip; 3 featured products (posters show real images); featured meal/workout cards; club section with flex iguana; newsletter rejects `foo` with red glow, accepts `a@b.co` with confirmation.

- [ ] **Step 4: Commit**

```bash
git add src/pages/Home.jsx src/styles/home.css
git commit -m "feat: build psychedelic home page with hero, stats, featured, club signup"
```

---

### Task 7: Modal component + Meals page

**Files:**
- Create: `src/components/Modal.jsx`, `src/styles/posts.css` (shared by Meals + Workouts; import in both pages)
- Modify: `src/pages/Meals.jsx`

**Interfaces:**
- Consumes: `usePosts()` (`meals`, `addMeal`).
- Produces: `<Modal title onClose>{children}</Modal>` — overlay + surface panel, closes on overlay click or ✕ button; reused by Task 8. `posts.css` classes (`.page-head`, `.macro-row`, `.macro`, `.modal-*`, `.badge`) reused by Task 8.

- [ ] **Step 1: Write `src/components/Modal.jsx`**

```jsx
export default function Modal({ title, onClose, children }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal card" onClick={(e) => e.stopPropagation()} role="dialog" aria-label={title}>
        <div className="modal-head">
          <h3 className="glow-text">{title}</h3>
          <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        </div>
        {children}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Write `src/pages/Meals.jsx`**

```jsx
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
```

- [ ] **Step 3: Write `src/styles/posts.css`**

```css
.page-head { text-align: center; margin-bottom: 2.5rem; display: flex; flex-direction: column; gap: 0.9rem; align-items: center; }
.page-head h1 { font-size: clamp(1.8rem, 5vw, 3rem); }

.post-desc { margin: 0.6rem 0 1rem; }

.macro-row { display: flex; gap: 0.5rem; flex-wrap: wrap; }
.macro {
  border: 1px solid var(--cyan);
  color: var(--cyan);
  border-radius: 999px;
  padding: 0.15rem 0.7rem;
  font-size: 0.85rem;
  font-weight: 600;
  box-shadow: 0 0 8px rgba(0, 240, 255, 0.35);
}

.badge {
  display: inline-block;
  border-radius: 999px;
  padding: 0.15rem 0.8rem;
  font-size: 0.8rem;
  font-weight: 800;
  margin-bottom: 0.6rem;
}
.badge-hatchling { background: rgba(57, 255, 20, 0.15); color: var(--green); box-shadow: 0 0 8px rgba(57, 255, 20, 0.4); }
.badge-juvenile { background: rgba(0, 240, 255, 0.15); color: var(--cyan); box-shadow: 0 0 8px rgba(0, 240, 255, 0.4); }
.badge-apex { background: rgba(255, 46, 196, 0.15); color: var(--magenta); box-shadow: 0 0 8px rgba(255, 46, 196, 0.4); }

.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(5, 5, 8, 0.8);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}
.modal { width: 100%; max-width: 480px; max-height: 90vh; overflow-y: auto; border-color: var(--magenta); }
.modal-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.2rem; }
.modal-close { background: none; border: none; color: var(--magenta); font-size: 1.2rem; cursor: pointer; filter: drop-shadow(0 0 6px var(--magenta)); }

.num-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0 1rem; }

.exercise-row { display: flex; gap: 0.5rem; margin-bottom: 0.6rem; }
.exercise-row input { flex: 1; }
.exercise-list { list-style: none; margin: 0.6rem 0 1rem; }
.exercise-list li { padding: 0.3rem 0; border-bottom: 1px dashed rgba(0, 240, 255, 0.25); }
.exercise-list li::before { content: '⚡ '; }
```

- [ ] **Step 4: Verify in browser**

Run: `npm run dev`, open `/meals`.
Expected: 6 seeded meal cards with macro pills; "POST A MEAL" opens modal; submitting empty form shows red-glow errors; a valid meal appears at top of grid and survives page refresh.

- [ ] **Step 5: Run tests**

Run: `npm test`
Expected: all PASS.

- [ ] **Step 6: Commit**

```bash
git add src/components/Modal.jsx src/pages/Meals.jsx src/styles/posts.css
git commit -m "feat: build meals page with post-a-meal modal and validation"
```

---

### Task 8: Workouts page

**Files:**
- Modify: `src/pages/Workouts.jsx`

**Interfaces:**
- Consumes: `usePosts()` (`workouts`, `addWorkout`), `Modal`, `posts.css` classes from Task 7 (`.badge-*`, `.exercise-*`, `.page-head`).

- [ ] **Step 1: Write `src/pages/Workouts.jsx`**

```jsx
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
```

- [ ] **Step 2: Verify in browser**

Run: `npm run dev`, open `/workouts`.
Expected: 6 seeded workout cards with colored difficulty badges and exercise lists; modal add/remove exercise rows works; validation fires (empty name, duration 0, all-blank exercises); posted workout appears first and survives refresh.

- [ ] **Step 3: Run tests**

Run: `npm test`
Expected: all PASS.

- [ ] **Step 4: Commit**

```bash
git add src/pages/Workouts.jsx
git commit -m "feat: build workouts page with post-a-workout modal"
```

---

### Task 9: Store page

**Files:**
- Modify: `src/pages/Store.jsx`
- Create: `src/styles/store.css`

**Interfaces:**
- Consumes: `products` from seed, `useCart()` (`addItem`, `openCart`).

- [ ] **Step 1: Write `src/pages/Store.jsx`**

```jsx
import { useState } from 'react'
import { products } from '../data/seed'
import { useCart } from '../context/CartContext'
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
```

- [ ] **Step 2: Write `src/styles/store.css`**

```css
.filter-tabs { display: flex; gap: 0.6rem; }
.filter-tab {
  font-family: var(--font-display);
  font-size: 0.85rem;
  background: transparent;
  color: var(--cream);
  border: 2px solid rgba(176, 38, 255, 0.5);
  border-radius: 999px;
  padding: 0.45rem 1.3rem;
  cursor: pointer;
  transition: all 0.15s ease;
}
.filter-tab:hover { border-color: var(--cyan); color: var(--cyan); }
.filter-tab.active {
  border-color: var(--magenta);
  color: var(--magenta);
  box-shadow: 0 0 12px rgba(255, 46, 196, 0.5);
}

.product-card { display: flex; flex-direction: column; }
.product-img { max-height: 190px; width: auto; margin: 0 auto 0.8rem; border-radius: 10px; }
.product-emoji { font-size: 4rem; text-align: center; filter: drop-shadow(0 0 14px var(--purple)); margin-bottom: 0.8rem; }
.product-cat { color: var(--purple); font-size: 0.75rem; font-weight: 800; letter-spacing: 0.12em; }
.product-buy { display: flex; justify-content: space-between; align-items: center; margin-top: auto; }
.btn-small { font-size: 0.75rem; padding: 0.6rem 1.2rem; }
```

Also import `posts.css` styles used here (`.page-head`, `.post-desc`, `.price` comes from `home.css`) — add this line at the top of `store.css`:

```css
@import './posts.css';
@import './home.css';
```

(Vite deduplicates repeated imports; alternatively rely on the pages already importing them — the `@import` makes Store standalone.)

- [ ] **Step 3: Verify in browser**

Run: `npm run dev`, open `/store`.
Expected: 8 products; poster products show the two real asset images; tabs filter to 4 merch / 4 supplements; ADD TO CART opens the (not yet built) drawer — for now confirm the nav badge count increments.

- [ ] **Step 4: Run tests**

Run: `npm test`
Expected: all PASS.

- [ ] **Step 5: Commit**

```bash
git add src/pages/Store.jsx src/styles/store.css
git commit -m "feat: build store page with category filters and add-to-cart"
```

---

### Task 10: Cart drawer + checkout confirmation

**Files:**
- Create: `src/components/CartDrawer.jsx`, `src/styles/cart.css`
- Modify: `src/App.jsx` (mount drawer), `src/pages/Checkout.jsx`

**Interfaces:**
- Consumes: `useCart()` full API from Task 4.
- Produces: global slide-out drawer; `/checkout` confirmation page. Checkout button clears cart, closes drawer, navigates to `/checkout`.

- [ ] **Step 1: Write `src/components/CartDrawer.jsx`**

```jsx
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
```

- [ ] **Step 2: Mount drawer in `src/App.jsx`**

Add the import and render `<CartDrawer />` right after `<NavBar />`:

```jsx
import CartDrawer from './components/CartDrawer'
```

```jsx
      <NavBar />
      <CartDrawer />
```

- [ ] **Step 3: Write `src/pages/Checkout.jsx`**

```jsx
import { Link } from 'react-router-dom'
import flexIguana from '../assets/851.png'

export default function Checkout() {
  return (
    <div className="section" style={{ textAlign: 'center' }}>
      <img src={flexIguana} alt="Neon iguana flexing in celebration" style={{ maxHeight: '40vh', margin: '0 auto 1.5rem' }} />
      <h1 className="glow-text">ORDER RECEIVED</h1>
      <p style={{ margin: '1rem auto 2rem', maxWidth: 480 }}>
        The iguana is flexing in your honor. Since this is a demo, your card was charged exactly $0.00 — but the gains? The gains are real.
      </p>
      <Link to="/store" className="btn-neon">KEEP SHOPPING</Link>
    </div>
  )
}
```

- [ ] **Step 4: Write `src/styles/cart.css`**

```css
.drawer-overlay { position: fixed; inset: 0; z-index: 90; background: rgba(5, 5, 8, 0.6); }
.drawer {
  position: fixed;
  top: 0;
  right: 0;
  z-index: 95;
  height: 100vh;
  width: min(380px, 92vw);
  background: var(--surface);
  border-left: 2px solid var(--purple);
  box-shadow: -8px 0 30px rgba(176, 38, 255, 0.35);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  transform: translateX(105%);
  transition: transform 0.25s ease;
  visibility: hidden;
}
.drawer.open { transform: translateX(0); visibility: visible; }
.drawer-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.2rem; }
.drawer-items { list-style: none; overflow-y: auto; flex: 1; }
.drawer-item { display: flex; gap: 0.8rem; align-items: center; padding: 0.9rem 0; border-bottom: 1px dashed rgba(0, 240, 255, 0.25); }
.drawer-item-emoji { font-size: 1.8rem; filter: drop-shadow(0 0 8px var(--cyan)); }
.drawer-item-info { flex: 1; }
.drawer-item-name { font-weight: 600; font-size: 0.95rem; }
.qty-controls { display: flex; align-items: center; gap: 0.45rem; }
.qty-controls button {
  background: transparent;
  border: 1px solid var(--green);
  color: var(--green);
  border-radius: 6px;
  width: 26px;
  height: 26px;
  cursor: pointer;
  font-size: 1rem;
  line-height: 1;
}
.qty-controls button:hover { box-shadow: 0 0 8px rgba(57, 255, 20, 0.6); }
.qty-controls .qty-remove { border-color: var(--magenta); color: var(--magenta); }
.qty-controls .qty-remove:hover { box-shadow: 0 0 8px rgba(255, 46, 196, 0.6); }
.drawer-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--font-display);
  padding: 1rem 0;
  border-top: 2px solid var(--purple);
  margin-top: 0.5rem;
}
.drawer-total-num { font-size: 1.4rem; }
.drawer-checkout { width: 100%; text-align: center; }
```

- [ ] **Step 5: Verify in browser**

Run: `npm run dev`.
Expected: adding a product slides the drawer in from the right; +/− adjusts quantities (− at 1 removes the line); 🗑 removes; total math correct; checkout navigates to `/checkout` confirmation with flex iguana and cart badge resets to hidden; empty cart shows hoard empty-state.

- [ ] **Step 6: Run tests**

Run: `npm test`
Expected: all PASS.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: add slide-out cart drawer and checkout confirmation"
```

---

### Task 11: Final polish + verification

**Files:**
- Modify: whatever the checks below surface (expected: none to minor CSS tweaks)

- [ ] **Step 1: Run the full test suite**

Run: `npm test`
Expected: all tests PASS (10 tests across 2 files).

- [ ] **Step 2: Production build**

Run: `npm run build`
Expected: clean build, no warnings about unresolved imports.

- [ ] **Step 3: Manual walkthrough (browser, `npm run preview`)**

Checklist — fix anything that fails, in this task:
- Home hero, stats, featured products, club signup all render; both iguana images visible and blending into the black background.
- Meals: post a meal → appears → refresh → still there.
- Workouts: post a workout with 2 exercises → renders with badge.
- Store: filters work; both poster products show asset art; add 2 different products.
- Cart: adjust quantities, remove, checkout → confirmation → badge cleared.
- Narrow the window to ~375px: nav wraps, grids collapse to one column, hero still legible.
- Enable "reduce motion" in OS/devtools emulation: pulse animation stops.

- [ ] **Step 4: Commit any fixes**

```bash
git add -A
git commit -m "polish: responsive and reduced-motion fixes from final walkthrough"
```

(Skip the commit if the walkthrough surfaced nothing.)
