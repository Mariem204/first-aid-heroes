import { keepGuestAdultScores } from './adult/progress'
import { ApiError, registerMember, signIn, signOut } from './api'
import { emptyHeroProfile, loadProfile, mergeProgress, notifyProfileChange, storeProfile, takeGuestProfile, type HeroProfile } from './user'

// Les comptes par email sont aussi sur le serveur (quiz en direct, cas vécus, Premium).
// Sans serveur, le compte gardé dans ce navigateur suffit pour jouer aux missions.
// Le mot de passe n'est jamais écrit en clair : on garde seulement une empreinte.

export const demoAccount = { email: 'test@gmail.com', password: 'test' }

type StoredAccount = { salt: string; hash: string }
const accountsKey = 'first-aid-accounts'
const childAccount = 'child'

const normalize = (email: string) => email.trim().toLowerCase()

function readAccounts(): Record<string, StoredAccount> {
  try {
    return JSON.parse(localStorage.getItem(accountsKey) ?? '{}') as Record<string, StoredAccount>
  } catch {
    return {}
  }
}

async function hashPassword(password: string, salt: string) {
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: encoder.encode(salt), iterations: 210_000 }, key, 256)
  return Array.from(new Uint8Array(bits), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

/** Ouvre le compte et y ajoute ce que l'enfant vient de faire en invité. */
function openAccount(id: string, details: Partial<HeroProfile> = {}) {
  const saved = loadProfile(id) ?? { ...emptyHeroProfile, ...details }
  storeProfile(id, mergeProgress(saved, takeGuestProfile()))
  localStorage.setItem('first-aid-account', id)
  keepGuestAdultScores()
  notifyProfileChange()
}

export function openChildAccount() {
  signOut()
  openAccount(childAccount)
}

export async function createParentAccount(email: string, password: string, childName: string, parentName: string): Promise<boolean> {
  const id = normalize(email)
  const accounts = readAccounts()
  if (id === demoAccount.email || Object.hasOwn(accounts, id)) return false
  try {
    await registerMember(id, password, parentName)
  } catch (error) {
    if (error instanceof ApiError && error.code === 'email_taken') return false
    signOut()
    // Serveur éteint : le compte reste dans ce navigateur, et passera au serveur à la prochaine connexion.
  }
  const salt = crypto.randomUUID()
  const hash = await hashPassword(password, salt)
  localStorage.setItem(accountsKey, JSON.stringify({ ...accounts, [id]: { salt, hash } }))
  // L'ancienne version gardait ici le mot de passe en clair.
  localStorage.removeItem('first-aid-parent-profile')
  openAccount(id, { accountType: 'parent', displayName: childName.trim() })
  return true
}

async function checkLocalAccount(id: string, password: string) {
  if (id === demoAccount.email) {
    return password === demoAccount.password
  }
  const accounts = readAccounts()
  return Object.hasOwn(accounts, id) && (await hashPassword(password, accounts[id].salt)) === accounts[id].hash
}

export async function logIn(email: string, password: string): Promise<'ok' | 'wrong' | 'too_many'> {
  const id = normalize(email)
  try {
    await signIn(id, password)
  } catch (error) {
    if (error instanceof ApiError && error.code === 'too_many') return 'too_many'
    if (!(await checkLocalAccount(id, password))) return 'wrong'
    signOut()
    // Compte créé avant le serveur : on l'y ajoute.
    const name = loadProfile(id)?.displayName || id.split('@')[0]
    if (id !== demoAccount.email) await registerMember(id, password, name).catch(() => undefined)
  }
  openAccount(id)
  return 'ok'
}

export function logOut() {
  localStorage.removeItem('first-aid-account')
  signOut()
  notifyProfileChange()
}
