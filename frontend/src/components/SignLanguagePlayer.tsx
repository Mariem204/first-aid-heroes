import { Icon3D } from './Icon3D'
import { useLanguage } from '../contexts/LanguageContext'

type SignLanguagePlayerProps = {
  onClose: () => void
}

export function SignLanguagePlayer({ onClose }: SignLanguagePlayerProps) {
  const { text, page } = useLanguage()

  return (
    <div
      className="sign-language-overlay"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="sign-language-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sign-language-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="sign-language-close"
          aria-label={page.mission.closeSign}
          onClick={onClose}
        >
          ×
        </button>

        <p className="sign-language-kicker"><Icon3D name="hand" className="inline-block align-middle text-2xl" /> {text.missionDetail.signLanguage}</p>
        <h2 id="sign-language-title">{page.mission.signTitle}</h2>

        <div className="sign-language-placeholder" aria-live="polite">
          <span aria-hidden="true"><Icon3D name="clapper" /></span>
          <p>{page.mission.signSoon}</p>
        </div>
      </div>
    </div>
  )
}
