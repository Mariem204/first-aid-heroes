import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'

process.env.DATABASE_FILE = ':memory:'
const { createApp } = await import('../src/app.js')
const { db } = await import('../src/db.js')
const games = await import('../src/games.js')

const server = createApp()
let base
before(() => new Promise((resolve) => server.listen(0, '127.0.0.1', () => { base = `http://127.0.0.1:${server.address().port}`; resolve() })))
after(() => server.close())

async function call(method, path, { token, player, body } = {}) {
  const headers = { ...(token && { Authorization: `Bearer ${token}` }), ...(player && { 'X-Player': player }) }
  const response = await fetch(base + path, { method, headers, body: body && JSON.stringify(body) })
  return { status: response.status, data: await response.json() }
}
const same = (value) => ({ fr: value, en: value, ar: value })
const question = (name) => ({ question: same(name), answers: [same('bonne'), same('fausse 1'), same('fausse 2')], why: same('') })
const register = async (email) => (await call('POST', '/api/register', { body: { email, password: 'secret-1', name: email.split('@')[0] } })).data.token

test('comptes : inscription, connexion et sortie', async () => {
  const token = await register('a@x.tn')
  assert.equal((await call('POST', '/api/register', { body: { email: 'A@x.tn ', password: 'secret-1', name: 'a' } })).status, 409)
  assert.equal((await call('POST', '/api/login', { body: { email: 'a@x.tn', password: 'faux' } })).status, 401)
  assert.equal((await call('POST', '/api/login', { body: { email: 'a@x.tn', password: 'secret-1' } })).status, 200)
  assert.equal((await call('GET', '/api/me', { token })).data.role, 'user')
  await call('POST', '/api/logout', { token })
  assert.equal((await call('GET', '/api/me', { token })).status, 401)
})

test('premium : seul un membre accepté crée un quiz', async () => {
  const token = await register('b@x.tn')
  const quiz = { title: 'Quiz', questions: [question('Q1')] }
  assert.equal((await call('POST', '/api/quizzes', { token, body: quiz })).data.error, 'premium_required')
  assert.equal((await call('POST', '/api/premium-request', { token })).data.premium, 'requested')
  assert.equal((await call('GET', '/api/admin', { token })).status, 403)

  const admin = await register('admin@x.tn')
  db.prepare("UPDATE users SET role = 'admin' WHERE email = 'admin@x.tn'").run()
  const member = (await call('GET', '/api/admin', { token: admin })).data.members[0]
  assert.equal(member.email, 'b@x.tn')
  await call('PATCH', `/api/admin/members/${member.id}`, { token: admin, body: { premium: true } })
  assert.equal((await call('POST', '/api/quizzes', { token, body: quiz })).status, 200)
  assert.equal((await call('POST', '/api/quizzes', { token, body: { title: 'x', questions: [] } })).status, 400)
})

