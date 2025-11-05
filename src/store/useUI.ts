import { create } from 'zustand';

interface UIState {
  menuOpen: boolean;
  notificationsOpen: boolean;
  cartOpen: boolean;
  thankYouOpen: boolean;
  openMenu: () => void;
  closeMenu: () => void;
  toggleMenu: () => void;
  openNotifications: () => void;
  closeNotifications: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  openThankYou: () => void;
  closeThankYou: () => void;
}

export const useUI = create<UIState>((set, get) => ({
  menuOpen: false,
  notificationsOpen: false,
  cartOpen: false,
  thankYouOpen: false,
  openMenu: () => set({ menuOpen: true }),
  closeMenu: () => set({ menuOpen: false }),
  toggleMenu: () => set({ menuOpen: !get().menuOpen }),
  openNotifications: () => set({ notificationsOpen: true }),
  closeNotifications: () => set({ notificationsOpen: false }),
  openCart: () => set({ cartOpen: true }),
  closeCart: () => set({ cartOpen: false }),
  toggleCart: () => set({ cartOpen: !get().cartOpen }),
  openThankYou: () => set({ thankYouOpen: true }),
  closeThankYou: () => set({ thankYouOpen: false }),
}));
