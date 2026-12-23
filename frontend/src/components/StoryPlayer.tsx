import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { getStory, signClip, storyImage, voiceRecording, type PoseName, type StoryScene } from '../data/stories'
import { topicTexts, type TopicId } from '../data/topics'
import { completeStory } from '../data/user'
import { hasVoice, narrate, subscribeToVoices } from '../utils/narrator'
import { Icon3D } from './Icon3D'

const symbols = {
  play: 'M7 4.5v15l13-7.5z',
  pause: 'M6 4.5h4.5v15H6zM13.5 4.5H18v15h-4.5z',
  previous: 'M5 5h3v14H5zM20 5v14L9 12z',
  next: 'M16 5h3v14h-3zM4 5v14l11-7z',
  again: 'M12 5V1L6 6l6 5V7.5a5 5 0 1 1-5 5H4.5A7.5 7.5 0 1 0 12 5z',
  soundOn: 'M3 9v6h4l5 5V4L7 9zM14.5 8v8a4.5 4.5 0 0 0 0-8zM14.5 3.3v2.2a7 7 0 0 1 0 13v2.2a9 9 0 0 0 0-17.4z',
  soundOff: 'M3 9v6h4l5 5V4L7 9zM21.5 9.9 20.1 8.5 18 10.6l-2.1-2.1-1.4 1.4 2.1 2.1-2.1 2.1 1.4 1.4 2.1-2.1 2.1 2.1 1.4-1.4-2.1-2.1z',
  fullscreen: 'M4 4h6v2.5H6.5V10H4zM14 4h6v6h-2.5V6.5H14zM4 14h2.5v3.5H10V20H4zM17.5 14H20v6h-6v-2.5h3.5z',
}

function Symbol({ name, className = 'h-6 w-6' }: { name: keyof typeof symbols; className?: string }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className={`fill-current ${className}`}><path d={symbols[name]} /></svg>
}

function Actor({ pose, side, isTalking }: { pose: PoseName; side: 'left' | 'right'; isTalking: boolean }) {
  const talk = storyImage(`${pose}-talk`)
  return <div className={`story-actor story-actor-${side} ${pose === 'granny-asleep' ? 'story-actor-lying' : ''} ${isTalking ? 'story-actor-talking' : ''}`}>
    <img src={storyImage(pose)} alt="" />
    {isTalking && talk && <img src={talk} alt="" className="story-mouth" />}
  </div>
}

function Stage({ scene, isPlaying }: { scene: StoryScene; isPlaying: boolean }) {
  const isTalking = (pose: PoseName) => isPlaying && pose.startsWith(scene.speaker)
  const alone = !scene.left || !scene.right
  return <div className={`story-set ${scene.effect === 'shake' ? 'story-shake' : ''}`}>
    <img src={storyImage(scene.place)} alt="" className="story-place" />
    {scene.effect === 'smoke' && <div className="story-smoke"><i /><i /><i /><i /></div>}
    {scene.effect === 'water' && <div className="story-water"><i /></div>}
    {scene.effect === 'rain' && <div className="story-rain" />}
    {scene.left && <Actor pose={scene.left} side="left" isTalking={isTalking(scene.left)} />}
    {scene.right && <Actor pose={scene.right} side="right" isTalking={isTalking(scene.right)} />}
    {scene.props.length > 0 && <div className={`story-props ${alone ? scene.left ? 'story-props-right' : 'story-props-left' : ''} ${scene.props.length > 2 ? 'story-props-many' : ''}`}>
      {scene.props.map((prop, index) => <div key={index} className="story-prop" style={{ animationDelay: `${0.25 + index * 0.3}s` }}><Icon3D name={prop.icon} />{prop.label && <strong dir="ltr">{prop.label}</strong>}</div>)}
    </div>}
  </div>
}

