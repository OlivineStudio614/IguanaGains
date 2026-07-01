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
