import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useCartStore = create(persist((set, get) => ({
  items: [],
  isOpen: false,

  addItem: (saree) => {
    const items = get().items
    const existing = items.find(i => i.id === saree.id)
    if (existing) {
      set({ items: items.map(i => i.id === saree.id ? { ...i, qty: i.qty + 1 } : i) })
    } else {
      set({ items: [...items, { ...saree, qty: 1 }] })
    }
  },

  removeItem: (id) => set({ items: get().items.filter(i => i.id !== id) }),

  updateQty: (id, qty) => {
    if (qty < 1) { get().removeItem(id); return }
    set({ items: get().items.map(i => i.id === id ? { ...i, qty } : i) })
  },

  clearCart: () => set({ items: [] }),

  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),

  get total() {
    return get().items.reduce((sum, i) => sum + i.price * i.qty, 0)
  },

  get count() {
    return get().items.reduce((sum, i) => sum + i.qty, 0)
  },
}), { name: 'saree-cart', skipHydration: true }))
