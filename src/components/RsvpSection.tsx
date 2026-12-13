import { useState, type FormEvent } from "react";

export type AttendanceChoice = "accepts" | "wishes";

interface RsvpSectionProps {
  initialName: string;
  initialAttendance: AttendanceChoice;
  isGenerating: boolean;
  onSubmit: (name: string, attendance: AttendanceChoice) => void;
}

export function RsvpSection({
  initialName,
  initialAttendance,
  isGenerating,
  onSubmit,
}: RsvpSectionProps) {
  const [name, setName] = useState(initialName);
  const [attendance, setAttendance] = useState<AttendanceChoice>(initialAttendance);
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Please enter your name so we can personalize your invitation letter.");
      return;
    }
    setError("");
    onSubmit(trimmed, attendance);
  };

  return (
    <section className="paper-card rsvp-card" aria-labelledby="rsvp-heading">
      <h2 id="rsvp-heading" className="card-heading">
        RSVP
      </h2>
      <p className="rsvp-card__sub">
        Enter your name to save your personalized copy of Mandyy&apos;s letter.
      </p>

      <form className="rsvp-form" onSubmit={handleSubmit} noValidate>
        <div className="rsvp-field">
          <label htmlFor="guest-name-input" className="rsvp-label">
            YOUR NAME
          </label>
          <input
            id="guest-name-input"
            name="guestName"
            type="text"
            className={`rsvp-input ${error ? "rsvp-input--error" : ""}`}
            placeholder="Tita Maria"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError("");
            }}
            autoComplete="name"
            maxLength={60}
          />
          {error && (
            <p className="rsvp-error" role="alert">
              {error}
            </p>
          )}
        </div>

        <div className="rsvp-segmented" role="group" aria-label="Attendance response">
          <button
            type="button"
            className={`rsvp-seg-btn ${attendance === "accepts" ? "is-active" : ""}`}
            onClick={() => setAttendance("accepts")}
            aria-pressed={attendance === "accepts"}
          >
            Joyfully Accepts
          </button>
          <button
            type="button"
            className={`rsvp-seg-btn ${attendance === "wishes" ? "is-active" : ""}`}
            onClick={() => setAttendance("wishes")}
            aria-pressed={attendance === "wishes"}
          >
            Sends Wishes
          </button>
        </div>

        <button type="submit" className="btn-primary" disabled={isGenerating}>
          {isGenerating ? "Preparing Your Invitation..." : "Get My Invitation"}
        </button>
      </form>
    </section>
  );
}
