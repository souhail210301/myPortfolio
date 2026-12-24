import { useEffect, useState, useCallback } from 'react'

function shouldShowIntro(): boolean {
  if (typeof window === 'undefined') return false
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    return false
  }
  return true
}

export default function Intro() {
  const [visible, setVisible] = useState<boolean>(() => shouldShowIntro())

  const dismiss = useCallback(() => {
    setVisible(false)
  }, [])

  useEffect(() => {
    if (!visible) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dismiss()
      }
    }
    window.addEventListener('keydown', onKeyDown)

    // Remove overlay cleanly right after the upward wipe finishes (~6.05s)
    const timer = window.setTimeout(dismiss, 6050)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.clearTimeout(timer)
    }
  }, [visible, dismiss])

  if (!visible) return null

  return (
    <div
      className="intro-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Opening title sequence"
    >
      <div className="intro-sky" aria-hidden="true" />
      <div className="intro-sun" aria-hidden="true" />

      <button
        type="button"
        onClick={dismiss}
        className="intro-skip"
        aria-label="Skip intro sequence"
      >
        Skip
      </button>

      {/* Three original flat SVG illustrations + character reveal */}
      <div className="intro-stage">
        {/* Scene 1: Coastal Desk */}
        <div className="intro-scene intro-scene-1" aria-hidden="true">
          <svg viewBox="0 0 460 280" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Window frame overlooking dusk */}
            <rect x="65" y="24" width="330" height="145" rx="10" fill="var(--bg-night)" stroke="var(--sand)" strokeWidth="3" />
            <rect x="75" y="34" width="310" height="125" rx="6" fill="var(--dusk)" fillOpacity="0.35" />
            <circle cx="230" cy="112" r="36" fill="var(--sunset)" />
            <rect x="75" y="120" width="310" height="39" fill="var(--bg-surface)" fillOpacity="0.85" />
            <rect x="228" y="34" width="4" height="125" fill="var(--bg-night)" />
            {/* Desk surface */}
            <rect x="30" y="185" width="400" height="16" rx="5" fill="var(--bg-surface)" stroke="var(--sand)" strokeWidth="2" />
            <rect x="58" y="201" width="14" height="62" rx="3" fill="var(--bg-night)" />
            <rect x="388" y="201" width="14" height="62" rx="3" fill="var(--bg-night)" />
            {/* Monitor */}
            <rect x="145" y="88" width="170" height="84" rx="8" fill="var(--bg-night)" stroke="var(--sand)" strokeWidth="3" />
            <rect x="155" y="98" width="150" height="64" rx="4" fill="var(--bg-surface)" />
            <rect x="167" y="110" width="66" height="6" rx="3" fill="var(--sunset)" />
            <rect x="167" y="123" width="98" height="6" rx="3" fill="var(--sand-muted)" />
            <rect x="180" y="136" width="76" height="6" rx="3" fill="var(--dusk)" />
            <rect x="167" y="149" width="44" height="6" rx="3" fill="var(--sand)" />
            {/* Monitor stand */}
            <rect x="218" y="172" width="24" height="13" fill="var(--sand-muted)" />
            <rect x="196" y="181" width="68" height="4" rx="2" fill="var(--sand)" />
            {/* Coffee mug */}
            <rect x="342" y="159" width="26" height="26" rx="4" fill="var(--sunset)" />
            <path d="M368 165 H376 A6 6 0 0 1 376 177 H368" stroke="var(--sand)" strokeWidth="3" fill="none" />
            <path d="M350 152 Q353 145 350 140" stroke="var(--sand)" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
            <path d="M359 152 Q362 144 359 138" stroke="var(--sand)" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
            {/* Desk lamp */}
            <path d="M92 185 L108 128 L138 118" stroke="var(--sand)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M126 112 L152 122 L138 134 Z" fill="var(--sunset)" />
            <rect x="76" y="179" width="32" height="6" rx="3" fill="var(--sand)" />
          </svg>
        </div>

        {/* Scene 2: Coastal City Skyline */}
        <div className="intro-scene intro-scene-2" aria-hidden="true">
          <svg viewBox="0 0 460 280" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Water reflection horizon */}
            <rect x="16" y="206" width="428" height="58" rx="8" fill="var(--bg-night)" />
            <rect x="16" y="206" width="428" height="3" fill="var(--sunset)" />
            <rect x="150" y="218" width="160" height="4" rx="2" fill="var(--sunset)" opacity="0.85" />
            <rect x="178" y="230" width="104" height="4" rx="2" fill="var(--sand)" opacity="0.6" />
            <rect x="200" y="242" width="60" height="3" rx="1.5" fill="var(--dusk)" opacity="0.7" />
            {/* Distant towers */}
            <rect x="48" y="132" width="40" height="74" fill="var(--bg-surface)" />
            <rect x="96" y="96" width="44" height="110" fill="var(--bg-night)" />
            <rect x="148" y="118" width="36" height="88" fill="var(--bg-surface)" />
            <rect x="192" y="64" width="52" height="142" fill="var(--bg-night)" />
            <polygon points="218,34 224,64 212,64" fill="var(--bg-night)" />
            <rect x="252" y="102" width="48" height="104" fill="var(--bg-surface)" />
            <rect x="308" y="84" width="42" height="122" fill="var(--bg-night)" />
            <rect x="358" y="128" width="52" height="78" fill="var(--bg-surface)" />
            {/* Lit window accents */}
            <rect x="106" y="112" width="8" height="6" fill="var(--sunset)" />
            <rect x="122" y="112" width="8" height="6" fill="var(--sand)" />
            <rect x="106" y="130" width="8" height="6" fill="var(--sand)" />
            <rect x="204" y="82" width="10" height="6" fill="var(--sand)" />
            <rect x="222" y="82" width="10" height="6" fill="var(--sunset)" />
            <rect x="204" y="102" width="10" height="6" fill="var(--sunset)" />
            <rect x="222" y="122" width="10" height="6" fill="var(--sand)" />
            <rect x="318" y="100" width="8" height="6" fill="var(--sunset)" />
            <rect x="332" y="118" width="8" height="6" fill="var(--sand)" />
            {/* Coastal palm silhouette left & right */}
            <path d="M40 206 Q46 170 60 154" stroke="var(--bg-night)" strokeWidth="5" strokeLinecap="round" />
            <path d="M60 154 Q40 144 26 154" stroke="var(--bg-night)" strokeWidth="4" strokeLinecap="round" />
            <path d="M60 154 Q62 134 48 126" stroke="var(--bg-night)" strokeWidth="4" strokeLinecap="round" />
            <path d="M60 154 Q78 140 88 152" stroke="var(--bg-night)" strokeWidth="4" strokeLinecap="round" />
            <path d="M422 206 Q416 172 402 158" stroke="var(--bg-night)" strokeWidth="5" strokeLinecap="round" />
            <path d="M402 158 Q384 148 372 160" stroke="var(--bg-night)" strokeWidth="4" strokeLinecap="round" />
            <path d="M402 158 Q404 138 416 130" stroke="var(--bg-night)" strokeWidth="4" strokeLinecap="round" />
            <path d="M402 158 Q422 146 432 158" stroke="var(--bg-night)" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </div>

        {/* Scene 3: Developer Tools */}
        <div className="intro-scene intro-scene-3" aria-hidden="true">
          <svg viewBox="0 0 460 280" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Terminal card */}
            <rect x="64" y="42" width="248" height="176" rx="12" fill="var(--bg-night)" stroke="var(--sand)" strokeWidth="3" />
            <rect x="64" y="42" width="248" height="30" rx="12" fill="var(--bg-surface)" />
            <circle cx="88" cy="57" r="5" fill="var(--sunset)" />
            <circle cx="106" cy="57" r="5" fill="var(--sand)" />
            <circle cx="124" cy="57" r="5" fill="var(--dusk)" />
            {/* Code lines inside terminal */}
            <rect x="86" y="92" width="18" height="6" rx="3" fill="var(--sunset)" />
            <rect x="112" y="92" width="118" height="6" rx="3" fill="var(--sand)" />
            <rect x="86" y="114" width="152" height="6" rx="3" fill="var(--sand-muted)" />
            <rect x="104" y="136" width="94" height="6" rx="3" fill="var(--dusk)" />
            <rect x="104" y="158" width="136" height="6" rx="3" fill="var(--sand)" />
            <rect x="86" y="182" width="18" height="6" rx="3" fill="var(--sunset)" />
            <rect x="112" y="180" width="10" height="12" rx="2" fill="var(--sand)" />
            {/* Stacked service blocks on right */}
            <rect x="330" y="64" width="76" height="38" rx="8" fill="var(--bg-surface)" stroke="var(--sunset)" strokeWidth="2.5" />
            <rect x="344" y="79" width="48" height="7" rx="3" fill="var(--sand)" />
            <rect x="330" y="118" width="76" height="38" rx="8" fill="var(--bg-surface)" stroke="var(--sand)" strokeWidth="2.5" />
            <rect x="344" y="133" width="48" height="7" rx="3" fill="var(--sunset)" />
            <rect x="330" y="172" width="76" height="38" rx="8" fill="var(--bg-surface)" stroke="var(--dusk)" strokeWidth="2.5" />
            <rect x="344" y="187" width="48" height="7" rx="3" fill="var(--sand-muted)" />
            {/* Connecting dashed paths */}
            <path d="M312 100 L330 84" stroke="var(--sand)" strokeWidth="2" strokeDasharray="4 4" />
            <path d="M312 136 L330 136" stroke="var(--sunset)" strokeWidth="2" strokeDasharray="4 4" />
            <path d="M312 172 L330 190" stroke="var(--sand)" strokeWidth="2" strokeDasharray="4 4" />
          </svg>
        </div>
      </div>

      {/* Split cinematic finale: bold credits left, character right */}
      <div className="intro-finale">
        <div className="intro-finale-scrim" aria-hidden="true" />
        <div className="intro-finale-inner">
          <div className="intro-credits">
            <p className="intro-credit intro-credit-1">Souhail</p>
            <div className="intro-credit-bar" aria-hidden="true" />
            <p className="intro-credit intro-credit-2">Full-stack developer</p>
            <p className="intro-credit intro-credit-3">Angular · NestJS · MongoDB</p>
          </div>

          <div className="intro-character">
            <img
              src="/assets/souhail-character.png"
              alt="Illustrated portrait of Abdennebi Souhail"
            />
          </div>
        </div>
      </div>

      <span className="intro-hint" aria-hidden="true">
        Press Esc or click Skip
      </span>
    </div>
  )
}
