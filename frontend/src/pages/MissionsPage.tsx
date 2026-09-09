import { useLanguage } from '../contexts/LanguageContext'
import { missionLevels } from '../data/levels'
import { getHeroProfile, type HeroProfile } from '../data/user'
import { MissionMapCard } from '../components/MissionMapCard'

export function MissionsPage() {
  const { text } = useLanguage()
  const profile: HeroProfile = getHeroProfile()
  const completedMissions = missionLevels.filter((mission) => mission.status === 'completed').length
  const availableMission = missionLevels.find((mission) => mission.status === 'available')
  const currentLevel = availableMission?.level ?? missionLevels.length
  const xpProgress = Math.min(100, Math.round(((profile.xp || 240) / 500) * 100))

  return (
    <div className="missions-page-shell">
      <main className="missions-page">
        <section className="missions-hero">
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
                <span>Level 2</span>
                <small>Junior Hero</small>
              </div>

              <div className="mission-xp-track">
                <span style={{ width: `${xpProgress}%` }} />
              </div>

              <div className="mission-xp-text">240 / 500 XP</div>

              <div className="mission-stats-row">
                <div className="mission-stat-box">
                  <span>🏅</span>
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

            <div className="mission-hero-character" aria-label="Illustration de héros">
              <div className="character-glow" />
              <div className="character-head">
                <div className="character-cap" />
                <div className="character-face">
                  <span className="eye left" />
                  <span className="eye right" />
                  <span className="smile" />
                </div>
              </div>
              <div className="character-body">
                <div className="character-shirt" />
                <div className="character-bag" />
              </div>
            </div>
          </div>
        </section>

        <section className="mission-summary-row" aria-label={text.missionsMap.statsLabel}>
          <div className="summary-pill">
            <span className="summary-label">Completed</span>
            <strong>{completedMissions}/{missionLevels.length}</strong>
          </div>
          <div className="summary-pill highlight">
            <span className="summary-label">Current level</span>
            <strong>{currentLevel}</strong>
          </div>
          <div className="summary-pill">
            <span className="summary-label">XP</span>
            <strong>{profile.xp || 240}</strong>
          </div>
        </section>

        <section className="mission-map-section" aria-labelledby="adventure-map-title">
          <div className="section-heading">
            <span className="section-kicker">Adventure Map</span>
            <h2 id="adventure-map-title">Your hero journey</h2>
          </div>

          <div className="mission-map">
            {missionLevels.map((mission, index) => (
              <div key={mission.id} className="mission-map-node" style={{ animationDelay: `${index * 80}ms` }}>
                <div className="mission-node-marker" aria-hidden="true" />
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