test('partie en direct : code, réponses, points et classement', async () => {
  const host = (await call('POST', '/api/login', { body: { email: 'b@x.tn', password: 'secret-1' } })).data.token
  const { id } = (await call('POST', '/api/quizzes', { token: host, body: { title: 'Direct', questions: [question('Q1'), question('Q2')] } })).data
  const { code } = (await call('POST', '/api/games', { token: host, body: { quizId: id } })).data
  assert.match(code, /^\d{6}$/)
  assert.equal((await call('POST', `/api/games/${code}/next`, { token: host })).data.error, 'no_players')
  assert.equal((await call('POST', '/api/games/000000/join', { body: { name: 'Ali' } })).status, 404)

  const ali = (await call('POST', `/api/games/${code}/join`, { body: { name: 'Ali' } })).data.player
  const sara = (await call('POST', `/api/games/${code}/join`, { body: { name: 'Sara' } })).data.player
  assert.equal((await call('POST', `/api/games/${code}/join`, { body: { name: 'ali' } })).data.error, 'name_taken')
  assert.equal((await call('POST', `/api/games/${code}/next`, { player: ali })).status, 401)
  await call('POST', `/api/games/${code}/next`, { token: host })
  assert.equal((await call('POST', `/api/games/${code}/join`, { body: { name: 'Trop tard' } })).data.error, 'already_started')

  let state = (await call('GET', `/api/games/${code}`, { player: ali })).data
  assert.equal(state.phase, 'question')
  assert.equal(state.question.correct, undefined)
  const good = state.question.answers.findIndex((answer) => answer.fr === 'bonne')
  await call('POST', `/api/games/${code}/answer`, { player: ali, body: { question: 0, answer: good } })
  state = (await call('GET', `/api/games/${code}`, { player: ali })).data
  assert.deepEqual([state.me.points, state.me.score], [null, 0])
  assert.equal((await call('POST', `/api/games/${code}/answer`, { player: ali, body: { question: 0, answer: good } })).data.error, 'too_late')
  await call('POST', `/api/games/${code}/answer`, { player: sara, body: { question: 0, answer: (good + 1) % 3 } })

  state = (await call('GET', `/api/games/${code}`, { player: ali })).data
  assert.equal(state.phase, 'reveal')
  assert.equal(state.question.correct, good)
  assert.ok(state.me.points > 900 && state.me.rank === 1)
  for (let i = 0; i < 3; i += 1) await call('POST', `/api/games/${code}/next`, { token: host })
  state = (await call('GET', `/api/games/${code}`, { token: host })).data
  assert.equal(state.phase, 'end')
  assert.deepEqual(state.players.map((player) => player.name), ['Ali', 'Sara'])
})

test('la question se ferme après 30 secondes', () => {
  const game = games.getGame(games.createGame({ title: 't', questions: [question('Q')] }, 1, 0))
  const key = games.joinGame(game, 'Ali')
  games.advanceGame(game, 1000)
  assert.equal(games.describeGame(game, { key }, 30_999).phase, 'question')
  assert.throws(() => games.answerGame(game, key, 0, 0, 31_000), /too_late/)
  assert.equal(games.describeGame(game, { key }, 31_000).phase, 'reveal')
})

test('cas vécus : visibles seulement après l’accord de l’admin', async () => {
  const token = (await call('POST', '/api/login', { body: { email: 'b@x.tn', password: 'secret-1' } })).data.token
  const admin = (await call('POST', '/api/login', { body: { email: 'admin@x.tn', password: 'secret-1' } })).data.token
  const body = { chapter: 'burns', situation: 'Une brûlure dans la cuisine', reaction: 'Eau pendant 20 minutes' }
  assert.equal((await call('POST', '/api/cases', { body })).status, 401)
  assert.equal((await call('POST', '/api/cases', { token, body })).status, 200)
  assert.equal((await call('GET', '/api/cases')).data.length, 0)
  const [item] = (await call('GET', '/api/admin', { token: admin })).data.cases
  assert.equal((await call('PATCH', `/api/admin/cases/${item.id}`, { token, body: { status: 'published', reply: '' } })).status, 403)
  await call('PATCH', `/api/admin/cases/${item.id}`, { token: admin, body: { status: 'published', reply: 'Bravo' } })
  const [shown] = (await call('GET', '/api/cases')).data
  assert.deepEqual([shown.reply, shown.author], ['Bravo', null])

  // Les histoires des petits restent à part, et toujours sans nom.
  await call('POST', '/api/cases', { token, body: { ...body, audience: 'kids', anonymous: false } })
  const kidsCase = (await call('GET', '/api/admin', { token: admin })).data.cases.find(({ audience }) => audience === 'kids')
  await call('PATCH', `/api/admin/cases/${kidsCase.id}`, { token: admin, body: { status: 'published', reply: '' } })
  assert.equal((await call('GET', '/api/cases')).data.length, 1)
  const kidsCases = (await call('GET', '/api/cases?audience=kids')).data
  assert.deepEqual(kidsCases.map(({ id, author }) => [id, author]), [[kidsCase.id, null]])
})
