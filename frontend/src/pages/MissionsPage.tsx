import type { CSSProperties } from 'react'
import { Icon3D } from '../components/Icon3D'
import { useLanguage } from '../contexts/LanguageContext'
import { getMissionLevels } from '../data/missionTexts'
import { getHeroProfile, getNextAvatar } from '../data/user'
import { MissionMapCard } from '../components/MissionMapCard'
import missionHeroBackground from '../assets/mission-hero-background-v2.png'

export function MissionsPage() {
  const { language, text } = useLanguage()
  const missionLevels = getMissionLevels(language)
  const { xp } = getHeroProfile()
  const xpGoal = getNextAvatar(xp)?.points ?? xp
  const availableMission = missionLevels.find((mission) => mission.status === 'available')
  const currentLevel = availableMission?.level ?? missionLevels.length
  const xpProgress = Math.min(100, Math.round((xp / xpGoal) * 100))

  return (
    <div className="missions-page-shell">
      <main className="missions-page">
        <section className="missions-hero" style={{ '--missions-hero-image': `url(${missionHeroBackground})` } as CSSProperties}>
          <div className="missions-hero-copy">
            <span className="missions-label">{text.missionsMap.eyebrow}</span>
            <h1>
              {text.missionsMap.title}
            </h1>
            <p>{text.missionsMap.description}</p>
          </div>

          <div className="missions-hero-visual">
            <div className="mission-progress-card">
              <div className="mission-progress-header">
                <span><Icon3D name="star" className="inline-block align-middle text-xl" /> {text.missionsMap.levelLabel} {currentLevel}</span>
                <small>{text.missionsMap.juniorHero}</small>
              </div>

              <div className="mission-xp-track">
                <span style={{ width: `${xpProgress}%` }} />
              </div>

              <div className="mission-xp-text"><span dir="ltr">{xp} / {xpGoal}</span> {text.missionsMap.xp}</div>

              <div className="mission-stats-row">
                <div className="mission-stat-box">
                  <span aria-hidden="true"><Icon3D name="shield" /></span>
                  <strong>3</strong>
                  <small>{text.missionsMap.badges}</small>
                </div>
                <div className="mission-stat-box">
                  <span aria-hidden="true"><Icon3D name="flame" /></span>
                  <strong>2</strong>
                  <small>{text.missionsMap.dayStreak}</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mission-map-section" aria-labelledby="adventure-map-title">
          <h2 id="adventure-map-title" className="sr-only">{text.missionsMap.mapEyebrow}</h2>

          <div className="mission-map">
            {missionLevels.map((mission, index) => (
              <div key={mission.id} className="mission-map-node" style={{ animationDelay: `${index * 80}ms` }}>
                <div className={`mission-node-marker ${mission.status}`} aria-hidden="true">
                  {mission.status === 'completed' ? '✓' : mission.status === 'available' ? '●' : <Icon3D name="lock" />}
                </div>
                <MissionMapCard
                  mission={mission}
                  statusLabels={text.missionsMap.status}
                  difficultyLabels={text.missionsMap.difficulty}
                  continueLabel={text.missionsMap.continue}
                  xpLabel={text.missionsMap.xp}
                />
              </div>
            ))}

            <div className="mission-end-card">
              <div className="mission-end-illustration"><Icon3D name="trophy" /></div>
              <div>
                <span className="mission-end-tag">{text.missionsMap.heroMaster}</span>
                <h3>{text.missionsMap.heroMasterTitle}</h3>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
