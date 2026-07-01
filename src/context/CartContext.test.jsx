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
