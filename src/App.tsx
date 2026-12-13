import { useEffect, useRef, useState } from "react";
import { BotanicalBackdrop } from "./components/BotanicalBackdrop";
import { CelebrationDetails } from "./components/CelebrationDetails";
import { KeepsakeModal } from "./components/KeepsakeModal";
import { LocationMapCard } from "./components/LocationMapCard";
import { PhotoGallery } from "./components/PhotoGallery";
import { RsvpSection, type AttendanceChoice } from "./components/RsvpSection";
import { UnifiedEnvelopeHero, type EnvelopePhase } from "./components/UnifiedEnvelopeHero";
import { INVITATION_COPY } from "./data/invitation";
import { renderKeepsakeCard, type KeepsakeResult } from "./utils/renderKeepsakeCard";
import "./styles/invitation.css";

export default function App() {
  const [phase, setPhase] = useState<EnvelopePhase>("closed");
  const [guestName, setGuestName] = useState("");
  const [attendance, setAttendance] = useState<AttendanceChoice>("accepts");
  const [modalOpen, setModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [keepsake, setKeepsake] = useState<KeepsakeResult | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearPhaseTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  };

  useEffect(() => clearPhaseTimers, []);

  const handleOpenEnvelope = () => {
    if (phase !== "closed") return;
    clearPhaseTimers();

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setPhase("opened");
      return;
    }

    setPhase("opening");
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase("emerging");
      }, 920)
    );
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase("opened");
      }, 1720)
    );
  };

  const handleReplay = () => {
    clearPhaseTimers();
    setModalOpen(false);
    setPhase("closed");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleRsvpSubmit = async (name: string, choice: AttendanceChoice) => {
    setGuestName(name);
    setAttendance(choice);
    setModalOpen(true);
    setIsGenerating(true);

    try {
      const [result] = await Promise.all([
        renderKeepsakeCard(name),
        new Promise((resolve) => window.setTimeout(resolve, 550)),
      ]);
      setKeepsake(result);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="app-shell">
      <BotanicalBackdrop />

      <main className="invitation-scroll">
        <UnifiedEnvelopeHero phase={phase} onTriggerOpen={handleOpenEnvelope} />

        {phase === "opened" && (
          <div className="invitation-below-fold">
            <PhotoGallery />
            <CelebrationDetails />
            <LocationMapCard />
            <RsvpSection
              initialName={guestName}
              initialAttendance={attendance}
              isGenerating={isGenerating}
              onSubmit={handleRsvpSubmit}
            />

            <footer className="invitation-footer">
              <p className="invitation-footer__text">{INVITATION_COPY.footerCredit}</p>
              <button type="button" className="invitation-footer__replay" onClick={handleReplay}>
                Replay envelope
              </button>
            </footer>
          </div>
        )}
      </main>

      <KeepsakeModal
        isOpen={modalOpen}
        isLoading={isGenerating}
        guestName={guestName}
        attendance={attendance}
        keepsake={keepsake}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
