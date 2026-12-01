import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import "./TeaPopup.css";
import teaImages from "../../data/teaImages.js";

export default function TeaPopup({ tea, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(onClose);

  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!tea) return;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector(".popup-close")?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeRef.current();
        return;
      }

      if (event.key !== "Tab") return;

      const elements = Array.from(
        dialogRef.current?.querySelectorAll(
          'button, a[href], input, select, textarea, [tabindex="0"]'
        ) || []
      ).filter(
        (element) =>
          !element.closest("[hidden]") &&
          !element.disabled &&
          element.getClientRects().length > 0
      );

      if (!elements.length) return;

      const first = elements[0];
      const last = elements[elements.length - 1];

      const focusOutside = !dialogRef.current.contains(
        document.activeElement
      );

      if (event.shiftKey) {
        if (document.activeElement === first || focusOutside) {
          event.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last || focusOutside) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;

      if (
        previousFocus instanceof HTMLElement &&
        previousFocus.isConnected
      ) {
        previousFocus.focus();
      }
    };
  }, [tea]);

  if (!tea) return null;

  const image = teaImages[tea.id];

  return createPortal(
    <div
      className="tea-popup-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <article
        ref={dialogRef}
        className="tea-popup"
        role="dialog"
        aria-modal="true"
        aria-labelledby="tea-popup-title"
      >
        <button
          type="button"
          className="popup-close"
          onClick={onClose}
          aria-label="Close tea information"
        >
          ×
        </button>

        <div className="popup-content" tabIndex={0}>
          <header className="popup-heading">
            <p className="popup-category">
              {tea.category || "Tea field notes"}
            </p>

            <h2 id="tea-popup-title">{tea.name}</h2>

            {tea.origin && (
              <p className="popup-origin">{tea.origin}</p>
            )}
          </header>

          {image && (
            <figure
              key={image.url}
              className="popup-tea-image"
            >
              <img
                src={image.url}
                alt={image.alt || tea.name}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.closest("figure").hidden = true;
                }}
                onLoad={(event) => {
                  event.currentTarget.closest("figure").hidden = false;
                }}
              />

              <figcaption>
                <a
                  href={image.source}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {image.credit}
                </a>

                {" · "}

                <a
                  href={image.licenseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {image.license}
                </a>
              </figcaption>
            </figure>
          )}

          <div
            className="popup-divider"
            aria-hidden="true"
          />

          <p className="popup-description">
            {tea.description}
          </p>

          <section className="popup-section">
            <h3>Tasting Notes</h3>
            <p>
              {tea.notes?.join(" · ") || "Not available"}
            </p>
          </section>

          <section className="popup-section">
            <h3>Caffeine</h3>
            <p>{tea.caffeine || "Varies"}</p>
          </section>

          {tea.brewing && (
            <section className="popup-section">
              <h3>Brewing & Preparation</h3>

              <dl className="brewing-details">
                <div>
                  <dt>Temperature</dt>
                  <dd>
                    {tea.brewing.temperature || "Varies"}
                  </dd>
                </div>

                <div>
                  <dt>Time</dt>
                  <dd>
                    {tea.brewing.steepTime || "Varies"}
                  </dd>
                </div>

                <div>
                  <dt>Quantity</dt>
                  <dd>
                    {tea.brewing.quantity || "To taste"}
                  </dd>
                </div>
              </dl>

              {tea.brewing.instructions && (
                <p>{tea.brewing.instructions}</p>
              )}
            </section>
          )}

          {tea.culturalNote && (
            <section className="popup-section cultural-note">
              <h3>History & Heritage</h3>
              <p>{tea.culturalNote}</p>
            </section>
          )}
        </div>
      </article>
    </div>,
    document.body
  );
}
