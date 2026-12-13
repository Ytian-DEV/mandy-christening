import { formatDisplayName } from "../data/invitation";
import type { KeepsakeResult } from "../utils/renderKeepsakeCard";
import type { AttendanceChoice } from "./RsvpSection";

interface KeepsakeModalProps {
  isOpen: boolean;
  isLoading: boolean;
  guestName: string;
  attendance: AttendanceChoice;
  keepsake: KeepsakeResult | null;
  onClose: () => void;
}

export function KeepsakeModal({
  isOpen,
  isLoading,
  guestName,
  attendance,
  keepsake,
  onClose,
}: KeepsakeModalProps) {
  if (!isOpen) return null;

  const displayName = formatDisplayName(guestName);

  const handleDownload = () => {
    if (!keepsake) return;
    const url = URL.createObjectURL(keepsake.blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = keepsake.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const canNativeShare =
    typeof navigator !== "undefined" &&
    typeof navigator.share === "function" &&
    typeof navigator.canShare === "function" &&
    keepsake !== null &&
    (() => {
      try {
        const file = new File([keepsake.blob], keepsake.fileName, { type: "image/png" });
        return navigator.canShare({ files: [file] });
      } catch {
        return false;
      }
    })();

  const handleShare = async () => {
    if (!keepsake) return;
    try {
      const file = new File([keepsake.blob], keepsake.fileName, { type: "image/png" });
      await navigator.share({
        title: "Mandyy's Christening Invitation",
        text: `Mandyy's Christening — ${keepsake.salutation}`,
        files: [file],
      });
    } catch {
      // User dismissed share sheet; ignore gracefully
    }
  };

  return (
    <div
      className="keepsake-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="keepsake-title"
      onClick={onClose}
    >
      <div className="keepsake-sheet" onClick={(e) => e.stopPropagation()}>
        {isLoading || !keepsake ? (
          <div className="keepsake-loading">
            <div className="keepsake-spinner" aria-hidden="true" />
            <h2 id="keepsake-title" className="keepsake-sheet__title">
              Preparing your invitation...
            </h2>
            <p className="keepsake-sheet__sub">
              Creating your personalized keepsake letter for {displayName}.
            </p>
          </div>
        ) : (
          <>
            <h2 id="keepsake-title" className="keepsake-sheet__title">
              Thank you, {displayName}
            </h2>
            <p className="keepsake-sheet__sub">
              {attendance === "accepts"
                ? "Your personalized invitation is ready to save."
                : "Thank you for your warm wishes. Here is your keepsake copy."}
            </p>

            <div className="keepsake-preview-wrap">
              <img
                src={keepsake.dataUrl}
                alt={`Personalized christening invitation letter addressed ${keepsake.salutation}`}
                className="keepsake-preview-img"
              />
            </div>

            <button type="button" className="btn-primary" onClick={handleDownload}>
              Download Image (PNG)
            </button>

            {canNativeShare && (
              <button type="button" className="btn-secondary" onClick={handleShare}>
                Save to Photos / Share
              </button>
            )}

            <button type="button" className="keepsake-edit-link" onClick={onClose}>
              Edit name
            </button>
          </>
        )}
      </div>
    </div>
  );
}
