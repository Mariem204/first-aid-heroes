import { useCallback, useEffect, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { AreaIcon } from '../components/AreaIcon'
import { useLanguage } from '../contexts/LanguageContext'
import { getPlayer } from '../data/adult/players'
import { adultPage, card, errorBox, lightButton, mainButton } from '../data/adult/styles'
import { adultTexts, errorText } from '../data/adult/texts'
import { api, errorCode, useMember, type LiveGame } from '../data/api'

const answerColors = ['#c62828', '#1259a8', '#8a5a00', '#2f7a33']
const totalMs = 30_000

/** Demande l'état de la partie toutes les secondes. */
function useLiveGame(code: string, player?: string) {
  const [game, setGame] = useState<LiveGame | null>(null)
  const [error, setError] = useState('')
  const refresh = useCallback(async () => {
    try {
      setGame(await api<LiveGame>('GET', `/games/${code}`, undefined, player))
      setError('')
    } catch (problem) {
      setError(errorCode(problem))
    }
  }, [code, player])
  const isStopped = game?.phase === 'end' || error === 'unknown_game' || error === 'unknown_player'
  useEffect(() => {
    if (isStopped) return
    let timer = 0
    let isActive = true
    const loop = async () => {
      await refresh()
      if (isActive) timer = window.setTimeout(loop, 1000)
    }
    timer = window.setTimeout(loop, 0)
    return () => { isActive = false; window.clearTimeout(timer) }
  }, [refresh, isStopped])
  return { game, error, setError, refresh }
}

function Lobby({ game, isHost, onKick }: { game: LiveGame; isHost: boolean; onKick: (id: string) => void }) {
  const { language } = useLanguage()
  const t = adultTexts[language].live
  const [isCopied, setIsCopied] = useState(false)
  const url = `${window.location.origin}/live?code=${game.code}`
  return <>
    {isHost ? <div className={`${card} text-center`}>
      <p className="font-black text-navy-800">{t.shareCode}</p>
      <p dir="ltr" className="select-all text-6xl font-black tracking-[.12em] text-hero-red sm:text-8xl">{game.code}</p>
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        <a href={`https://wa.me/?text=${encodeURIComponent(`${t.shareText} ${game.code} : ${url}`)}`} target="_blank" rel="noreferrer" className={lightButton}>{t.whatsapp}</a>
        <button type="button" onClick={() => navigator.clipboard?.writeText(url).then(() => setIsCopied(true), () => undefined)} className={lightButton}>{isCopied ? t.copied : t.copy}</button>
      </div>
    </div> : <div className={`${card} text-center`}><AreaIcon kids="rocket" adults="people" className="mx-auto text-8xl" /><p className="mt-2 text-2xl font-black text-navy-950">{game.me?.name}</p><p className="mt-1 font-bold text-navy-800">{t.waitStart}</p></div>}
    <div className={`${card} mt-5`}><h2 className="font-black text-navy-950">{game.players.length > 0 ? <>{game.players.length} {t.players}</> : t.waiting}</h2><ul className="mt-3 flex flex-wrap gap-2">{game.players.map((player) => <li key={player.id} className="flex items-center gap-2 rounded-full bg-sky-100 px-4 py-2 font-black text-navy-950">{player.name}{isHost && <button type="button" aria-label={`${t.kick} ${player.name}`} title={t.kick} onClick={() => onKick(player.id)} className="text-red-700">✕</button>}</li>)}</ul></div>
  </>
}

function Question({ game, onAnswer }: { game: LiveGame; onAnswer?: (answer: number) => void }) {
  const { language } = useLanguage()
  const t = adultTexts[language].live
  const { question, remainingMs = 0, phase, me } = game
  if (!question) return null
  const seconds = Math.ceil(remainingMs / 1000)
  const isReveal = phase === 'reveal'
  const canAnswer = Boolean(onAnswer) && !isReveal && me?.answer === null
  return <div className={card}>
    <div className="flex items-center justify-between gap-4"><p className="font-black text-sky-700">{adultTexts[language].quiz.question} <bdi dir="ltr">{game.current + 1} / {game.total}</bdi></p>{!isReveal && <span role="timer" aria-label={t.time} className={`grid h-16 w-16 place-items-center rounded-full text-2xl font-black text-white ${seconds <= 10 ? 'bg-hero-red' : 'bg-navy-950'}`}>{seconds}</span>}</div>
    {!isReveal && <div className="mt-3 h-2 overflow-hidden rounded-full bg-sky-100"><div className="h-full bg-hero-red transition-[width] duration-1000 ease-linear" style={{ width: `${(remainingMs / totalMs) * 100}%` }} /></div>}
    <h1 className="mt-5 text-center text-2xl font-black leading-snug text-navy-950 sm:text-4xl">{question.question[language]}</h1>
    <div className="mt-6 grid gap-3 sm:grid-cols-2">{question.answers.map((answer, index) => {
      const isDim = isReveal ? index !== question.correct : me && me.answer !== null && me.answer !== index
      const style = { background: answerColors[index] }
      const content = <><span className="flex-1">{answer[language]}</span>{isReveal && <span className="flex items-center gap-2"><bdi>{question.counts?.[index]}</bdi>{index === question.correct && <AreaIcon kids="check" adults="check" className="text-3xl" />}</span>}{!isReveal && me?.answer === index && <AreaIcon kids="check" adults="check" className="text-3xl" />}</>
      const look = `flex min-h-20 items-center gap-3 rounded-2xl p-4 text-start text-lg font-black leading-snug text-white transition ${isDim ? 'opacity-40' : ''}`
      return onAnswer ? <button key={index} type="button" disabled={!canAnswer} onClick={() => onAnswer(index)} className={look} style={style}>{content}</button> : <div key={index} className={look} style={style}>{content}</div>
    })}</div>
    {isReveal && question.why?.[language] && <p className="mt-5 rounded-2xl bg-sky-50 p-4 font-bold leading-7 text-navy-950">{question.why[language]}</p>}
  </div>
}

function Ranking({ game }: { game: LiveGame }) {
  const { language } = useLanguage()
  const t = adultTexts[language].live
  const isEnd = game.phase === 'end'
  return <section className={`${card} mt-5`}><h2 className="flex items-center gap-3 text-xl font-black text-navy-950">{isEnd && <AreaIcon kids="trophy" adults="trophy" className="text-6xl" />}{isEnd ? t.end : t.watch}</h2><ol className="mt-3 space-y-2">{game.players.slice(0, isEnd ? 100 : 5).map((player) => <li key={player.id} className={`flex items-center gap-3 rounded-2xl px-4 py-3 font-black text-navy-950 ${player.id === game.me?.id ? 'bg-yellow-200' : player.rank === 1 ? 'bg-yellow-50' : 'bg-sky-50'}`}><span className="w-8 text-xl text-hero-red">{player.rank}</span><span className="flex-1 break-words">{player.name}</span><span><bdi>{player.score}</bdi> {t.points}</span></li>)}</ol></section>
}

export function LiveGamePage() {
  const { code = '' } = useParams()
  const { language, arrow } = useLanguage()
  const t = adultTexts[language].live
  const navigate = useNavigate()
  const member = useMember()
  const [player] = useState(() => getPlayer(code))
  const { game, error, setError, refresh } = useLiveGame(code, player)
  const isHost = !player

  if (!player && !member) return <Navigate to={`/live?code=${code}`} replace />
  if (!player && !game && (error === 'unknown_player' || error === 'login_required')) return <Navigate to={`/live?code=${code}`} replace />

  const send = async (action: () => Promise<unknown>) => {
    try {
      await action()
      await refresh()
    } catch (problem) {
      setError(errorCode(problem))
    }
  }
  const quit = () => {
    if (game?.phase !== 'end' && !window.confirm(t.quitAsk)) return
    void send(async () => {
      await api('DELETE', `/games/${code}`)
      navigate('/live/create')
    })
  }
  const errorMessage = error && <p role="alert" className={`${errorBox} mb-4`}>{errorText(language, error)}</p>
  if (!game || error === 'unknown_game' || error === 'unknown_player') return <section className={adultPage}><div className="mx-auto max-w-xl text-center">{errorMessage}{error && <Link to="/live" className={mainButton}>{t.home}</Link>}</div></section>

  const { phase, me } = game
  const isPlaying = phase === 'question' || phase === 'reveal'
  const isRight = phase === 'reveal' && me?.answer === game.question?.correct
  const nextLabel = phase === 'lobby' ? t.start : phase === 'question' ? t.showAnswer : game.current + 1 === game.total ? t.ranking : t.next
  return <section className={adultPage}><div className="mx-auto max-w-4xl">
    <p className="mb-4 text-center text-xl font-black text-navy-950">{game.title}</p>
    {errorMessage}
    {phase === 'lobby' && <Lobby game={game} isHost={isHost} onKick={(id) => void send(() => api('DELETE', `/games/${code}/players/${id}`))} />}
    {isPlaying && <Question game={game} onAnswer={isHost ? undefined : (answer) => void send(() => api('POST', `/games/${code}/answer`, { question: game.current, answer }, player))} />}
    {isHost && phase === 'question' && <p className="mt-4 text-center text-lg font-black text-navy-950"><bdi>{game.answered}</bdi> {t.answered}</p>}
    {me && phase === 'question' && me.answer !== null && <p role="status" className="mt-4 text-center text-lg font-black text-navy-950">{t.sent}</p>}
    {me && phase === 'reveal' && <div role="status" className={`mt-5 rounded-3xl p-5 text-center font-black ${isRight ? 'bg-green-100 text-green-900' : 'bg-red-50 text-red-900'}`}><p className="text-2xl">{isRight ? t.right : me.answer === null ? t.noAnswer : t.wrong}</p><p className="mt-1"><bdi dir="ltr">+{me.points}</bdi> {t.points} · {t.rank} : <bdi>{me.rank}</bdi></p></div>}
    {phase === 'end' && me && <p className="text-center text-3xl font-black text-navy-950">{t.rank} : <bdi className="text-hero-red">{me.rank}</bdi></p>}
    {(phase === 'reveal' || phase === 'end') && <Ranking game={game} />}
    <div className="mt-6 flex flex-wrap justify-center gap-4">
      {isHost && phase !== 'end' && <button type="button" disabled={game.players.length === 0} onClick={() => void send(() => api('POST', `/games/${code}/next`))} className={`${mainButton} text-lg`}>{nextLabel} {arrow}</button>}
      {isHost && <button type="button" onClick={quit} className={lightButton}>{t.quit}</button>}
      {!isHost && phase === 'end' && <Link to="/live" className={mainButton}>{t.home}</Link>}
    </div>
  </div></section>
}
