import { useSyncExternalStore } from 'react'
import type { Language } from './i18n'

export type Member = { email: string; name: string; role: 'user' | 'admin'; premium: 'none' | 'requested' | 'active' }
export type Translated = Record<Language, string>
export type LiveQuestion = { question: Translated; answers: Translated[]; why: Translated }
export type VisitorCase = { id: number; audience: 'kids' | 'adults'; chapter: string; situation: string; reaction: string; reply: string; status: 'pending' | 'published' | 'hidden'; createdAt: string; author: string | null }
export type LiveGame = {
  code: string
  title: string
  phase: 'lobby' | 'question' | 'reveal' | 'end'
  current: number
  total: number
  players: Array<{ id: string; name: string; score: number; rank: number }>
  question?: { question: Translated; answers: Translated[]; why?: Translated; correct?: number; counts?: number[] }
  answered?: number
  remainingMs?: number
  me?: { id: string; name: string; rank: number; answer: number | null; points: number | null; score: number }
}

/** `offline` : le serveur ne répond pas. Les autres codes viennent du serveur. */
export class ApiError extends Error {
  readonly code: string
  constructor(code: string) {
    super(code)
    this.code = code
  }
}

const tokenKey = 'first-aid-token'
const memberKey = 'first-aid-member'
const listeners = new Set<() => void>()
let member = readMember()

function readMember(): Member | null {
  try {
    return localStorage.getItem(tokenKey) ? JSON.parse(localStorage.getItem(memberKey) ?? 'null') as Member | null : null
  } catch {
    return null
  }
}

function setMember(next: Member | null) {
  if (next) localStorage.setItem(memberKey, JSON.stringify(next))
  else {
    localStorage.removeItem(memberKey)
    localStorage.removeItem(tokenKey)
  }
  member = next
  listeners.forEach((listener) => listener())
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

/** Le membre connecté au serveur, ou `null`. */
export const useMember = () => useSyncExternalStore(subscribe, () => member)
export const isPremium = (item: Member | null) => item?.premium === 'active'

export async function api<T = unknown>(method: 'GET' | 'POST' | 'PATCH' | 'DELETE', path: string, body?: unknown, player?: string): Promise<T> {
  const token = localStorage.getItem(tokenKey)
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (token) headers.Authorization = `Bearer ${token}`
  if (player) headers['X-Player'] = player
  let status: number
  let data: { error?: string }
  try {
    const response = await fetch(`/api${path}`, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) })
    status = response.status
    data = await response.json()
  } catch {
    throw new ApiError('offline')
  }
  if (status >= 400) {
    if (data.error === 'login_required') setMember(null)
    throw new ApiError(data.error ?? 'server')
  }
  return data as T
}

export const errorCode = (error: unknown) => (error instanceof ApiError ? error.code : 'server')

async function openSession(path: string, body: unknown) {
  const { token, user } = await api<{ token: string; user: Member }>('POST', path, body)
  localStorage.setItem(tokenKey, token)
  setMember(user)
}

export const signIn = (email: string, password: string) => openSession('/login', { email, password })
export const registerMember = (email: string, password: string, name: string) => openSession('/register', { email, password, name })

export function signOut() {
  if (member) void api('POST', '/logout').catch(() => undefined)
  setMember(null)
}

/** Relit les droits du membre : l'admin a pu activer Premium entre-temps. */
export async function refreshMember() {
  if (member) await api<Member>('GET', '/me').then(setMember).catch(() => undefined)
}

export async function requestPremium() {
  setMember(await api<Member>('POST', '/premium-request'))
}
