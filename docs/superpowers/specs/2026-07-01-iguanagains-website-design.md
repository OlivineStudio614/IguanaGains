# IguanaGains Website — Design Spec

**Date:** 2026-07-01
**Status:** Approved by user

## Overview

A portfolio-showpiece website for the fictional fitness brand **IguanaGains**: a
psychedelic blacklight-poster aesthetic site where visitors can browse and post
meals and workouts, and shop merch and supplements. Fully interactive in the
browser with demo data; no backend, no real payments. State persists to
`localStorage`.

The visual identity derives from two provided assets:

- `assets/851.png` — neon iguana doing a bicep flex/curl with a coral-rock barbell
- `assets/852.png` — neon iguana squatting a dripping barbell

Both are blacklight-poster style: pitch-black background, acid-green iguana with
paisley muscle detailing, neon purple/magenta/cyan accents, rainbow sunglasses,
drippy "IGUANA GAINS" slime typography, and a cream glow outline.

## Goals

- Look epic: the site should feel like the posters came alive.
- Demonstrate real front-end skill: routing, state, forms, cart logic, animation,
  responsive layout.
- Both assets must appear prominently and feel native (their black backgrounds
  blend into the site background).

## Non-Goals

- No backend, auth, or real checkout.
- No CMS; content is seeded demo data plus user posts in localStorage.

## Brand & Visual Design

**Tone:** funny gym-bro meme energy. Taglines like "COLD-BLOODED GAINS" and
"Shed Your Weakness." Product names and copy lean into the reptile absurdity.

**Design tokens (CSS custom properties):**

| Token | Value | Use |
|---|---|---|
| `--bg` | `#0a0a0f` | page background |
| `--surface` | `#12121a` | cards, drawers |
| `--green` | `#39ff14` | primary accent, iguana green |
| `--purple` | `#b026ff` | secondary accent |
| `--magenta` | `#ff2ec4` | CTAs, highlights |
| `--cyan` | `#00f0ff` | links, drips, details |
| `--cream` | `#f5f0c8` | glow outlines, body-adjacent text |

**Typography:** chunky groovy display font (Google Fonts — Titan One or Bungee)
for headings, rendered with gradient fills + neon glow; clean sans (Outfit) for
body text to keep content readable.

**Signature effects:**
- Neon glow via `text-shadow` / `box-shadow`
- Animated gradient borders on cards
- SVG "drip" section dividers echoing the slime typography
- Hover states that light up like blacklight ink
- All animation gated behind `prefers-reduced-motion`

## Architecture

- **Stack:** Vite + React + React Router. Plain CSS with custom properties (no
  UI framework).
- **State:** two React contexts —
  - `CartContext`: items, quantities, add/remove/update, total
  - `PostsContext`: meals and workouts, seeded demo data + user-created posts
- **Persistence:** contexts sync to `localStorage` (`iguanagains-cart`,
  `iguanagains-posts`). On first visit (or corrupt/missing storage), seed data
  loads. All storage access wrapped in try/catch with in-memory fallback.
- **Deploy target:** static build for Netlify/Vercel/GitHub Pages.

### Component layout

```
src/
  main.jsx, App.jsx (router + providers)
  context/CartContext.jsx, PostsContext.jsx
  data/seed.js            (demo meals, workouts, products)
  components/             (NavBar, CartDrawer, ProductCard, MealCard,
                           WorkoutCard, PostForm, DripDivider, Footer, ...)
  pages/Home.jsx, Meals.jsx, Workouts.jsx, Store.jsx, Checkout.jsx
  styles/                 (tokens.css, global.css, per-page styles)
```

## Pages

### Home
- Full-screen hero: `852.png` (squat iguana) centered with radial glow,
  gradient glowing headline + CTA button → Store.
- Brand stats strip (joke stats, e.g., "10,000+ scales gained").
- Featured products strip (3 items) and a featured meal + workout.
- "Join the Cold-Blooded Club" section featuring `851.png` (flex iguana) with a
  fake newsletter signup (validates email, shows fun confirmation, no network).

### Meals
- Card grid: name, icon/emoji, calories, macros (protein/carbs/fat), description.
- "Post a Meal" form in a modal: name, description, calories, macros. Saves to PostsContext → localStorage; appears instantly in grid.
- ~6 seeded meals (e.g., "Cricket Protein Power Bowl," "Basking Rock Burrito").

### Workouts
- Card grid: name, duration, difficulty badge, exercise list, description.
- "Post a Workout" form in a modal: name, duration, difficulty, exercises
  (add-row list).
- ~6 seeded workouts (e.g., "Tail Whip HIIT," "Leg Day of Doom,"
  "Cold-Blooded Chest Crusher").

### Store
- ~8 products, filter tabs: All / Merch / Supplements.
- Merch: Scale Mail Tank Top, blacklight posters of the two actual assets,
  snapback, etc. Poster products use `851.png`/`852.png` as their product art.
- Supplements: Reptile Rage Pre-Workout, Cold-Blooded Creatine, Shed Protein, etc.
- Product cards: art/icon, name, price, add-to-cart with neon feedback.

### Cart & Checkout
- Slide-out cart drawer, opened from nav cart badge (shows item count).
- Quantity +/- controls, remove, neon-glow total.
- "Checkout" → fake confirmation screen ("Order received. The iguana is flexing
  in your honor."), clears cart.

## Error Handling & Edge Cases

- Form validation inline: required fields, numeric macros/duration ≥ 0; invalid
  fields get a neon-red glow + message.
- localStorage unavailable/corrupt → fall back to seed data in memory.
- Empty states (e.g., cart empty, no posts after deletion) get iguana-flavored
  copy.
- Responsive: grids collapse to single column on mobile; nav collapses to a
  compact menu; hero scales.

## Testing

- **Vitest + React Testing Library**:
  - Cart logic: add, remove, quantity update, total math, persistence.
  - Posts: create meal/workout, validation, persistence, seed-on-first-load.
- Visual/interaction polish verified manually in the browser at the end.

## Content Inventory (seeded)

- 6 meals, 6 workouts, 8 products (4 merch / 4 supplements) — all named and
  written in the meme-heavy brand voice during implementation.
