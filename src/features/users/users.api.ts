import type { User } from '../../shared/api/types'
import { apiFetch } from '../../shared/api/client'
import { sleep } from '../../shared/utils/sleep'

function hasBackend(): boolean {
  const base = (import.meta.env.VITE_API_URL as string | undefined) ?? ''
  return base.trim().length > 0
}

export async function getUsers(): Promise<User[]> {
  if (hasBackend()) {
    return apiFetch<User[]>('/users')
  }
  return mockUsers()
}

async function mockUsers(): Promise<User[]> {
  await sleep(350)
  return [
    { id: 'u_1', email: 'demo@example.com', name: 'Demo User' },
    { id: 'u_2', email: 'ada.lovelace@example.com', name: 'Ada Lovelace' },
    { id: 'u_3', email: 'grace.hopper@example.com', name: 'Grace Hopper' },
    { id: 'u_4', email: 'alan.turing@example.com', name: 'Alan Turing' },
    { id: 'u_5', email: 'katherine.johnson@example.com', name: 'Katherine Johnson' },
  ]
}

