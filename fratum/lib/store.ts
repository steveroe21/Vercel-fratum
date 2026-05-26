import { create } from 'zustand'

export type Product = {
  id: string
  name: string
  price: number
  category: string
  tag: string
  sizes: string[]
  description: string
  material: string
  color: string
  image: string
}

export type CartItem = {
  product: Product
  size: string
  quantity: number
}

type CartStore = {
  items: CartItem[]
  isOpen: boolean
  addItem: (product: Product, size: string) => void
  removeItem: (id: string, size: string) => void
  updateQuantity: (id: string, size: string, qty: number) => void
  toggleCart: () => void
  closeCart: () => void
  total: () => number
  count: () => number
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  isOpen: false,
  addItem: (product, size) => {
    const items = get().items
    const existing = items.find(i => i.product.id === product.id && i.size === size)
    if (existing) {
      set({ items: items.map(i => i.product.id === product.id && i.size === size ? { ...i, quantity: i.quantity + 1 } : i) })
    } else {
      set({ items: [...items, { product, size, quantity: 1 }], isOpen: true })
    }
  },
  removeItem: (id, size) => set({ items: get().items.filter(i => !(i.product.id === id && i.size === size)) }),
  updateQuantity: (id, size, qty) => {
    if (qty <= 0) { get().removeItem(id, size); return }
    set({ items: get().items.map(i => i.product.id === id && i.size === size ? { ...i, quantity: qty } : i) })
  },
  toggleCart: () => set({ isOpen: !get().isOpen }),
  closeCart: () => set({ isOpen: false }),
  total: () => get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
  count: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
}))
