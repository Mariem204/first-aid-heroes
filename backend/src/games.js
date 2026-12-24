import { randomBytes, randomInt } from 'node:crypto'

// Parties en direct, gardées en mémoire : elles s'arrêtent si le serveur redémarre.
export const secondsPerQuestion = 30
const maxPlayers = 100
const maxAgeMs = 3 * 3_600_000
const games = new Map()

export class GameError extends Error {}

function shuffle(list) {
  const result = [...list]
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = randomInt(i + 1)
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export function createGame(quiz, ownerId, now = Date.now()) {
  for (const [code, game] of games) if (now - game.createdAt > maxAgeMs) games.delete(code)
  let code
  do code = String(randomInt(100_000, 1_000_000)); while (games.has(code))
  // Dans la banque, la première réponse est la bonne : on mélange ici, pour que les joueurs ne la devinent pas.
  const questions = quiz.questions.map((item) => {
    const order = shuffle(item.answers.map((_, index) => index))
    return { ...item, answers: order.map((index) => item.answers[index]), correct: order.indexOf(0) }
  })
  games.set(code, { code, ownerId, title: quiz.title, questions, current: -1, startedAt: 0, revealed: false, players: new Map(), createdAt: now })
  return code
}

export function getGame(code) {
  const game = games.get(code)
  if (!game) throw new GameError('unknown_game')
  return game
}

const isOver = (game) => game.current >= game.questions.length

function refresh(game, now) {
  if (game.current < 0 || isOver(game) || game.revealed) return
  const everyoneAnswered = game.players.size > 0 && [...game.players.values()].every((player) => player.answers[game.current])
  if (everyoneAnswered || now >= game.startedAt + secondsPerQuestion * 1000) game.revealed = true
}

export function joinGame(game, name) {
  if (game.current >= 0) throw new GameError('already_started')
  if (game.players.size >= maxPlayers) throw new GameError('game_full')
  const taken = [...game.players.values()].some((player) => player.name.toLowerCase() === name.toLowerCase())
  if (taken) throw new GameError('name_taken')
  const key = randomBytes(18).toString('base64url')
  game.players.set(key, { id: randomBytes(6).toString('hex'), name, score: 0, answers: [] })
  return key
}

export function answerGame(game, key, question, answer, now = Date.now()) {
  const player = game.players.get(key)
  if (!player) throw new GameError('unknown_player')
  refresh(game, now)
  const item = game.questions[game.current]
  if (!item || question !== game.current || game.revealed || player.answers[question]) throw new GameError('too_late')
  if (!Number.isInteger(answer) || answer < 0 || answer >= item.answers.length) throw new GameError('invalid')
  const left = 1 - (now - game.startedAt) / (secondsPerQuestion * 1000)
  const points = answer === item.correct ? Math.round(500 + 500 * left) : 0
  player.answers[question] = { answer, points }
  player.score += points
  refresh(game, now)
}

/** L'animateur avance : première question, bonne réponse, question suivante, puis le classement final. */
export function advanceGame(game, now = Date.now()) {
  refresh(game, now)
  if (isOver(game)) return
  if (game.current >= 0 && !game.revealed) {
    game.revealed = true
    return
  }
  if (game.players.size === 0) throw new GameError('no_players')
  game.current += 1
  game.revealed = false
  game.startedAt = now
}

export function removePlayer(game, id) {
  for (const [key, player] of game.players) if (player.id === id) game.players.delete(key)
}

export const endGame = (code) => games.delete(code)

export function describeGame(game, { isHost, key }, now = Date.now()) {
  refresh(game, now)
  const me = game.players.get(key)
  if (!isHost && !me) throw new GameError('unknown_player')
  const phase = game.current < 0 ? 'lobby' : isOver(game) ? 'end' : game.revealed ? 'reveal' : 'question'
  const ranking = [...game.players.values()].sort((a, b) => b.score - a.score)
  const rank = (player) => 1 + ranking.filter((other) => other.score > player.score).length
  const state = { code: game.code, title: game.title, phase, current: game.current, total: game.questions.length, players: ranking.map((player) => ({ id: player.id, name: player.name, score: player.score, rank: rank(player) })) }
  if (phase === 'question' || phase === 'reveal') {
    const { question, answers, why, correct } = game.questions[game.current]
    const given = [...game.players.values()].map((player) => player.answers[game.current]).filter(Boolean)
    state.question = { question, answers }
    state.answered = given.length
    state.remainingMs = Math.max(0, game.startedAt + secondsPerQuestion * 1000 - now)
    if (phase === 'reveal') Object.assign(state.question, { why, correct, counts: answers.map((_, index) => given.filter((item) => item.answer === index).length) })
  }
  if (me) {
    const answer = me.answers[game.current]
    // Les points ne sont envoyés qu'à la fin de la question : ils diraient si la réponse est bonne.
    state.me = { id: me.id, name: me.name, rank: rank(me), answer: answer?.answer ?? null, points: phase === 'reveal' ? answer?.points ?? 0 : null, score: phase === 'question' && answer ? me.score - answer.points : me.score }
    if (phase === 'question') state.players = []
  }
  return state
}
