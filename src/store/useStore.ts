import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Product = { id: string; title: string; price: number; image?: string; categoryId?: string };
export type CartItem = { productId: string; qty: number };

interface AppState {
  products: Product[];
  categories: { id: string; title: string }[];
  cart: CartItem[];
  wishlist: string[];
  orders: { id: string; items: CartItem[]; total: number; date: string }[];
  addresses: { id: string; label: string; line1: string; city: string; pincode: string }[];
  selectedAddressId?: string;
  addToCart: (productId: string, qty?: number) => void;
  toggleWishlist: (productId: string) => void;
  clearCart: () => void;
  setAddress: (address: { id: string; label: string; line1: string; city: string; pincode: string }) => void;
  selectAddress: (id: string) => void;
  placeOrder: () => void;
}

const initialProducts: Product[] = Array.from({ length: 20 }).map((_, i) => ({ id: `p${i+1}`, title: `Product ${i+1}`, price: 999 + i * 10, categoryId: `c${(i % 5) + 1}` }));
const initialCategories = Array.from({ length: 5 }).map((_, i) => ({ id: `c${i+1}`, title: `Category ${i+1}` }));

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      products: initialProducts,
      categories: initialCategories,
      cart: [],
      wishlist: [],
      orders: [],
      addresses: [
        { id: 'a1', label: 'Home', line1: '221B Baker Street', city: 'London', pincode: 'NW1' },
        { id: 'a2', label: 'Office', line1: '42 Wallaby Way', city: 'Sydney', pincode: '2000' },
      ],
      selectedAddressId: 'a1',
      addToCart: (productId, qty = 1) => {
        const cart = [...get().cart];
        const idx = cart.findIndex(ci => ci.productId === productId);
        if (idx >= 0) cart[idx].qty += qty; else cart.push({ productId, qty });
        set({ cart });
      },
      toggleWishlist: (productId) => {
        const wl = new Set(get().wishlist);
        wl.has(productId) ? wl.delete(productId) : wl.add(productId);
        set({ wishlist: Array.from(wl) });
      },
      clearCart: () => set({ cart: [] }),
      setAddress: (address) => {
        const exists = get().addresses.find(a => a.id === address.id);
        const addresses = exists
          ? get().addresses.map(a => (a.id === address.id ? address : a))
          : [...get().addresses, address];
        set({ addresses, selectedAddressId: address.id });
      },
      selectAddress: (id) => set({ selectedAddressId: id }),
      placeOrder: () => {
        const { cart, products, orders } = get();
        const total = cart.reduce((sum, ci) => {
          const p = products.find(pp => pp.id === ci.productId);
          return sum + (p?.price || 0) * ci.qty;
        }, 0);
        const id = 'o' + (orders.length + 1);
        const newOrder = { id, items: cart, total, date: new Date().toISOString() };
        set({ orders: [newOrder, ...orders], cart: [] });
      },
    }),
    { name: 'rudram-store', storage: createJSONStorage(() => AsyncStorage) }
  )
);
