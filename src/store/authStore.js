import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      role: null,
      token: null,
      status: 'booting',
      hasHydrated: false,

      setBooting: () => set((state) => ({ ...state, status: 'booting' })),
      setAuth: (user, role, token) =>
        set({
          user: user ? { uid: user.uid, email: user.email } : null,
          role,
          token,
          status: 'authenticated',
        }),
      setAnonymous: () =>
        set({
          user: null,
          role: null,
          token: null,
          status: 'anonymous',
        }),
      finishHydration: () => set({ hasHydrated: true }),
      clear: () =>
        set({
          user: null,
          role: null,
          token: null,
          status: 'anonymous',
        }),
    }),
    {
      name: 'happi360-auth',
      partialize: (state) => ({
        role: state.role,
        user: state.user,
      }),
      onRehydrateStorage: () => (state) => {
        state?.finishHydration()
      },
    }
  )
)
