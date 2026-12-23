import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { SignLanguagePlayer } from '../components/SignLanguagePlayer'
import { Icon3D } from '../components/Icon3D'
import { useLanguage } from '../contexts/LanguageContext'
import { getMissionLevels } from '../data/missionTexts'
import type { MissionStoryScene } from '../types/missionTypes'

function StorySceneCard({ scene }: { scene: MissionStoryScene }) {
  const { page } = useLanguage()

  if (scene.type === 'dialogue') {
    return (
      <article className="story-scene-card story-scene-dialogue">
        <div className="story-scene-illustration" aria-hidden="true"><Icon3D name={scene.illustration} /></div>
        <div className="story-dialogue-bubble">
          <span className="story-character-tag">{scene.character}</span>
          <p>{scene.text}</p>
        </div>
      </article>
    )
  }

  if (scene.type === 'emergencyNumbers') {
    return (
      <article className="story-scene-card story-scene-numbers">
        <div className="story-scene-illustration" aria-hidden="true"><Icon3D name={scene.illustration} /></div>
        <div className="story-number-grid">
          {scene.numbers?.map((item) => (
            <div key={item.label} className="emergency-number-card">
              <div className="emergency-number-icon" aria-hidden="true"><Icon3D name={item.icon} /></div>
              <div>
                <p className="emergency-number-name">{item.label}</p>
                <strong>{item.phone}</strong>
                <span>{item.description}</span>
              </div>
            </div>
          ))}
        </div>
      </article>
    )
  }

  if (scene.type === 'callout') {
    return (
      <article className="story-scene-card story-scene-callout">
        <div className="story-callout-icon" aria-hidden="true"><Icon3D name={scene.illustration} /></div>
        <div>
          <p className="story-callout-label">{page.mission.remember}</p>
          <h3>{scene.title}</h3>
          <p>{scene.text}</p>
        </div>
      </article>
    )
  }

  return (
    <article className="story-scene-card story-scene-narration">
      <div className="story-scene-illustration" aria-hidden="true"><Icon3D name={scene.illustration} /></div>
      <div className="story-narration-box">
        <span className="story-character-tag">{page.mission.narrator}</span>
        <p>{scene.text}</p>
      </div>
    </article>
  )
}

export function MissionDetailPage() {
  const { missionId } = useParams()
  const { language, text, page, arrow, backArrow } = useLanguage()
  const [isSignLanguageOpen, setIsSignLanguageOpen] = useState(false)

  const mission = useMemo(
    () => {
      const missionLevels = getMissionLevels(language)
      return missionLevels.find((item) => item.id === missionId) ?? missionLevels[1]
    },
    [language, missionId],
  )

  const story = mission.story

  return (
    <div className="mission-detail-page">
      <div className="mission-detail-shell">
        <header className="mission-detail-header">
          <Link to="/missions" className="mission-detail-back-link">{backArrow} {page.mission.back}</Link>
          <button type="button" className="mission-print-button" onClick={() => window.print()}>
            <Icon3D name="printer" className="inline-block align-middle" /> {text.missionDetail.print}
          </button>
        </header>

        <section className="mission-detail-hero">
          <div className="mission-detail-copy">
            <span className="mission-detail-kicker">{page.mission.mission} {mission.level}</span>
            <h1>{mission.title}</h1>
            <p>{story?.introduction ?? mission.description}</p>
          </div>

          <div className="mission-detail-showcase">
            <div className="mission-detail-visual" aria-hidden="true"><Icon3D name={mission.icon} /></div>
            <div className="mission-detail-summary-card">
              <div className="mission-detail-summary-row">
                <span>{mission.duration}</span>
                <strong><span dir="ltr">+{mission.xpReward}</span> {page.common.xp}</strong>
              </div>
              <div className="mission-detail-summary-row">
                <span>{text.missionsMap.difficulty[mission.difficulty]}</span>
                <strong>{text.missionsMap.status[mission.status]}</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="mission-video-panel" aria-labelledby="mission-video-title">
          <div className="mission-video-header">
            <h2 id="mission-video-title"><Icon3D name="clapper" className="inline-block align-middle" /> {text.missionDetail.videoTitle}</h2>
            <p>{text.missionDetail.videoDescription}</p>
          </div>

          <div className="mission-video-placeholder">
            <div className="mission-video-icon" aria-hidden="true"><Icon3D name="clapper" className="inline-block align-middle" /></div>
            <div>
              <p>{text.missionDetail.videoPlaceholder}</p>
              <div className="mission-video-actions">
                <button type="button" className="story-primary-button">{text.missionDetail.watchStory}</button>
                <button type="button" className="story-secondary-button">{text.missionDetail.discoverStory}</button>
              </div>
            </div>
          </div>
        </section>

        <section className="mission-story-section" aria-labelledby="mission-story-title">
          <div className="mission-story-heading">
            <span className="mission-story-kicker"><Icon3D name="book" className="inline-block align-middle" /> {text.missionDetail.story}</span>
            <h2 id="mission-story-title">{text.missionDetail.discoverStory}</h2>
          </div>

          <div className="mission-story-list">
            {story?.scenes.map((scene) => (
              <StorySceneCard key={scene.id} scene={scene} />
            ))}
          </div>

          {story?.recap && (
            <div className="mission-story-recap" aria-labelledby="mission-recap-title">
              <span className="mission-story-kicker"><Icon3D name="star" className="inline-block align-middle" /> {text.missionDetail.recapTitle}</span>
              <h3 id="mission-recap-title">{story.recap.title}</h3>

              <div className="mission-recap-grid">
                {story.recap.items.map((item) => (
                  <div key={item.label} className="mission-recap-item">
                    <span aria-hidden="true"><Icon3D name={item.icon} /></span>
                    <div>
                      <strong>{item.label}</strong>
                      <small>{item.description}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mission-story-footer">
            <Link to="/quiz" className="story-primary-button">
              {text.missionDetail.continueToQuiz} {arrow}
            </Link>
          </div>
        </section>
      </div>

      <button
        type="button"
        className="sign-language-fab"
        aria-label={page.mission.openSign}
        onClick={() => setIsSignLanguageOpen(true)}
      >
        <Icon3D name="hand" className="inline-block align-middle" />
        <span>{text.missionDetail.signLanguage}</span>
      </button>

      {isSignLanguageOpen && <SignLanguagePlayer onClose={() => setIsSignLanguageOpen(false)} />}
    </div>
  )
}
