import { EVENT_DETAILS } from "../data/invitation";

export function CelebrationDetails() {
  return (
    <section className="paper-card details-card" aria-labelledby="details-heading">
      <h2 id="details-heading" className="card-heading">
        Celebration Details
      </h2>

      <dl className="details-ledger">
        <div className="details-ledger__row">
          <dt>WHEN</dt>
          <dd>{EVENT_DETAILS.when}</dd>
        </div>

        <div className="details-ledger__row">
          <dt>TIME</dt>
          <dd>{EVENT_DETAILS.time}</dd>
        </div>

        <div className="details-ledger__row">
          <dt>VENUE</dt>
          <dd>{EVENT_DETAILS.venueFull}</dd>
        </div>

        <div className="details-ledger__row details-ledger__row--last">
          <dt>WHAT TO WEAR</dt>
          <dd className="attire-value">
            <span>{EVENT_DETAILS.attire}</span>
            <span className="attire-swatch" aria-hidden="true" />
          </dd>
        </div>
      </dl>
    </section>
  );
}
