import { EVENT_DETAILS } from "../data/invitation";

function PinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"
        stroke="#6B444C"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="10" r="2.4" stroke="#6B444C" strokeWidth="1.8" />
    </svg>
  );
}

export function LocationMapCard() {
  return (
    <section className="paper-card map-card" aria-label="Church location and directions">
      <div className="blush-map">
        <svg
          className="blush-map__svg"
          viewBox="0 0 592 230"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="592" height="230" fill="#F2E5E7" />
          <path d="M 455 230 C 485 186, 530 162, 592 146 L 592 230 Z" fill="#E9D6D9" />
          <g stroke="#FAF2F3" strokeWidth="5" strokeLinecap="round">
            <path d="M 0 58 L 592 44" />
            <path d="M 0 174 L 510 152" />
            <path d="M 96 0 L 118 230" />
            <path d="M 426 0 L 402 230" />
            <path d="M 192 64 L 208 184" />
          </g>
          <path d="M -16 128 Q 216 112 608 74" stroke="#E4CED1" strokeWidth="14" fill="none" strokeLinecap="round" />
          <path d="M -16 128 Q 216 112 608 74" stroke="#FDF9F8" strokeWidth="10" fill="none" strokeLinecap="round" />
          <path d="M 278 -10 Q 294 112 328 240" stroke="#E4CED1" strokeWidth="11" fill="none" strokeLinecap="round" />
          <path d="M 278 -10 Q 294 112 328 240" stroke="#FDF9F8" strokeWidth="7.5" fill="none" strokeLinecap="round" />
          <path d="M 476 -10 Q 464 102 442 240" stroke="#E4CED1" strokeWidth="9" fill="none" />
          <path d="M 476 -10 Q 464 102 442 240" stroke="#FDF9F8" strokeWidth="6" fill="none" />
          <circle cx="296" cy="112" r="26" fill="#C8949B" fillOpacity="0.22" />
          <circle cx="296" cy="112" r="13" fill="#C8949B" fillOpacity="0.35" />
          <path
            d="M296 76 C285.5 76 277 84.5 277 95 C277 109 296 126 296 126 C296 126 315 109 315 95 C315 84.5 306.5 76 296 76 Z"
            fill="#6B444C"
            stroke="#FDF9F8"
            strokeWidth="2"
          />
          <circle cx="296" cy="95" r="6" fill="#FDF9F8" />
        </svg>

        <div className="blush-map__tag">{EVENT_DETAILS.venueName}</div>
      </div>

      <div className="map-actions">
        <a
          className="map-btn"
          href={EVENT_DETAILS.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <PinIcon />
          <span>Google Maps</span>
        </a>
        <a
          className="map-btn"
          href={EVENT_DETAILS.appleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <PinIcon />
          <span>Apple Maps</span>
        </a>
      </div>
    </section>
  );
}
