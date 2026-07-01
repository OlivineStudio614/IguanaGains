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
