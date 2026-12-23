import type { CSSProperties } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { missionLevels } from '../data/levels'
import { getHeroProfile, type HeroProfile } from '../data/user'
import { MissionMapCard } from '../components/MissionMapCard'
import missionHeroBackground from '../assets/mission-hero-background-v2.png'

export function MissionsPage() {
  const { text } = useLanguage()
  const profile: HeroProfile = getHeroProfile()
  const availableMission = missionLevels.find((mission) => mission.status === 'available')
  const currentLevel = availableMission?.level ?? missionLevels.length
  const xpProgress = Math.min(100, Math.round(((profile.xp || 240) / 500) * 100))

  return (
    <div className="missions-page-shell">
      <main className="missions-page">
        <section className="missions-hero" style={{ '--missions-hero-image': `url(${missionHeroBackground})` } as CSSProperties}>
          <div className="missions-hero-copy">
            <span className="missions-label">Your Adventure</span>
            <h1>
              The First Aid
              <span>Adventure</span>
            </h1>
            <p>Complete each level, learn new skills and become a real hero!</p>
          </div>

          <div className="missions-hero-visual">
            <div className="mission-progress-card">
              <div className="mission-progress-header">
                <span><b aria-hidden="true">★</b> Level {currentLevel}</span>
                <small>Junior Hero</small>
              </div>

              <div className="mission-xp-track">
                <span style={{ width: `${xpProgress}%` }} />
              </div>

              <div className="mission-xp-text">240 / 500 XP</div>

              <div className="mission-stats-row">
                <div className="mission-stat-box">
                  <span aria-hidden="true">🛡️</span>
                  <strong>3</strong>
                  <small>Badges</small>
                </div>
                <div className="mission-stat-box">
                  <span>🔥</span>
                  <strong>2</strong>
                  <small>Day Streak</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mission-map-section" aria-labelledby="adventure-map-title">
          <h2 id="adventure-map-title" className="sr-only">Your hero journey</h2>

          <div className="mission-map">
            {missionLevels.map((mission, index) => (
              <div key={mission.id} className="mission-map-node" style={{ animationDelay: `${index * 80}ms` }}>
                <div className={`mission-node-marker ${mission.status}`} aria-hidden="true">
                  {mission.status === 'completed' ? '✓' : mission.status === 'available' ? '●' : '🔒'}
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
              <div className="mission-end-illustration">🏆</div>
              <div>
                <span className="mission-end-tag">HERO MASTER</span>
                <h3>Become a real First Aid Hero!</h3>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
