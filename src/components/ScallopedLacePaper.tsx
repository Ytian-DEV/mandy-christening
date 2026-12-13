import { INVITATION_COPY } from "../data/invitation";
import { buildScallopGeometry } from "../utils/scallopedGeometry";

const LACE = buildScallopGeometry(360, 620);

export function ScallopedLacePaper() {
  return (
    <article className="lace-card" aria-label="Christening invitation letter">
      <svg
        className="lace-card__bg"
        viewBox="0 0 360 620"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d={LACE.svgPath} fill="#FDF9F8" stroke="#EAD8DB" strokeWidth="1" />
        {LACE.dots.map((d, i) => (
          <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fill="#D9BEC2" fillOpacity="0.72" />
        ))}
        {LACE.diamonds.map((dm, i) => (
          <polygon
            key={i}
            points={`${dm.x},${dm.y - dm.size} ${dm.x + dm.size},${dm.y} ${dm.x},${dm.y + dm.size} ${dm.x - dm.size},${dm.y}`}
            fill="#D4B5BA"
            fillOpacity="0.68"
          />
        ))}
        {LACE.archTeardrops.map((td, i) => (
          <ellipse
            key={i}
            cx={td.cx}
            cy={td.cy}
            rx={td.rx}
            ry={td.ry}
            transform={`rotate(${td.deg.toFixed(1)} ${td.cx.toFixed(1)} ${td.cy.toFixed(1)})`}
            fill="#D4B5BA"
            fillOpacity="0.74"
          />
        ))}
        {/* Top-apex 6-petal flower medallion + flanking scrolls */}
        <circle cx={LACE.flowerCenter.x} cy={LACE.flowerCenter.y} r="2.7" fill="#C89EA5" />
        {Array.from({ length: 6 }, (_, k) => {
          const pa = (k * Math.PI) / 3;
          const px = LACE.flowerCenter.x + 8 * Math.cos(pa);
          const py = LACE.flowerCenter.y + 8 * Math.sin(pa);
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
        <path
          d={`M ${LACE.flowerCenter.x - 21} ${LACE.flowerCenter.y + 4} C ${LACE.flowerCenter.x - 36} ${LACE.flowerCenter.y - 2}, ${LACE.flowerCenter.x - 44} ${LACE.flowerCenter.y + 11}, ${LACE.flowerCenter.x - 32} ${LACE.flowerCenter.y + 16}`}
          stroke="#D4B5BA"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M ${LACE.flowerCenter.x + 21} ${LACE.flowerCenter.y + 4} C ${LACE.flowerCenter.x + 36} ${LACE.flowerCenter.y - 2}, ${LACE.flowerCenter.x + 44} ${LACE.flowerCenter.y + 11}, ${LACE.flowerCenter.x + 32} ${LACE.flowerCenter.y + 16}`}
          stroke="#D4B5BA"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        {LACE.sprigs.map((s, i) => (
          <g key={i} transform={`translate(${s.x.toFixed(1)},${s.y.toFixed(1)}) rotate(${s.rotDeg})`}>
            <ellipse
              cx="4.5"
              cy="-4.5"
              rx="3.4"
              ry="1.5"
              transform="rotate(-30 4.5 -4.5)"
              fill="#D4B5BA"
              fillOpacity="0.72"
            />
            <ellipse cx="5.2" cy="0" rx="3.8" ry="1.5" fill="#D4B5BA" fillOpacity="0.72" />
            <ellipse
              cx="4.5"
              cy="4.5"
              rx="3.4"
              ry="1.5"
              transform="rotate(30 4.5 4.5)"
              fill="#D4B5BA"
              fillOpacity="0.72"
            />
          </g>
        ))}
      </svg>

      <div className="lace-card__content">
        <svg
          className="lace-card__cross"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path d="M12 2v20M6 8h12" stroke="#C8949B" strokeWidth="1.35" strokeLinecap="round" />
        </svg>

        <p className="lace-card__eyebrow">{INVITATION_COPY.eyebrow}</p>
        <p className="lace-card__subheading">{INVITATION_COPY.subheading}</p>
        <h1 className="lace-card__title">{INVITATION_COPY.childName}</h1>

        <div className="lace-card__divider" aria-hidden="true" />

        <p className="lace-card__salutation">{INVITATION_COPY.defaultSalutation}</p>

        <div className="lace-card__body">
          {INVITATION_COPY.paragraphs.map((text, idx) => (
            <p key={idx}>{text}</p>
          ))}
        </div>

        <div className="lace-card__signoff">
          <span className="lace-card__love">{INVITATION_COPY.signOffPrefix}</span>
          <span className="lace-card__signature">{INVITATION_COPY.signOffName}</span>
        </div>
      </div>
    </article>
  );
}
