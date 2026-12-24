import { db, hashPassword } from './db.js'

// Comptes d'essai, pour cet ordinateur seulement. Ne jamais les créer sur un site en ligne.
if (process.env.NODE_ENV === 'production') throw new Error('Pas de comptes d’essai sur un site en ligne.')

const accounts = [
  { email: 'admin@example.test', password: 'admin-essai', name: 'Admin', role: 'admin', premium: 'active' },
  { email: 'test@gmail.com', password: 'test', name: 'Test', role: 'user', premium: 'active' },
  { email: 'membre@example.test', password: 'membre-essai', name: 'Membre', role: 'user', premium: 'none' },
]

for (const { email, password, name, role, premium } of accounts) {
  db.prepare('INSERT INTO users (email, password, name, role, premium) VALUES (?, ?, ?, ?, ?) ON CONFLICT (email) DO NOTHING').run(email, await hashPassword(password), name, role, premium)
}
console.log('Comptes d’essai prêts : voir backend/src/seed.js')
