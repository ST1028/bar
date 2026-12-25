import { create } from 'zustand';
import type { CartItem } from '../types';

export type CartLine = CartItem & { lineId: number };
let nextLine = 0;

interface CartState {
  items: CartLine[];
  selectedPatronId: string | null;
  onItemAdded?: () => void;
  addItem: (item: CartItem) => void;
  removeItem: (lineId: number) => void;
  updateQuantity: (lineId: number, quantity: number) => void;
  updateRemarks: (lineId: number, remarks: string) => void;
  clearCart: () => void;
  setSelectedPatronId: (patronId: string | null) => void;
  setOnItemAdded: (callback: () => void) => void;
  getTotalAmount: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  selectedPatronId: null,
  onItemAdded: undefined,
  
  addItem: (newItem) =>
    set((state) => {
      const existingItemIndex = state.items.findIndex(
        (item) => item.menuId === newItem.menuId && item.blendId === newItem.blendId &&
          (item.remarks || '') === (newItem.remarks || '')
      );
      
      let updatedItems;
      if (existingItemIndex >= 0) {
        updatedItems = [...state.items];
        const existing = state.items[existingItemIndex];
        updatedItems[existingItemIndex] = { ...existing, quantity: existing.quantity + newItem.quantity };
      } else {
        updatedItems = [...state.items, { ...newItem, lineId: ++nextLine }];
      }
      
      // Trigger animation callback if set
      if (state.onItemAdded) {
        state.onItemAdded();
      }
      
      return { items: updatedItems };
    }),
  
  removeItem: (lineId) =>
    set((state) => ({
      items: state.items.filter((item) => item.lineId !== lineId),
    })),
  
  updateQuantity: (lineId, quantity) =>
    set((state) => ({
      items: state.items.map((item) =>
        item.lineId === lineId ? { ...item, quantity } : item
      ),
    })),
  
  updateRemarks: (lineId, remarks) =>
    set((state) => ({
      items: state.items.map((item) =>
        item.lineId === lineId ? { ...item, remarks } : item
      ),
    })),
  
  clearCart: () => set({ items: [], selectedPatronId: null }),
  
  setSelectedPatronId: (patronId) => set({ selectedPatronId: patronId }),
  
  setOnItemAdded: (callback) => set({ onItemAdded: callback }),
  
  getTotalAmount: () => {
    const { items } = get();
    return items.reduce((total, item) => total + item.price * item.quantity, 0);
  },
  
  getItemCount: () => {
    const { items } = get();
    return items.reduce((count, item) => count + item.quantity, 0);
  },
}));