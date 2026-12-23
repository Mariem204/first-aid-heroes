import { emptyHeroProfile, loadProfile, mergeProgress, notifyProfileChange, storeProfile, takeGuestProfile, type HeroProfile } from './user'

// Comptes gardés dans ce navigateur, en attendant un vrai serveur.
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
  notifyProfileChange()
}

export const openChildAccount = () => openAccount(childAccount)

export async function createParentAccount(email: string, password: string, childName: string): Promise<boolean> {
  const id = normalize(email)
  const accounts = readAccounts()
  if (id === demoAccount.email || Object.hasOwn(accounts, id)) return false
  const salt = crypto.randomUUID()
  const hash = await hashPassword(password, salt)
  localStorage.setItem(accountsKey, JSON.stringify({ ...accounts, [id]: { salt, hash } }))
  // L'ancienne version gardait ici le mot de passe en clair.
  localStorage.removeItem('first-aid-parent-profile')
  openAccount(id, { accountType: 'parent', displayName: childName.trim() })
  return true
}

export async function logIn(email: string, password: string): Promise<boolean> {
  const id = normalize(email)
  if (id === demoAccount.email) {
    if (password !== demoAccount.password) return false
  } else {
    const accounts = readAccounts()
    if (!Object.hasOwn(accounts, id)) return false
    if ((await hashPassword(password, accounts[id].salt)) !== accounts[id].hash) return false
  }
  openAccount(id)
  return true
}

export function logOut() {
  localStorage.removeItem('first-aid-account')
  notifyProfileChange()
}
