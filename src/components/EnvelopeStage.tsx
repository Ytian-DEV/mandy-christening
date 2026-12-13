import { useEffect, useState } from "react";
import { EVENT_DETAILS, INVITATION_COPY } from "../data/invitation";
import { buildScallopGeometry } from "../utils/scallopedGeometry";

interface EnvelopeStageProps {
  onOpened: () => void;
}

const MINI_LACE = buildScallopGeometry(360, 620);

export function EnvelopeStage({ onOpened }: EnvelopeStageProps) {
  const [phase, setPhase] = useState<"closed" | "opening">("closed");

  useEffect(() => {
    if (phase !== "opening") return;
    const timer = window.setTimeout(() => {
      onOpened();
    }, 1350);
    return () => window.clearTimeout(timer);
  }, [phase, onOpened]);

  const handleOpen = () => {
    if (phase === "closed") {
      setPhase("opening");
    }
  };

  return (
    <section
      className={`envelope-stage ${phase === "opening" ? "is-opening" : ""}`}
      aria-label="Christening invitation envelope"
    >
      <header className="envelope-stage__header">
        <p className="envelope-stage__subheading">{INVITATION_COPY.subheading}</p>
        <h1 className="envelope-stage__name">{INVITATION_COPY.childName}</h1>
      </header>

      <div className="envelope-stage__center">
        <button
          type="button"
          className="envelope-interactive"
          onClick={handleOpen}
          aria-label="Tap to open Mandyy's christening invitation envelope"
          disabled={phase === "opening"}
        >
          {/* Back interior & striped top flap (rotates open on click) */}
          <div className="envelope-flap-pivot" aria-hidden="true">
            <div className="envelope-flap-outer">
              <svg viewBox="0 0 320 128" width="100%" height="100%" preserveAspectRatio="none">
                <path
                  d="M 2 2 L 318 2 L 170 121 C 164 126 156 126 150 121 Z"
                  fill="#FBF4F5"
                  stroke="#E4CED1"
                  strokeWidth="1"
                />
              </svg>
            </div>
            <div className="envelope-flap-inner">
              <svg viewBox="0 0 320 128" width="100%" height="100%" preserveAspectRatio="none">
                <defs>
                  <clipPath id="stage-flap-clip">
                    <path d="M 6 120 L 100 14 C 108 6 118 4 160 4 C 202 4 212 6 220 14 L 314 120 Z" />
                  </clipPath>
                </defs>
                <path
                  d="M 2 122 L 98 12 C 107 4 118 2 160 2 C 202 2 213 4 222 12 L 318 122 Z"
                  fill="#F5E9EB"
                  stroke="#E2CACD"
                  strokeWidth="1"
                />
                <g clipPath="url(#stage-flap-clip)">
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

          {/* Envelope base back */}
          <div className="envelope-back" aria-hidden="true">
            <div className="envelope-back-liner" />
          </div>

          {/* Sliding Scalloped Lace Letter (peeks out when opening) */}
          <div className="envelope-sliding-letter" aria-hidden="true">
            <svg viewBox="0 0 360 620" className="envelope-sliding-svg">
              <path d={MINI_LACE.svgPath} fill="#FDF9F8" stroke="#EAD8DB" strokeWidth="1" />
              {MINI_LACE.dots.map((dot, i) => (
                <circle key={i} cx={dot.cx} cy={dot.cy} r={dot.r} fill="#D9BEC2" fillOpacity="0.72" />
              ))}
              {MINI_LACE.diamonds.map((dm, i) => (
                <polygon
                  key={i}
                  points={`${dm.x},${dm.y - dm.size} ${dm.x + dm.size},${dm.y} ${dm.x},${dm.y + dm.size} ${dm.x - dm.size},${dm.y}`}
                  fill="#D4B5BA"
                  fillOpacity="0.68"
                />
              ))}
              <circle cx={MINI_LACE.flowerCenter.x} cy={MINI_LACE.flowerCenter.y} r="2.7" fill="#C89EA5" />
              {Array.from({ length: 6 }, (_, k) => {
                const pa = (k * Math.PI) / 3;
                const px = MINI_LACE.flowerCenter.x + 8 * Math.cos(pa);
                const py = MINI_LACE.flowerCenter.y + 8 * Math.sin(pa);
                return (
                  <ellipse
                    key={k}
                    cx={px}
                    cy={py}
                    rx="4"
                    ry="2.2"
                    transform={`rotate(${(pa * 180) / Math.PI} ${px} ${py})`}
                    fill="#D4B5BA"
                  />
                );
              })}
            </svg>
            <div className="envelope-sliding-copy">
              <span className="sliding-eyebrow">{INVITATION_COPY.eyebrow}</span>
              <span className="sliding-sub">{INVITATION_COPY.subheading}</span>
              <span className="sliding-name">{INVITATION_COPY.childName}</span>
              <span className="sliding-dear">{INVITATION_COPY.defaultSalutation}</span>
            </div>
          </div>

          {/* Front pocket V-folds */}
          <div className="envelope-pocket-front" aria-hidden="true">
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
            <span className="envelope-dear-label">Dear Tita</span>
          </div>

          {/* Dusty-Rose Wax Seal */}
          <div className="envelope-wax-seal" aria-hidden="true">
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
        </button>

        <div className={`envelope-cue ${phase === "opening" ? "is-hidden" : ""}`}>
          <span className="envelope-cue__text">TAP ENVELOPE TO OPEN</span>
          <span className="envelope-cue__line" aria-hidden="true" />
        </div>
      </div>

      <footer className="envelope-stage__footer">
        {EVENT_DETAILS.whenShort} &bull; Talisay
      </footer>
    </section>
  );
}
