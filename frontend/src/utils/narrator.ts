import type { Language } from '../data/i18n'
import type { Speaker } from '../data/stories'

const languageTags: Record<Language, string[]> = { fr: ['fr-FR', 'fr'], en: ['en-US', 'en-GB', 'en'], ar: ['ar-TN', 'ar'] }
const pitches: Record<Speaker, number> = { narrator: 1.05, lina: 1.35, youssef: 1.5, mom: 1.15, granny: 0.85 }

function findVoice(language: Language) {
  const voices = window.speechSynthesis?.getVoices() ?? []
  for (const tag of languageTags[language]) {
    const matches = voices.filter((voice) => voice.lang.replace('_', '-').toLowerCase().startsWith(tag.toLowerCase()))
    if (matches.length) return matches.find((voice) => voice.default) ?? matches[0]
  }
  return undefined
}

export const hasVoice = (language: Language) => findVoice(language) !== undefined

/** La liste des voix arrive souvent un peu après le chargement de la page. */
export function subscribeToVoices(onChange: () => void) {
  const synth = window.speechSynthesis as SpeechSynthesis | undefined
  synth?.addEventListener?.('voiceschanged', onChange)
  return () => synth?.removeEventListener?.('voiceschanged', onChange)
}

const readingTime = (text: string) => Math.max(3200, 1200 + text.length * 72)

type Narration = { text: string; language: Language; speaker: Speaker; recording?: string; isMuted: boolean; onEnd: () => void }

/**
 * Lit une scène : vrai enregistrement s'il existe, sinon voix de l'appareil, sinon simple minuterie
 * (les sous-titres restent affichés). Renvoie la fonction qui arrête la lecture.
 */
export function narrate({ text, language, speaker, recording, isMuted, onEnd }: Narration): () => void {
  let isDone = false
  let timer = 0
  let audio: HTMLAudioElement | undefined
  const synth = window.speechSynthesis as SpeechSynthesis | undefined

  const finish = () => {
    if (isDone) return
    isDone = true
    window.clearTimeout(timer)
    onEnd()
  }
  const wait = (duration: number) => {
    window.clearTimeout(timer)
    timer = window.setTimeout(finish, duration)
  }
  const speak = () => {
    const voice = findVoice(language)
    if (!synth || !voice) return wait(readingTime(text))
    // Phrase par phrase : certains navigateurs coupent les textes trop longs.
    const sentences = text.match(/[^.!?؟]+[.!?؟]*[»”"]?\s*/g) ?? [text]
    sentences.forEach((sentence, index) => {
      const utterance = new SpeechSynthesisUtterance(sentence.trim())
      utterance.voice = voice
      utterance.lang = voice.lang
      utterance.pitch = pitches[speaker]
      utterance.rate = 0.92
      if (index === 0) utterance.onstart = () => { if (!isDone) wait(readingTime(text) * 3) }
      if (index === sentences.length - 1) utterance.onend = finish
      synth.speak(utterance)
    })
    // Si la voix ne démarre jamais, l'histoire continue quand même.
    wait(readingTime(text) + 1500)
  }

  if (isMuted) wait(readingTime(text))
  else if (recording) {
    audio = new Audio(recording)
    audio.onended = finish
    audio.onerror = speak
    audio.play().catch(() => { if (!isDone) wait(readingTime(text)) })
  } else speak()

  return () => {
    isDone = true
    window.clearTimeout(timer)
    audio?.pause()
    synth?.cancel()
  }
}
