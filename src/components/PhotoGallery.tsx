import { useState } from "react";
import { BABY_PHOTOS, type BabyPhoto } from "../data/invitation";

export function PhotoGallery() {
  const [selected, setSelected] = useState<BabyPhoto | null>(null);

  return (
    <section className="gallery-section" aria-labelledby="gallery-heading">
      <h2 id="gallery-heading" className="section-heading">
        Meet Mandyy
      </h2>

      <div className="gallery-grid">
        {BABY_PHOTOS.map((photo) => (
          <button
            key={photo.id}
            type="button"
            className={`photo-frame ${photo.arched ? "photo-frame--arched" : ""}`}
            onClick={() => setSelected(photo)}
            aria-label={`View photo: ${photo.alt}`}
          >
            <img src={photo.src} alt={photo.alt} loading="eager" />
          </button>
        ))}
      </div>

      {selected && (
        <div
          className="photo-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selected.alt}
          onClick={() => setSelected(null)}
        >
          <div className="photo-lightbox__frame" onClick={(e) => e.stopPropagation()}>
            <img src={selected.src} alt={selected.alt} />
            <button
              type="button"
              className="photo-lightbox__close"
              onClick={() => setSelected(null)}
              aria-label="Close photo preview"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
