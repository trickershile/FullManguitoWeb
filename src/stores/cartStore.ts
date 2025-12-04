import { create } from 'zustand'

export type CartItem = {
  product_id: string
  name: string
  price: number
  image_url?: string
  qty: number
}

type CartState = {
  items: CartItem[]
  addItem: (item: Omit<CartItem, 'qty'>, qty?: number) => void
  removeItem: (product_id: string) => void
  updateQty: (product_id: string, qty: number) => void
  clear: () => void
  total: () => number
  count: () => number
}

const persisted = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('fm_cart') || '[]') : []

export const useCartStore = create<CartState>((set, get) => ({
  items: persisted,
  addItem: (item, qty = 1) => set((state) => {
    const existing = state.items.find(i => i.product_id === item.product_id)
    let items
    if (existing) {
      items = state.items.map(i => i.product_id === item.product_id ? { ...i, qty: i.qty + qty } : i)
    } else {
      items = [...state.items, { ...item, qty }]
    }
    if (typeof window !== 'undefined') localStorage.setItem('fm_cart', JSON.stringify(items))
    return { items }
  }),
  removeItem: (product_id) => set((state) => {
    const items = state.items.filter(i => i.product_id !== product_id)
    if (typeof window !== 'undefined') localStorage.setItem('fm_cart', JSON.stringify(items))
    return { items }
  }),
  updateQty: (product_id, qty) => set((state) => {
    const items = state.items.map(i => i.product_id === product_id ? { ...i, qty: Math.max(1, qty) } : i)
    if (typeof window !== 'undefined') localStorage.setItem('fm_cart', JSON.stringify(items))
    return { items }
  }),
  clear: () => set(() => {
    if (typeof window !== 'undefined') localStorage.removeItem('fm_cart')
    return { items: [] }
  }),
  total: () => get().items.reduce((sum, i) => sum + i.price * i.qty, 0),
  count: () => get().items.reduce((sum, i) => sum + i.qty, 0),
}))

