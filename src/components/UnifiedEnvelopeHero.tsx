import { EVENT_DETAILS, INVITATION_COPY } from "../data/invitation";
import { ScallopedLacePaper } from "./ScallopedLacePaper";

export type EnvelopePhase = "closed" | "opening" | "emerging" | "opened";

interface UnifiedEnvelopeHeroProps {
  phase: EnvelopePhase;
  onTriggerOpen: () => void;
}

export function UnifiedEnvelopeHero({ phase, onTriggerOpen }: UnifiedEnvelopeHeroProps) {
  const isClosed = phase === "closed";

  return (
    <section
      className={`hero-stage phase-${phase}`}
      aria-label="Mandyy's christening envelope and invitation letter"
    >
      {/* Closed-state header — fades and collapses smoothly once opened */}
      <header className="hero-stage__header" aria-hidden={!isClosed}>
        <p className="hero-stage__subheading">{INVITATION_COPY.subheading}</p>
        <p className="hero-stage__name">{INVITATION_COPY.childName}</p>
      </header>

      {/* Single persistent Envelope + Scalloped Paper Assembly */}
      <div className="envelope-assembly">
        {/* Persistent Envelope Shell */}
        <div
          className={`env-shell ${isClosed ? "is-clickable" : ""}`}
          role={isClosed ? "button" : undefined}
          tabIndex={isClosed ? 0 : -1}
          aria-label={isClosed ? "Tap to open Mandyy's christening invitation envelope" : undefined}
          onClick={isClosed ? onTriggerOpen : undefined}
          onKeyDown={
            isClosed
              ? (e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onTriggerOpen();
                  }
                }
              : undefined
          }
        >
          {/* Back interior with vertical dusty-blush linen stripes */}
          <div className="env-back" aria-hidden="true">
            <div className="env-back-liner" />
          </div>

          {/* 3D Hinged Top Flap (rotates open on click to reveal striped liner) */}
          <div className="env-flap-pivot" aria-hidden="true">
            <div className="env-flap-outer">
              <svg viewBox="0 0 320 128" width="100%" height="100%" preserveAspectRatio="none">
                <path
                  d="M 2 2 L 318 2 L 170 121 C 164 126 156 126 150 121 Z"
                  fill="#FBF4F5"
                  stroke="#E4CED1"
                  strokeWidth="1"
                />
              </svg>
            </div>
            <div className="env-flap-inner">
              <svg viewBox="0 0 320 128" width="100%" height="100%" preserveAspectRatio="none">
                <defs>
                  <clipPath id="unified-flap-clip">
                    <path d="M 6 120 L 100 14 C 108 6 118 4 160 4 C 202 4 212 6 220 14 L 314 120 Z" />
                  </clipPath>
                </defs>
                <path
                  d="M 2 122 L 98 12 C 107 4 118 2 160 2 C 202 2 213 4 222 12 L 318 122 Z"
                  fill="#F5E9EB"
                  stroke="#E2CACD"
                  strokeWidth="1"
                />
                <g clipPath="url(#unified-flap-clip)">
                  <rect x="4" y="2" width="312" height="122" fill="#FAF2F3" />
                  {Array.from({ length: 26 }, (_, idx) => {
                    const x = 14 + idx * 12;
                    return (
                      <g key={x}>
                        <rect x={x} y="2" width="6" height="122" fill="#DFBFC3" />
                        <rect x={x + 6} y="2" width="1.5" height="122" fill="#CFA9AF" opacity="0.55" />
                      </g>
                    );
                  })}
                </g>
              </svg>
            </div>
          </div>

          {/* Front Pocket V-Folds */}
          <div className="env-pocket-front" aria-hidden="true">
            <svg viewBox="0 0 320 216" width="100%" height="100%" preserveAspectRatio="none">
              <path d="M 2 2 L 160 116 L 2 214 Z" fill="#F8EEEF" stroke="#E4CED1" strokeWidth="0.9" />
              <path d="M 318 2 L 160 116 L 318 214 Z" fill="#F5E9EB" stroke="#E4CED1" strokeWidth="0.9" />
              <path
                d="M 3 215 L 152 108 C 157 104 163 104 168 108 L 317 215 Z"
                fill="#FBF5F6"
                stroke="#E4CED1"
                strokeWidth="0.9"
              />
            </svg>
            <span className="env-dear-label">Dear Tita</span>
          </div>

          {/* Dusty-Rose Wax Seal */}
          <div className="env-wax-seal" aria-hidden="true">
            <svg viewBox="0 0 48 48" width="48" height="48">
              <path
                d="M24 3 C31 2.5 39 6 43 13 C46.5 19.5 45.5 29 41.5 35.5 C37.5 42 30 45.5 22.5 45 C14.5 44.5 7 40.5 4 33 C1 25.5 3 16 8 10 C13 4 18 3.4 24 3 Z"
                fill="#D4A4AA"
                stroke="#B9848B"
                strokeWidth="0.8"
              />
              <circle cx="24" cy="24" r="15.5" fill="#DFB5BA" stroke="#BA858C" strokeWidth="1.2" />
              <circle cx="24" cy="24" r="13" fill="none" stroke="#F4DFE2" strokeWidth="0.7" opacity="0.75" />
            </svg>
            <span className="wax-monogram">M</span>
          </div>
        </div>

        {/* Single Persistent Full-Detail Scalloped Lace Paper (with embedded text) */}
        <div className="paper-carrier">
          <ScallopedLacePaper />
        </div>
      </div>

      {/* Closed-state cue & date footer */}
      <div className="hero-stage__cue" aria-hidden={!isClosed}>
        <button type="button" className="hero-cue-btn" onClick={onTriggerOpen} tabIndex={isClosed ? 0 : -1}>
          <span className="envelope-cue__text">TAP ENVELOPE TO OPEN</span>
          <span className="envelope-cue__line" aria-hidden="true" />
        </button>
      </div>

      <footer className="hero-stage__footer" aria-hidden={!isClosed}>
        {EVENT_DETAILS.whenShort} &bull; Talisay
      </footer>
    </section>
  );
}
