import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, normalize, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { checkPassword, closeSession, db, findSessionUser, hashPassword, normalizeEmail, openSession } from './db.js'
import { advanceGame, answerGame, createGame, describeGame, endGame, GameError, getGame, joinGame, removePlayer } from './games.js'

class HttpError extends Error {
  constructor(status, code) {
    super(code)
    this.status = status
  }
}

const languages = ['fr', 'en', 'ar']
const maxBodyBytes = 300_000

// ---- Vérification des données reçues ----

function text(value, max, min = 1) {
  const clean = typeof value === 'string' ? value.trim() : ''
  if (clean.length < min || clean.length > max) throw new HttpError(400, 'invalid')
  return clean
}

const translated = (value, max, min = 1) => Object.fromEntries(languages.map((language) => [language, text(value?.[language], max, min)]))

function parseQuestions(list) {
  if (!Array.isArray(list) || list.length < 1 || list.length > 30) throw new HttpError(400, 'invalid')
  return list.map((item) => {
    if (!Array.isArray(item?.answers) || item.answers.length < 2 || item.answers.length > 4) throw new HttpError(400, 'invalid')
    return { question: translated(item.question, 300), answers: item.answers.map((answer) => translated(answer, 200)), why: translated(item.why, 500, 0) }
  })
}

// ---- Limite d'essais, pour ralentir ceux qui devinent un mot de passe ou un code ----

const attempts = new Map()

function limit(key, max, minutes) {
  const now = Date.now()
  if (attempts.size > 10_000) for (const [name, entry] of attempts) if (entry.until < now) attempts.delete(name)
  const entry = attempts.get(key)
  if (!entry || entry.until < now) attempts.set(key, { count: 1, until: now + minutes * 60_000 })
  else if ((entry.count += 1) > max) throw new HttpError(429, 'too_many')
}

// ---- Droits ----

const signedIn = ({ user }) => {
  if (!user) throw new HttpError(401, 'login_required')
  return user
}
const adminOnly = (context) => {
  if (signedIn(context).role !== 'admin') throw new HttpError(403, 'forbidden')
}
const premiumOnly = (context) => {
  const user = signedIn(context)
  if (user.premium !== 'active' && user.role !== 'admin') throw new HttpError(403, 'premium_required')
  return user
}
const hostOnly = (context, code) => {
  const game = getGame(code)
  if (signedIn(context).id !== game.ownerId) throw new HttpError(403, 'forbidden')
  return game
}

const publicUser = (user) => ({ email: user.email, name: user.name, role: user.role, premium: user.role === 'admin' ? 'active' : user.premium })
const publicCase = (row) => ({ id: row.id, audience: row.audience, chapter: row.chapter, situation: row.situation, reaction: row.reaction, reply: row.reply, status: row.status, createdAt: row.created_at, author: row.anonymous ? null : row.name })
const caseColumns = 'SELECT cases.*, users.name FROM cases JOIN users ON users.id = cases.author_id'
const readAudience = (value) => (value === 'kids' ? 'kids' : 'adults')
const unknownPassword = await hashPassword('aucun compte')

// ---- Adresses de l'API ----

