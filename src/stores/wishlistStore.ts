import { create } from 'zustand'
import { supabase, isUuid } from '@/lib/supabase'
import { useAuthStore } from '@/stores/authStore'

interface WishlistDetails { name: string; price: number; image_url?: string }
interface WishlistState {
  items: Set<string>
  details: Record<string, WishlistDetails>
  has: (productId: string) => boolean
  add: (productId: string, details?: WishlistDetails) => Promise<void>
  remove: (productId: string) => Promise<void>
  toggle: (productId: string, details?: WishlistDetails) => Promise<void>
}

const STORAGE_KEY = 'wishlist_product_ids'
const DETAILS_KEY = 'wishlist_details'

function loadFromStorage(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return new Set()
    const arr = JSON.parse(raw) as string[]
    return new Set(arr)
  } catch {
    return new Set()
  }
}

function saveToStorage(setIds: Set<string>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(setIds)))
  } catch {}
}

export const useWishlistStore = create<WishlistState>((set, get) => ({
  items: loadFromStorage(),
  details: (() => {
    try {
      const raw = localStorage.getItem(DETAILS_KEY)
      return raw ? (JSON.parse(raw) as Record<string, WishlistDetails>) : {}
    } catch {
      return {}
    }
  })(),
  has: (productId: string) => get().items.has(productId),
  add: async (productId: string, details?: WishlistDetails) => {
    const next = new Set(get().items)
    next.add(productId)
    const nextDetails = { ...get().details }
    if (details) nextDetails[productId] = details
    set({ items: next, details: nextDetails })
    saveToStorage(next)
    try { localStorage.setItem(DETAILS_KEY, JSON.stringify(nextDetails)) } catch {}
    const { isAuthenticated, user } = useAuthStore.getState()
    if (isAuthenticated && user?.id && isUuid(productId)) {
      await supabase.from('wishlists').insert([{ user_id: user.id, product_id: productId }])
    }
  },
  remove: async (productId: string) => {
    const next = new Set(get().items)
    next.delete(productId)
    const nextDetails = { ...get().details }
    delete nextDetails[productId]
    set({ items: next, details: nextDetails })
    saveToStorage(next)
    try { localStorage.setItem(DETAILS_KEY, JSON.stringify(nextDetails)) } catch {}
    const { isAuthenticated, user } = useAuthStore.getState()
    if (isAuthenticated && user?.id && isUuid(productId)) {
      await supabase.from('wishlists').delete().eq('user_id', user.id).eq('product_id', productId)
    }
  },
  toggle: async (productId: string, details?: WishlistDetails) => {
    if (get().items.has(productId)) {
      await get().remove(productId)
    } else {
      await get().add(productId, details)
    }
  }
}))
