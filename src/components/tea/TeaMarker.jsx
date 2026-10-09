
import "./TeaMarker.css";

export default function TeaMarker({ tea, x, y, discovered, onClick }) {
  return (
    <button
      type="button"
      className={`tea-marker ${discovered ? "tea-marker--discovered" : ""}`}
      style={{
        left: `${x}%`,
        top: `${y}%`,
      }}
      onClick={() => onClick(tea)}
      aria-label={`Explore ${tea}`}
    >
      <span className="tea-marker-anchor">
        <span className="tea-marker-center" />
      </span>

      <span className="tea-marker-stem" />

      <span className="tea-marker-label">
        <span className="tea-marker-label-text">{tea}</span>
      </span>
    </button>
  );
}
