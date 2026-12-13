import { useState } from "react";
import { BotanicalBackdrop } from "./components/BotanicalBackdrop";
import { CelebrationDetails } from "./components/CelebrationDetails";
import { EnvelopeStage } from "./components/EnvelopeStage";
import { LocationMapCard } from "./components/LocationMapCard";
import { PhotoGallery } from "./components/PhotoGallery";
import { ScallopedLaceCard } from "./components/ScallopedLaceCard";
import { INVITATION_COPY } from "./data/invitation";
import "./styles/invitation.css";

export default function App() {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <div className="app-shell">
      <BotanicalBackdrop />

      {!isOpened ? (
        <EnvelopeStage
          onOpened={() => {
            setIsOpened(true);
            window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
          }}
        />
      ) : (
        <main className="invitation-scroll">
          <ScallopedLaceCard />
          <PhotoGallery />
          <CelebrationDetails />
          <LocationMapCard />

          <footer className="invitation-footer">
            <p className="invitation-footer__text">{INVITATION_COPY.footerCredit}</p>
            <button
              type="button"
              className="invitation-footer__replay"
              onClick={() => {
                setIsOpened(false);
                window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
              }}
            >
              Replay envelope
            </button>
          </footer>
        </main>
      )}
    </div>
  );
}
