import { mkdirSync } from 'node:fs'
import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'
import { DatabaseSync } from 'node:sqlite'

const scryptAsync = promisify(scrypt)
const file = process.env.DATABASE_FILE ?? fileURLToPath(new URL('../data/first-aid.db', import.meta.url))
if (file !== ':memory:') mkdirSync(dirname(file), { recursive: true })

export const db = new DatabaseSync(file)
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    password TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'user',
    premium TEXT NOT NULL DEFAULT 'none', -- none, requested, active
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS sessions (
    token TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires_at INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS quizzes (
    id INTEGER PRIMARY KEY,
    owner_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    questions TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS cases (
    id INTEGER PRIMARY KEY,
    author_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    anonymous INTEGER NOT NULL DEFAULT 1,
    audience TEXT NOT NULL DEFAULT 'adults', -- adults, kids
    chapter TEXT NOT NULL,
    situation TEXT NOT NULL,
    reaction TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending', -- pending, published, hidden
    reply TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`)

// Base créée avant les histoires des petits : on ajoute la colonne.
if (!db.prepare('PRAGMA table_info(cases)').all().some(({ name }) => name === 'audience')) db.exec("ALTER TABLE cases ADD COLUMN audience TEXT NOT NULL DEFAULT 'adults'")

export const normalizeEmail = (email) => String(email).trim().toLowerCase()

export async function hashPassword(password) {
  const salt = randomBytes(16)
  const key = await scryptAsync(password, salt, 64)
  return `${salt.toString('hex')}:${key.toString('hex')}`
}

export async function checkPassword(password, stored) {
  const [salt, key] = stored.split(':').map((part) => Buffer.from(part, 'hex'))
  return timingSafeEqual(key, await scryptAsync(password, salt, 64))
}

// On garde seulement l'empreinte du jeton : une copie de la base ne permet pas de se connecter.
const hashToken = (token) => createHash('sha256').update(token).digest('hex')
const sessionDays = 30

export function openSession(userId) {
  const token = randomBytes(32).toString('base64url')
  db.prepare('DELETE FROM sessions WHERE expires_at < ?').run(Date.now())
  db.prepare('INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)').run(hashToken(token), userId, Date.now() + sessionDays * 86_400_000)
  return token
}

export const closeSession = (token) => db.prepare('DELETE FROM sessions WHERE token = ?').run(hashToken(token))

export const findSessionUser = (token) => db.prepare('SELECT users.* FROM sessions JOIN users ON users.id = sessions.user_id WHERE token = ? AND expires_at > ?').get(hashToken(token), Date.now())
