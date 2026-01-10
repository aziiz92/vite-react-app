import type { ReactNode } from 'react'
import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react'
import type { User } from '../../shared/api/types'
import { getAuthToken, removeAuthToken, setAuthToken } from '../../shared/api/storage'
import { loginRequest, meRequest } from '../../features/auth/auth.api'

type AuthStatus = 'anonymous' | 'authenticated' | 'loading'

type AuthState = {
  status: AuthStatus
  token: string | null
  user: User | null
}

type AuthAction =
  | { type: 'INIT'; token: string | null }
  | { type: 'LOGIN_SUCCESS'; token: string; user: User | null }
  | { type: 'LOGOUT' }
  | { type: 'SET_USER'; user: User | null }

const initialState: AuthState = {
  status: 'loading',
  token: null,
  user: null,
}

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'INIT': {
      const token = action.token
      return {
        status: token ? 'authenticated' : 'anonymous',
        token,
        user: state.user,
      }
    }
    case 'LOGIN_SUCCESS': {
      return {
        status: 'authenticated',
        token: action.token,
        user: action.user,
      }
    }
    case 'LOGOUT': {
      return { status: 'anonymous', token: null, user: null }
    }
    case 'SET_USER': {
      return { ...state, user: action.user }
    }
    default: {
      return state
    }
  }
}

type LoginInput = { email: string; password: string }

type AuthContextValue = {
  state: AuthState
  login: (input: LoginInput) => Promise<void>
  logout: () => void
  setUser: (user: User | null) => void
  fetchMe: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState)

  useEffect(() => {
    dispatch({ type: 'INIT', token: getAuthToken() })
  }, [])

  const setUserValue = useCallback((user: User | null) => {
    dispatch({ type: 'SET_USER', user })
  }, [])

  const logout = useCallback(() => {
    removeAuthToken()
    dispatch({ type: 'LOGOUT' })
  }, [])

  const login = useCallback(async (input: LoginInput) => {
    const result = await loginRequest(input)
    setAuthToken(result.token)
    dispatch({ type: 'LOGIN_SUCCESS', token: result.token, user: result.user })
  }, [])

  const fetchMe = useCallback(async () => {
    if (!state.token) return
    const me = await meRequest()
    dispatch({ type: 'SET_USER', user: me })
  }, [state.token])

  useEffect(() => {
    if (state.status !== 'authenticated') return
    if (state.user) return
    fetchMe().catch(() => {
      // If fetching the current user fails (expired token, etc), reset auth.
      removeAuthToken()
      dispatch({ type: 'LOGOUT' })
    })
  }, [fetchMe, state.status, state.user])

  const value = useMemo<AuthContextValue>(
    () => ({
      state,
      login,
      logout,
      setUser: setUserValue,
      fetchMe,
    }),
    [fetchMe, login, logout, setUserValue, state],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used within <AuthProvider>.')
  }
  return ctx
}
