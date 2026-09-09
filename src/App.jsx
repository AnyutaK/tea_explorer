import trueTea from "./data/trueTea";
import floralHerbal from "./data/floralHerbal";
import modernTea from "./data/modernTea";
import culturalTea from "./data/culturalTea";
import { useEffect, useState } from "react";
import TeaMarker from "./components/tea/TeaMarker";
import { generateMarkerPositions } from "./utils/markerPositions";

const worlds = [
  {
    id: "true-tea",
    label: "True Tea",
    subtitle: "The world of Camellia sinensis",
    background: "true-tea",
    teas: trueTea,
  },
  {
    id: "floral-herbal",
    label: "Floral & Herbal",
    subtitle: "Gardens, flowers & infusions",
    background: "floral-herbal",
    teas: floralHerbal,
  },
  {
    id: "modern-tea",
    label: "Modern Tea",
    subtitle: "Tea in the modern world",
    background: "modern-tea",
    teas: modernTea,
  },
  {
    id: "cultural-tea",
    label: "Cultural Tea",
    subtitle: "Traditions, rituals & stories",
    background: "cultural-tea",
    teas: culturalTea,
  },
];
const teaByWorld = {
  "true-tea": trueTea,
  "floral-herbal": floralHerbal,
  "modern-tea": modernTea,
  "cultural-tea": culturalTea,
};
function App() {
  const [activeWorld, setActiveWorld] = useState("true-tea");
  const [selectedTea, setSelectedTea] = useState(null);
  const [discoveredTeas, setDiscoveredTeas] = useState(() => {
  const saved = localStorage.getItem("tea-explorer-discovered");
  return saved
    ? new Set(JSON.parse(saved))
    : new Set();
});
  useEffect(() => {
  localStorage.setItem(
    "tea-explorer-discovered",
    JSON.stringify([...discoveredTeas])
  );
}, [discoveredTeas]);

  const currentWorld = worlds.find((world) => world.id === activeWorld);
  const currentTeas = teaByWorld[activeWorld];
  const markerPositions = generateMarkerPositions(
  currentTeas,
  activeWorld
);
const handleTeaClick = (tea) => {
          setSelectedTea(tea);

          setDiscoveredTeas((previous) => {
            const updated = new Set(previous);
            updated.add(tea.name);
            return updated;
          });
        };

  return (
    <main className={`app world-${currentWorld.background}`}>
      <header className="header">
        <p className="eyebrow">A journey through</p>

        <h1>Tea Explorer</h1>

        <p className="tagline">
          Discover the stories, traditions and flavours behind tea.
        </p>
      </header>

      <nav className="world-navigation">
        {worlds.map((world) => (
          <button
            key={world.id}
            className={`world-button ${
              activeWorld === world.id ? "active" : ""
            }`}
            onClick={() => {
              setActiveWorld(world.id);
              setSelectedTea(null);
            }}
          >
            {world.label}
          </button>
        ))}
      </nav>

     <section
  key={activeWorld}
  className={`world world--${activeWorld}`}
>
        <div className="world-intro">
        <p>{currentWorld.subtitle}</p>
        <h2>{currentWorld.label}</h2>

        <span className="world-tea-count">
          {currentTeas.length} {currentTeas.length === 1 ? "tea" : "teas"} to explore
        </span>
      </div>
        <span className="world-discovery-count">
        {currentTeas.filter((tea) => discoveredTeas.has(tea.name)).length}
        {" / "}
        {currentTeas.length} explored
      </span>
      {discoveredTeas.size > 0 && (
  <button
    type="button"
    className="reset-discovery"
    onClick={() => {
      setDiscoveredTeas(new Set());
      localStorage.setItem(
        "tea-explorer-discovered",
        JSON.stringify([])
      );
    }}
  >
    Reset exploration
  </button>
)}
        <div className="tea-markers">
        {currentTeas.map((tea, index) => (
          <TeaMarker
            key={tea.name}
            tea={tea.name}
            x={markerPositions[index].x}
            y={markerPositions[index].y}
            discovered={discoveredTeas.has(tea.name)}
            onClick={() => handleTeaClick(tea)}
          />
        ))}          
        </div>
        {selectedTea && (
          <div
            className="tea-popup-overlay"
            onClick={() => setSelectedTea(null)}
          >
            <div
              className="tea-popup"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="popup-close"
                onClick={() => setSelectedTea(null)}
              >
                ×
              </button>

              <p className="popup-category">
                {currentWorld.label.toUpperCase()}
              </p>

              <h3>{selectedTea.name}</h3>

              <p className="popup-origin">{selectedTea.origin}</p>

              <div className="popup-divider"></div>

              <p className="popup-description">
                {selectedTea.description}
              </p>

              <div className="popup-details">
                <div className="popup-detail">
                  <span className="popup-detail-label">Type</span>
                  <span>{selectedTea.category}</span>
                </div>

                <div className="popup-detail">
                  <span className="popup-detail-label">Caffeine</span>
                  <span>{selectedTea.caffeine}</span>
                </div>
              </div>

              <div className="popup-notes">
                <span className="popup-detail-label">Tasting Notes</span>

                <div className="popup-note-list">
                  {selectedTea.notes?.map((note) => (
                    <span className="popup-note" key={note}>
                      {note}
                    </span>
                  ))}
                </div>
              </div>
              <p className="popup-hint">
                Click outside to return to the world
              </p>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

export default App;