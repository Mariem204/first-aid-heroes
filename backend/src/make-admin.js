import { db, normalizeEmail } from './db.js'

// Usage : npm run admin -- adresse@email.com (le compte doit déjà exister)
const email = normalizeEmail(process.argv[2] ?? '')
const { changes } = db.prepare("UPDATE users SET role = 'admin' WHERE email = ?").run(email)
console.log(changes ? 'Ce compte est maintenant admin.' : 'Aucun compte avec cette adresse : crée d’abord le compte sur le site.')
process.exitCode = changes ? 0 : 1
