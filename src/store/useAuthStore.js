import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  token: null,
  user: null,
  isGuest: false,
  isAuthenticated: false,

  login: (token, user) => set({
    token,
    user,
    isGuest: false,
    isAuthenticated: true,
  }),

  loginAsGuest: () => set({
    token: 'guest-token',
    user: { name: 'Guest User', email: 'guest@srm.edu.in', regNo: 'GUEST001' },
    isGuest: true,
    isAuthenticated: true,
  }),

  logout: () => set({
    token: null,
    user: null,
    isGuest: false,
    isAuthenticated: false,
  }),

  setUser: (user) => set({ user }),
}));
