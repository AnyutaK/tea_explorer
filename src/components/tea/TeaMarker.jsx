import { useState } from "react";
import "./TeaMarker.css";

export default function TeaMarker({ tea, x, y,discovered, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      className={`tea-marker ${discovered ? "tea-marker--discovered" : ""}`}
      style={{
        left: `${x}%`,
        top: `${y}%`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onClick(tea)}
      aria-label={`Explore ${tea}`}
    >
      <span className="tea-marker-dot" />

      {hovered && (
        <span className="tea-marker-label">
          {tea}
        </span>
      )}
    </button>
  );
}