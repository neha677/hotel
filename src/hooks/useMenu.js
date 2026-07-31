import { useCallback, useEffect, useState } from 'react'
import { seedMenu } from '../data/seedMenu'

const STORAGE_KEY = 'restaurant-menu'

function loadMenu() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed
      }
    }
  } catch {
    // fall through to seed data
  }
  return seedMenu
}

function saveMenu(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

export function useMenu() {
  const [items, setItems] = useState(loadMenu)

  useEffect(() => {
    saveMenu(items)
  }, [items])

  const addItem = useCallback((item) => {
    const newItem = {
      ...item,
      id: crypto.randomUUID(),
      price: Number(item.price),
    }
    setItems((prev) => [...prev, newItem])
    return newItem
  }, [])

  const updateItem = useCallback((id, updates) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              ...updates,
              price: updates.price !== undefined ? Number(updates.price) : item.price,
            }
          : item,
      ),
    )
  }, [])

  const deleteItem = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const resetToSeed = useCallback(() => {
    setItems(seedMenu)
  }, [])

  return { items, addItem, updateItem, deleteItem, resetToSeed }
}
