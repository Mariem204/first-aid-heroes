type SignLanguagePlayerProps = {
  onClose: () => void
}

export function SignLanguagePlayer({ onClose }: SignLanguagePlayerProps) {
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
          aria-label="Fermer la langue des signes"
          onClick={onClose}
        >
          ×
        </button>

        <p className="sign-language-kicker">🤟 Langue des signes</p>
        <h2 id="sign-language-title">Cette histoire en langue des signes</h2>

        <div className="sign-language-placeholder" aria-live="polite">
          <span aria-hidden="true">🎬</span>
          <p>La version en langue des signes sera ajoutée ici prochainement.</p>
        </div>
      </div>
    </div>
  )
}
