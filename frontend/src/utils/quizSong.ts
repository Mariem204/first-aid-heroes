// Petite chanson originale, sans instrument : un chœur « dou dou / la la » fabriqué par le navigateur.
// Aucun enregistrement extérieur, donc aucun droit d'auteur à demander.

const beat = 60 / 112
const beats = 32
const settingKey = 'first-aid-music'

type Vowel = 'ou' | 'a' | 'o'
const formants: Record<Vowel, [frequency: number, gain: number, q: number][]> = {
  ou: [[380, 1, 5], [900, 0.35, 8], [2700, 0.08, 10]],
  a: [[900, 1, 5], [1400, 0.6, 7], [3100, 0.2, 10]],
  o: [[540, 1, 5], [1000, 0.5, 8], [2900, 0.1, 10]],
}

const toFrequency = (note: number) => 440 * 2 ** ((note - 69) / 12)

/** Chante une syllabe : corde vocale (dents de scie + vibrato), puis bouche (filtres), avec un petit « d » ou « l » au début. */
function sing(context: BaseAudioContext, output: AudioNode, note: number, startBeat: number, length: number, vowel: Vowel, volume: number, pan: number) {
  const start = startBeat * beat + 0.02
  const duration = length * beat * 0.92
  const envelope = context.createGain()
  envelope.gain.setValueAtTime(0, start)
  envelope.gain.linearRampToValueAtTime(volume, start + 0.045)
  envelope.gain.setTargetAtTime(volume * 0.72, start + 0.08, 0.12)
  envelope.gain.setTargetAtTime(0, start + duration - 0.07, 0.035)
  const panner = context.createStereoPanner()
  panner.pan.value = pan
  envelope.connect(panner).connect(output)

  const mouth = context.createGain()
  for (const [frequency, gain, q] of formants[vowel]) {
    const filter = context.createBiquadFilter()
    filter.type = 'bandpass'
    filter.Q.value = q
    // La bouche s'ouvre pendant l'attaque : c'est ce qui fait entendre la consonne.
    filter.frequency.setValueAtTime(frequency * 0.62, start)
    filter.frequency.exponentialRampToValueAtTime(frequency, start + 0.07)
    const level = context.createGain()
    level.gain.value = gain
    mouth.connect(filter).connect(level).connect(envelope)
  }

  const vibrato = context.createOscillator()
  const vibratoDepth = context.createGain()
  vibrato.frequency.value = 5.4
  vibratoDepth.gain.setValueAtTime(0, start)
  vibratoDepth.gain.linearRampToValueAtTime(14, start + Math.max(0.2, duration * 0.6))
  vibrato.connect(vibratoDepth)
  vibrato.start(start)
  vibrato.stop(start + duration + 0.2)

  for (const detune of [-9, 0, 8]) {
    const cord = context.createOscillator()
    cord.type = 'sawtooth'
    cord.frequency.setValueAtTime(toFrequency(note) * 0.965, start)
    cord.frequency.exponentialRampToValueAtTime(toFrequency(note), start + 0.06)
    cord.detune.value = detune
    vibratoDepth.connect(cord.detune)
    cord.connect(mouth)
    cord.start(start)
    cord.stop(start + duration + 0.2)
  }
}

// [note, durée en temps] ; 0 = silence. Do majeur, 8 mesures.
const melody: [number, number][] = [
  [72, 1], [76, 1], [79, 1], [76, 1], [81, 1.5], [79, 0.5], [76, 2],
  [77, 1], [76, 1], [74, 1], [72, 1], [74, 1.5], [76, 0.5], [74, 2],
  [72, 1], [76, 1], [79, 1], [76, 1], [81, 1], [81, 0.5], [83, 0.5], [84, 2],
  [83, 0.5], [81, 0.5], [79, 1], [77, 0.5], [76, 0.5], [74, 1], [72, 2], [0, 2],
]
const chords = [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62], [60, 64, 67], [57, 60, 64], [55, 59, 62], [60, 64, 67]]

export async function renderQuizSong(sampleRate = 32000): Promise<AudioBuffer> {
  const context = new OfflineAudioContext(2, Math.round(beats * beat * sampleRate), sampleRate)
  const output = context.createDynamicsCompressor()
  output.threshold.value = -16
  output.connect(context.destination)

  let position = 0
  melody.forEach(([note, length], index) => {
    if (note) sing(context, output, note, position, length, index % 4 === 2 ? 'a' : length >= 2 ? 'a' : 'ou', 0.34, 0)
    position += length
  })
  chords.forEach((chord, bar) => {
    chord.forEach((note, voice) => [1, 3].forEach((offset) => sing(context, output, note, bar * 4 + offset, 0.6, 'o', 0.13, (voice - 1) * 0.55)))
    sing(context, output, chord[0] - 12, bar * 4, 0.9, 'ou', 0.42, 0)
    sing(context, output, chord[0] - 12, bar * 4 + 2, 0.9, 'ou', 0.36, 0)
  })
  return context.startRendering()
}

export const isMusicOn = () => localStorage.getItem(settingKey) !== 'off'
export const saveMusicOn = (isOn: boolean) => localStorage.setItem(settingKey, isOn ? 'on' : 'off')

let song: Promise<AudioBuffer> | undefined

/** Lance la chanson en boucle. Renvoie la fonction qui l'arrête. */
export function playQuizSong(): () => void {
  const context = new AudioContext()
  const volume = context.createGain()
  volume.gain.value = 0
  volume.connect(context.destination)
  let isStopped = false

  // Le navigateur peut attendre un premier geste avant d'autoriser le son.
  const wake = () => { if (!isStopped) void context.resume() }
  window.addEventListener('pointerdown', wake)
  window.addEventListener('keydown', wake)
  const followTab = () => { if (!isStopped) void (document.hidden ? context.suspend() : context.resume()) }
  document.addEventListener('visibilitychange', followTab)

  song ??= renderQuizSong()
  song.then((buffer) => {
    if (isStopped) return
    const source = context.createBufferSource()
    source.buffer = buffer
    source.loop = true
    source.connect(volume)
    source.start()
    volume.gain.setTargetAtTime(0.9, context.currentTime, 0.5)
  }).catch(() => { song = undefined })

  return () => {
    isStopped = true
    window.removeEventListener('pointerdown', wake)
    window.removeEventListener('keydown', wake)
    document.removeEventListener('visibilitychange', followTab)
    volume.gain.setTargetAtTime(0, context.currentTime, 0.05)
    window.setTimeout(() => void context.close(), 250)
  }
}
