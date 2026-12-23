import { Link } from 'react-router-dom'
import type { MissionLevel } from '../types/missionTypes'

type MissionMapCardProps = {
  mission: MissionLevel
  statusLabels: {
    completed: string
    available: string
    locked: string
    lockedDescription: string
  }
  difficultyLabels: Record<MissionLevel['difficulty'], string>
  continueLabel: string
  xpLabel: string
}

function MissionCardContent({ mission, statusLabels, difficultyLabels, continueLabel, xpLabel }: MissionMapCardProps) {
  const isLocked = mission.status === 'locked'
  const isAvailable = mission.status === 'available'
  const isCompleted = mission.status === 'completed'
  const statusLabel = statusLabels[mission.status]

  return (
    <>
      <div className={`mission-card-visual mission-art-${mission.id}`} style={{ background: mission.accent }} aria-hidden="true">
        <span className="mission-art-cloud cloud-one" />
        <span className="mission-art-cloud cloud-two" />
        <span className="mission-art-hill" />
        <span className="mission-art-character">{mission.icon}</span>
        <span className="mission-art-badge">{mission.image}</span>
      </div>

      <div className="mission-card-body">
        <div className="mission-card-topline">
          <span className="mission-card-level">Level {mission.level}</span>
          <span className="mission-card-time">{mission.duration}</span>
        </div>

        <div className="mission-card-header-row">
          <div>
            <h3>{mission.title}</h3>
            <p>{mission.description}</p>
          </div>

          <div className={`mission-state-chip ${mission.status}`}>
            {isCompleted ? '✓ Complete' : isAvailable ? 'Available' : 'Locked'}
          </div>
        </div>

        <div className="mission-card-meta">
          <span>{mission.image} {difficultyLabels[mission.difficulty]}</span>
          <span>+{mission.xpReward} {xpLabel}</span>
        </div>

        <div className="mission-card-footer">
          <div className={`mission-status-pill ${mission.status}`}>
            <span aria-hidden="true">{isCompleted ? '✓' : isAvailable ? '●' : '🔒'}</span>
            {statusLabel}
          </div>

          {isLocked ? (
            <p className="mission-card-lock-note">{statusLabels.lockedDescription}</p>
          ) : (
            <div className="mission-progress-block">
              <div className="mission-progress-track">
                <span style={{ width: `${mission.progress}%` }} />
              </div>
              <strong>{mission.progress}%</strong>
              {isAvailable && (
                <button type="button" className="mission-continue-button">
                  {continueLabel} <span>→</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export function MissionMapCard(props: MissionMapCardProps) {
  const { mission } = props
  const cardClassName = `mission-card mission-card-${mission.status}`

  if (mission.status === 'locked') {
    return <article className={cardClassName}><MissionCardContent {...props} /></article>
  }

  return <Link to={`/missions/${mission.id}`} className={cardClassName}><MissionCardContent {...props} /></Link>
}
