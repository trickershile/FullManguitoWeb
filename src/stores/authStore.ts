import { create } from 'zustand'
import { supabase, User } from '../lib/supabase'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  checkAuth: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  login: async (email: string, password: string) => {
    set({ isLoading: true, error: null })
    try {
      const emailTrim = (email || '').trim()
      const passTrim = (password || '').trim()
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('email', emailTrim)
        .eq('password_hash', passTrim)
        .maybeSingle()

      if (error) throw error
      if (!data) throw new Error('Credenciales inválidas')

      set({ user: data, isAuthenticated: true, isLoading: false })
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false })
      throw error
    }
  },

  logout: async () => {
    set({ isLoading: true })
    try {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
      set({ user: null, isAuthenticated: false, isLoading: false })
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false })
      throw error
    }
  },

  checkAuth: async () => {
    set({ isLoading: true })
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        // Get user data from users table
        const { data } = await supabase
          .from('users')
          .select('*')
          .eq('email', user.email)
          .maybeSingle()
        
        if (data) {
          set({ user: data, isAuthenticated: true })
        }
      }
    } catch (error) {
      set({ error: (error as Error).message })
    } finally {
      set({ isLoading: false })
    }
  }
}))