export function StoryPlayer({ topicId }: { topicId: TopicId }) {
  const { language, page } = useLanguage()
  const t = page.player
  const scenes = getStory(topicId, language)
  const [index, setIndex] = useState(0)
  const [isStarted, setIsStarted] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isEnded, setIsEnded] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [hasSigns, setHasSigns] = useState(false)
  const frame = useRef<HTMLDivElement>(null)
  const signFinished = useRef<() => void>(() => {})
  const isVoiceReady = useSyncExternalStore(subscribeToVoices, () => hasVoice(language))

  const scene = scenes[index]
  const { text, speaker } = scene
  const isLast = index === scenes.length - 1
  const recording = voiceRecording(language, topicId, index)
  const clip = hasSigns ? signClip(topicId, index) : undefined

  useEffect(() => {
    if (!isPlaying) return
    let gap = 0
    // On passe à la suite quand la voix ET la vidéo en langue des signes sont finies.
    let waitingFor = clip ? 2 : 1
    const partFinished = () => {
      waitingFor -= 1
      if (waitingFor > 0) return
      gap = window.setTimeout(() => {
        if (!isLast) return setIndex(index + 1)
        setIsPlaying(false)
        setIsEnded(true)
        completeStory(topicId)
      }, 650)
    }
    signFinished.current = partFinished
    const stop = narrate({ text, speaker, language, recording, isMuted, onEnd: partFinished })
    return () => {
      signFinished.current = () => {}
      window.clearTimeout(gap)
      stop()
    }
  }, [isPlaying, index, isLast, text, speaker, language, recording, isMuted, clip, topicId])

  const goTo = (next: number) => {
    setIndex(next)
    setIsEnded(false)
    setIsStarted(true)
    setIsPlaying(true)
  }
  const toggle = () => {
    if (isEnded) return goTo(0)
    setIsStarted(true)
    setIsPlaying(!isPlaying)
  }
  const toggleFullscreen = () => {
    void (document.fullscreenElement ? document.exitFullscreen() : frame.current?.requestFullscreen())
  }

  const button = 'grid h-11 w-11 shrink-0 place-items-center rounded-full text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#ffca28] disabled:opacity-35'

  return <div ref={frame} className={`story-player ${isStarted && !isPlaying ? 'story-paused' : ''} ${hasSigns ? 'story-with-signs' : ''}`}>
    <div className="story-stage" dir="ltr">
      <Stage key={index} scene={scene} isPlaying={isPlaying} />
      {hasSigns && <div className="story-signs" dir={language === 'ar' ? 'rtl' : 'ltr'}>
        {clip
          ? <video key={`${index}-${isPlaying}`} src={clip} autoPlay={isPlaying} muted playsInline onEnded={() => signFinished.current()} onError={() => signFinished.current()} />
          : <p><Icon3D name="hand" className="mx-auto text-[2.2em]" />{t.signsSoon}</p>}
      </div>}
      {!isPlaying && <button type="button" onClick={toggle} className="story-cover" aria-label={isEnded ? t.again : t.play}>
        <span className="story-cover-button"><Symbol name={isEnded ? 'again' : 'play'} className="h-[9cqw] w-[9cqw]" /></span>
        {!isStarted && <span className="story-cover-title" dir="auto">{topicTexts[language][topicId].title}</span>}
        {isEnded && <span className="story-cover-title" dir="auto">{t.done}</span>}
      </button>}
    </div>

    <div className="story-caption"><p>{speaker !== 'narrator' && <strong>{t.names[speaker]}</strong>}{text}</p></div>

    <div className="story-controls" dir="ltr">
      <button type="button" className={button} onClick={toggle} aria-label={isPlaying ? t.pause : isEnded ? t.again : t.play}><Symbol name={isPlaying ? 'pause' : isEnded ? 'again' : 'play'} /></button>
      <button type="button" className={`${button} max-sm:hidden`} onClick={() => goTo(index - 1)} disabled={index === 0} aria-label={t.previous}><Symbol name="previous" /></button>
      <button type="button" className={`${button} max-sm:hidden`} onClick={() => goTo(index + 1)} disabled={isLast} aria-label={t.next}><Symbol name="next" /></button>
      <div className="flex flex-1 gap-1">{scenes.map((_, item) => <button key={item} type="button" onClick={() => goTo(item)} aria-label={`${t.scene} ${item + 1}`} aria-current={item === index} className="group flex-1 py-4 focus:outline-none"><span className={`block h-2 rounded-full transition group-hover:bg-white group-focus-visible:ring-4 group-focus-visible:ring-white ${item <= index && isStarted ? 'bg-[#ffca28]' : 'bg-white/30'}`} /></button>)}</div>
      <button type="button" className={button} onClick={() => setIsMuted(!isMuted)} aria-pressed={isMuted} aria-label={isMuted ? t.soundOn : t.soundOff}><Symbol name={isMuted ? 'soundOff' : 'soundOn'} /></button>
      <button type="button" className={`${button} ${hasSigns ? 'bg-[#ffca28]' : ''}`} onClick={() => setHasSigns(!hasSigns)} aria-pressed={hasSigns} aria-label={t.signs} title={t.signs}><Icon3D name="hand" className="text-3xl" /></button>
      {document.fullscreenEnabled && <button type="button" className={button} onClick={toggleFullscreen} aria-label={t.fullscreen}><Symbol name="fullscreen" /></button>}
    </div>
    {!isVoiceReady && !recording && !isMuted && <p className="story-note">{t.noVoice}</p>}
  </div>
}