const routes = [
  ['POST', '/api/register', async ({ body, ip }) => {
    limit(`register:${ip}`, 20, 60)
    const email = normalizeEmail(text(body.email, 200, 3))
    if (!/^[^\s@]+@[^\s@]+$/.test(email)) throw new HttpError(400, 'invalid')
    const name = text(body.name, 60)
    if (typeof body.password !== 'string' || body.password.length < 6 || body.password.length > 200) throw new HttpError(400, 'invalid')
    const password = await hashPassword(body.password)
    if (db.prepare('SELECT 1 FROM users WHERE email = ?').get(email)) throw new HttpError(409, 'email_taken')
    const { lastInsertRowid } = db.prepare('INSERT INTO users (email, name, password) VALUES (?, ?, ?)').run(email, name, password)
    return { token: openSession(lastInsertRowid), user: publicUser({ email, name, role: 'user', premium: 'none' }) }
  }],
  ['POST', '/api/login', async ({ body, ip }) => {
    const email = normalizeEmail(text(body.email, 200))
    limit(`login:${ip}:${email}`, 10, 15)
    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email)
    // Même durée et même réponse si le compte n'existe pas : on ne révèle pas qui est inscrit.
    const isValid = await checkPassword(String(body.password ?? '').slice(0, 200), user?.password ?? unknownPassword)
    if (!user || !isValid) throw new HttpError(401, 'wrong_login')
    return { token: openSession(user.id), user: publicUser(user) }
  }],
  ['POST', '/api/logout', ({ token }) => { if (token) closeSession(token) }],
  ['GET', '/api/me', (context) => publicUser(signedIn(context))],
  ['POST', '/api/premium-request', (context) => {
    const user = signedIn(context)
    db.prepare("UPDATE users SET premium = 'requested' WHERE id = ? AND premium = 'none'").run(user.id)
    return publicUser(findSessionUser(context.token))
  }],

  ['GET', '/api/quizzes', (context) => db.prepare('SELECT id, title, questions FROM quizzes WHERE owner_id = ? ORDER BY id DESC').all(signedIn(context).id).map(({ id, title, questions }) => ({ id, title, count: JSON.parse(questions).length }))],
  ['POST', '/api/quizzes', (context) => {
    const user = premiumOnly(context)
    const title = text(context.body.title, 80)
    const questions = parseQuestions(context.body.questions)
    if (db.prepare('SELECT COUNT(*) AS total FROM quizzes WHERE owner_id = ?').get(user.id).total >= 100) throw new HttpError(400, 'too_many_quizzes')
    const { lastInsertRowid } = db.prepare('INSERT INTO quizzes (owner_id, title, questions) VALUES (?, ?, ?)').run(user.id, title, JSON.stringify(questions))
    return { id: Number(lastInsertRowid) }
  }],
  ['DELETE', '/api/quizzes/:id', (context, id) => { db.prepare('DELETE FROM quizzes WHERE id = ? AND owner_id = ?').run(Number(id), signedIn(context).id) }],

  ['POST', '/api/games', (context) => {
    const user = premiumOnly(context)
    const quiz = db.prepare('SELECT * FROM quizzes WHERE id = ? AND owner_id = ?').get(Number(context.body.quizId), user.id)
    if (!quiz) throw new HttpError(404, 'not_found')
    return { code: createGame({ title: quiz.title, questions: JSON.parse(quiz.questions) }, user.id) }
  }],
  ['GET', '/api/games/:code', ({ user, player }, code) => {
    const game = getGame(code)
    return describeGame(game, { isHost: user?.id === game.ownerId && !player, key: player })
  }],
  ['POST', '/api/games/:code/join', ({ body, ip }, code) => {
    limit(`join:${ip}`, 200, 10)
    return { player: joinGame(getGame(code), text(body.name, 20)) }
  }],
  ['POST', '/api/games/:code/answer', ({ body, player }, code) => answerGame(getGame(code), player, body.question, body.answer)],
  ['POST', '/api/games/:code/next', (context, code) => advanceGame(hostOnly(context, code))],
  ['DELETE', '/api/games/:code/players/:id', (context, code, id) => removePlayer(hostOnly(context, code), id)],
  ['DELETE', '/api/games/:code', (context, code) => { hostOnly(context, code); endGame(code) }],

  ['GET', '/api/cases', ({ query }) => db.prepare(`${caseColumns} WHERE status = 'published' AND audience = ? ORDER BY cases.id DESC LIMIT 200`).all(readAudience(query.get('audience'))).map(publicCase)],
  ['GET', '/api/cases/mine', (context) => db.prepare(`${caseColumns} WHERE author_id = ? AND audience = ? ORDER BY cases.id DESC`).all(signedIn(context).id, readAudience(context.query.get('audience'))).map(publicCase)],
  ['POST', '/api/cases', (context) => {
    const user = signedIn(context)
    const { body } = context
    limit(`case:${user.id}`, 10, 60)
    const audience = readAudience(body.audience)
    // L'histoire d'un enfant est toujours publiée sans nom.
    const isAnonymous = audience === 'kids' || body.anonymous !== false
    db.prepare('INSERT INTO cases (author_id, audience, anonymous, chapter, situation, reaction) VALUES (?, ?, ?, ?, ?, ?)').run(user.id, audience, isAnonymous ? 1 : 0, text(body.chapter, 40), text(body.situation, 2000, 10), text(body.reaction, 2000, 3))
  }],

  ['GET', '/api/admin', (context) => {
    adminOnly(context)
    return {
      cases: db.prepare(`${caseColumns} ORDER BY status = 'pending' DESC, cases.id DESC`).all().map(publicCase),
      members: db.prepare("SELECT id, name, email, premium FROM users WHERE role = 'user' ORDER BY premium = 'requested' DESC, id DESC").all(),
    }
  }],
  ['PATCH', '/api/admin/cases/:id', (context, id) => {
    adminOnly(context)
    const { status, reply } = context.body
    if (!['pending', 'published', 'hidden'].includes(status)) throw new HttpError(400, 'invalid')
    const { changes } = db.prepare('UPDATE cases SET status = ?, reply = ? WHERE id = ?').run(status, text(reply, 3000, 0), Number(id))
    if (!changes) throw new HttpError(404, 'not_found')
  }],
  ['DELETE', '/api/admin/cases/:id', (context, id) => { adminOnly(context); db.prepare('DELETE FROM cases WHERE id = ?').run(Number(id)) }],
  ['PATCH', '/api/admin/members/:id', (context, id) => {
    adminOnly(context)
    db.prepare("UPDATE users SET premium = ? WHERE id = ? AND role = 'user'").run(context.body.premium === true ? 'active' : 'none', Number(id))
  }],
].map(([method, path, handler]) => ({ method, handler, pattern: new RegExp(`^${path.replace(/:\w+/g, '(\\w+)')}$`) }))

