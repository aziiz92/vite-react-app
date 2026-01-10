import { createApiError } from './errors'
import type { ApiError } from './errors'
import { getAuthToken } from './storage'

type ApiFetchOptions = Omit<RequestInit, 'body' | 'headers'> & {
  headers?: HeadersInit
  body?: unknown
}

function joinUrl(baseUrl: string, path: string): string {
  if (/^https?:\/\//i.test(path)) return path
  if (!baseUrl) return path
  const base = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl
  const next = path.startsWith('/') ? path : `/${path}`
  return `${base}${next}`
}

async function safeParseJson(response: Response): Promise<unknown> {
  const contentType = response.headers.get('content-type') ?? ''
  if (!contentType.toLowerCase().includes('application/json')) return null
  try {
    return await response.json()
  } catch {
    return null
  }
}

export async function apiFetch<T>(path: string, options: ApiFetchOptions = {}): Promise<T> {
  const baseUrl = (import.meta.env.VITE_API_URL as string | undefined) ?? ''
  const url = joinUrl(baseUrl, path)

  const headers = new Headers(options.headers)
  if (!headers.has('accept')) headers.set('accept', 'application/json')

  const token = getAuthToken()
  if (token && !headers.has('authorization')) headers.set('authorization', `Bearer ${token}`)

  const method = options.method?.toUpperCase() ?? 'GET'

  let body: BodyInit | undefined
  if (options.body !== undefined && options.body !== null) {
    if (
      typeof options.body === 'string' ||
      options.body instanceof FormData ||
      options.body instanceof Blob ||
      options.body instanceof URLSearchParams ||
      options.body instanceof ArrayBuffer
    ) {
      body = options.body as BodyInit
    } else {
      body = JSON.stringify(options.body)
      if (!headers.has('content-type')) headers.set('content-type', 'application/json')
    }
  }

  const response = await fetch(url, {
    ...options,
    method,
    headers,
    body,
  })

  if (response.status === 204) return undefined as T

  const json = await safeParseJson(response)

  if (!response.ok) {
    const message =
      (json && typeof json === 'object' && 'message' in json && typeof (json as any).message === 'string'
        ? (json as any).message
        : response.statusText) || 'Request failed.'

    const error: ApiError = createApiError({
      status: response.status,
      message,
      details: json,
    })
    throw error
  }

  if (json !== null) return json as T

  const text = await response.text().catch(() => '')
  return (text as unknown) as T
}

