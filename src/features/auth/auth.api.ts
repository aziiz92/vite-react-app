import type { User } from '../../shared/api/types'
import { apiFetch } from '../../shared/api/client'
import { getAuthToken } from '../../shared/api/storage'
import { sleep } from '../../shared/utils/sleep'
import { createApiError } from '../../shared/api/errors'

export type LoginInput = {
  email: string
  password: string
}

export type LoginResult = {
  token: string
  user: User
}

function hasBackend(): boolean {
  const base = (import.meta.env.VITE_API_URL as string | undefined) ?? ''
  return base.trim().length > 0
}

export async function loginRequest(input: LoginInput): Promise<LoginResult> {
  if (hasBackend()) {
    return apiFetch<LoginResult>('/login', { method: 'POST', body: input })
  }
  return mockLogin(input)
}

export async function meRequest(): Promise<User> {
  if (hasBackend()) {
    return apiFetch<User>('/me')
  }
  return mockMe()
}

async function mockLogin(input: LoginInput): Promise<LoginResult> {
  await sleep(450)
  const email = input.email.trim().toLowerCase()
  if (!email) {
    throw createApiError({ status: 400, message: 'Email is required.' })
  }
  return {
    token: `mock_${btoa(`${email}:${Date.now()}`)}`,
    user: { id: 'u_demo', email, name: 'Demo User' },
  }
}

async function mockMe(): Promise<User> {
  await sleep(250)
  const token = getAuthToken()
  if (!token) throw createApiError({ status: 401, message: 'Not authenticated.' })
  return { id: 'u_demo', email: 'demo@example.com', name: 'Demo User' }
}

