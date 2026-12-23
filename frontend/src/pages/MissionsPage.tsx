import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import missionHeroBackground from '../assets/mission-hero-background-v2.png'
import { GuestNotice } from '../components/GuestNotice'
import { Icon3D } from '../components/Icon3D'
import { MissionMapCard } from '../components/MissionMapCard'
import { useLanguage } from '../contexts/LanguageContext'
import { topics } from '../data/topics'
import { getCoins, getMissionProgress, getNextAvatar, useHeroProfile } from '../data/user'

export function MissionsPage() {
  const { text, page } = useLanguage()
  const profile = useHeroProfile()
  const coins = getCoins(profile)
  const xpGoal = getNextAvatar(profile)?.price ?? coins
  const progress = topics.map((topic) => getMissionProgress(profile, topic.id))
  const medals = progress.filter((item) => item.isDone).length
  const stories = progress.filter((item) => item.hasStory).length

  return (
    <div className="missions-page-shell">
      <div className="missions-page">
        <section className="missions-hero" style={{ '--missions-hero-image': `url(${missionHeroBackground})` } as CSSProperties}>
          <div className="missions-hero-copy">
            <span className="missions-label">{text.missionsMap.eyebrow}</span>
            <h1>{text.missionsMap.title}</h1>
            <p>{text.missionsMap.description}</p>
          </div>

          <div className="missions-hero-visual">
            <div className="mission-progress-card">
              <div className="mission-progress-header">
                <span><Icon3D name="coin" className="inline-block align-middle text-xl" /> {page.mission.points}</span>
                <Link to="/create-hero" className="shrink-0 rounded-full bg-hero-red px-3 py-1 text-xs font-black text-white">{page.shop.open}</Link>
              </div>
              <div className="mission-xp-track"><span style={{ width: `${xpGoal ? Math.min(100, Math.round((coins / xpGoal) * 100)) : 0}%` }} /></div>
              <div className="mission-xp-text"><span dir="ltr">{coins} / {xpGoal}</span> {text.missionsMap.xp}</div>
              <div className="mission-stats-row">
                <div className="mission-stat-box">
                  <span aria-hidden="true"><Icon3D name="medal" /></span>
                  <strong dir="ltr">{medals} / {topics.length}</strong>
                  <small>{page.mission.medals}</small>
                </div>
                <div className="mission-stat-box">
                  <span aria-hidden="true"><Icon3D name="clapper" /></span>
                  <strong dir="ltr">{stories} / {topics.length}</strong>
                  <small>{page.mission.watched}</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-10" aria-labelledby="adventure-map-title">
          <h2 id="adventure-map-title" className="sr-only">{text.missionsMap.mapEyebrow}</h2>
          <GuestNotice className="mb-7" />
          <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            {topics.map((topic, index) => <MissionMapCard key={topic.id} topic={topic} number={index + 1} profile={profile} />)}
          </div>
          <div className="mission-end-card mt-8">
            <div className="mission-end-illustration"><Icon3D name="trophy" /></div>
            <div>
              <span className="mission-end-tag">{text.missionsMap.heroMaster}</span>
              <h3>{text.missionsMap.heroMasterTitle}</h3>
            </div>
          </div>
          <p className="mx-auto mt-8 max-w-3xl rounded-2xl bg-white/80 p-4 text-center text-sm font-bold leading-6 text-navy-800">{page.lessons.source}</p>
        </section>
      </div>
    </div>
  )
}
