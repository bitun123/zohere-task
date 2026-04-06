

import { create } from 'zustand';
import {
  SessionUser,
  getSession,
  saveSession,
  attemptLogin,
  attemptSignup,
} from '../api/authApi';

interface AuthState {
  isAuthenticated: boolean;
  currentUser: SessionUser | null;

  login: (email: string, password: string) => { success: boolean; error?: string };
  signup: (name: string, email: string, password: string) => { success: boolean; error?: string };
  logout: () => void;
}

const restoredSession = getSession();

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: !!restoredSession,
  currentUser: restoredSession,

  login: (email, password) => {
    const result = attemptLogin(email, password);
    if (result.success) {
      set({ isAuthenticated: true, currentUser: result.user });
    }
    return result;
  },

  signup: (name, email, password) => {
    const result = attemptSignup(name, email, password);
    if (result.success) {
      set({ isAuthenticated: true, currentUser: result.user });
    }
    return result;
  },

  logout: () => {
    saveSession(null);
    set({ isAuthenticated: false, currentUser: null });
  },
}));
