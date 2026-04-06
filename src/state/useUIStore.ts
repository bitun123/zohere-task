

import { create } from 'zustand';
import { Role, Page } from '../types';

interface UIState {
  role: Role;
  darkMode: boolean;
  sidebarOpen: boolean;

  setRole: (role: Role) => void;
  toggleDarkMode: () => void;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
}

// Persist darkMode preference
const savedDark = localStorage.getItem('finance_dark_mode');
const initialDark = savedDark !== null ? savedDark === 'true' : window.matchMedia('(prefers-color-scheme: dark)').matches;

// Apply dark class on html element immediately
if (initialDark) {
  document.documentElement.classList.add('dark');
} else {
  document.documentElement.classList.remove('dark');
}

export const useUIStore = create<UIState>((set) => ({
  role: 'admin',
  darkMode: initialDark,
  sidebarOpen: false,

  setRole: (role) => set({ role }),

  toggleDarkMode: () =>
    set((s) => {
      const next = !s.darkMode;
      if (next) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      localStorage.setItem('finance_dark_mode', String(next));
      return { darkMode: next };
    }),

  setSidebarOpen: (open) => set({ sidebarOpen: open }),

  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
}));
