
import { useEffect } from "react";
import "./TeaPopup.css";

export default function TeaPopup({ tea, onClose }) {
  useEffect(() => {
    if (!tea) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [tea, onClose]);

  if (!tea) return null;

  return (
    <div
      className="tea-popup-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <article
        className="tea-popup"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tea-popup-title"
      >
        <button
          className="popup-close"
          onClick={onClose}
          aria-label="Close tea information"
        >
          ×
        </button>

        <p className="popup-category">{tea.category}</p>
        <h2 id="tea-popup-title">{tea.name}</h2>
        <p className="popup-origin">{tea.origin}</p>

        <div className="popup-divider" />

        <p className="popup-description">{tea.description}</p>

        <section className="popup-section">
          <h3>Tasting Notes</h3>
          <p>{tea.notes?.join(" · ") || "Not available"}</p>
        </section>

        <section className="popup-section">
          <h3>Caffeine</h3>
          <p>{tea.caffeine || "Varies"}</p>
        </section>

        {tea.brewing && (
          <section className="popup-section">
            <h3>Brewing & Preparation</h3>

            <div className="brewing-details">
              <p><strong>Temperature:</strong> {tea.brewing.temperature}</p>
              <p><strong>Time:</strong> {tea.brewing.steepTime}</p>
              <p><strong>Quantity:</strong> {tea.brewing.quantity}</p>
            </div>

            <p>{tea.brewing.instructions}</p>
          </section>
        )}

        {tea.culturalNote && (
          <section className="popup-section cultural-note">
            <h3>History & Heritage</h3>
            <p>{tea.culturalNote}</p>
          </section>
        )}
      </article>
    </div>
  );
}