async function readBody(request) {
  const chunks = []
  let size = 0
  for await (const chunk of request) {
    size += chunk.length
    if (size > maxBodyBytes) throw new HttpError(413, 'too_big')
    chunks.push(chunk)
  }
  if (size === 0) return {}
  try {
    const body = JSON.parse(Buffer.concat(chunks).toString('utf8'))
    if (body && typeof body === 'object') return body
  } catch { /* même réponse que pour un contenu qui n'est pas un objet */ }
  throw new HttpError(400, 'invalid')
}

// ---- Site déjà construit (npm run build), servi par la même adresse ----

const siteFolder = fileURLToPath(new URL('../../frontend/dist', import.meta.url))
const fileTypes = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.mp4': 'video/mp4', '.woff2': 'font/woff2' }

async function sendSite(pathname, response) {
  const file = normalize(join(siteFolder, decodeURIComponent(pathname)))
  const isFile = file.startsWith(siteFolder + sep) && extname(file)
  try {
    const content = await readFile(isFile ? file : join(siteFolder, 'index.html'))
    response.writeHead(200, { 'Content-Type': isFile ? fileTypes[extname(file)] ?? 'application/octet-stream' : fileTypes['.html'], 'X-Content-Type-Options': 'nosniff' }).end(content)
  } catch {
    response.writeHead(404).end()
  }
}

export const createApp = () => createServer(async (request, response) => {
  const send = (status, data) => response.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }).end(JSON.stringify(data ?? {}))
  try {
    const { pathname, searchParams: query } = new URL(request.url, 'http://localhost')
    if (!pathname.startsWith('/api/')) return await sendSite(pathname, response)
    for (const { method, pattern, handler } of routes) {
      const match = method === request.method && pattern.exec(pathname)
      if (!match) continue
      const token = request.headers.authorization?.replace(/^Bearer /, '')
      const context = { query, token, user: token ? findSessionUser(token) : undefined, player: request.headers['x-player'], ip: request.socket.remoteAddress, body: method === 'GET' ? {} : await readBody(request) }
      return send(200, await handler(context, ...match.slice(1)))
    }
    throw new HttpError(404, 'not_found')
  } catch (error) {
    if (error instanceof HttpError) return send(error.status, { error: error.message })
    if (error instanceof GameError) return send(error.message.startsWith('unknown') ? 404 : 409, { error: error.message })
    if (error instanceof URIError) return send(400, { error: 'invalid' })
    console.error(error)
    return send(500, { error: 'server' })
  }
})
