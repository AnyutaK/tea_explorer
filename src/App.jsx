import trueTea from "./data/trueTea";
import floralHerbal from "./data/floralHerbal";
import modernTea from "./data/modernTea";
import culturalTea from "./data/culturalTea";
import { useEffect, useState, useMemo } from "react";
import TeaMarker from "./components/tea/TeaMarker";
import { generateMarkerPositions } from "./utils/markerPositions";
import TeaPopup from "./components/tea/TeaPopup";
import trueTeaBackground from "./assets/worlds/Serpentine Great Wall Panorama.png";
import floralBackground from "./assets/worlds/Pink-Bloom English Cottage Garden.png";
import modernBackground from "./assets/worlds/City-Pop Boba Tea Night Market.png";
import culturalBackground from "./assets/worlds/Panoramic Persian carpet mosaic.png";

const worlds = [
  {
    id: "true-tea",
    label: "True Tea",
    subtitle: "The world of Camellia sinensis",
    background: "true-tea",
    image: trueTeaBackground,
    overlay: `linear-gradient(
      to bottom,
      rgba(238, 232, 218, 0.90) 0%,
      rgba(238, 232, 218, 0.65) 20%,
      rgba(238, 232, 218, 0.30) 35%,
      rgba(238, 232, 218, 0.10) 55%,
      rgba(238, 232, 218, 0.10) 100%
    )`,
    teas: trueTea,
  },
  {
    id: "floral-herbal",
    label: "Floral & Herbal",
    subtitle: "Gardens, flowers & infusions",
    background: "floral-herbal",
    image: floralBackground,
    overlay: `linear-gradient(
      to bottom,
      rgba(249, 239, 229, 0.90) 0%,
      rgba(249, 239, 229, 0.65) 20%,
      rgba(249, 239, 229, 0.30) 35%,
      rgba(249, 239, 229, 0.12) 60%,
      rgba(249, 239, 229, 0.12) 100%
    )`,
    teas: floralHerbal,
  },
  {
    id: "modern-tea",
    label: "Modern Tea",
    subtitle: "Tea in the modern world",
    background: "modern-tea",
    image: modernBackground,
    overlay: `linear-gradient(
      to bottom,
      rgba(24, 25, 43, 0.80) 0%,
      rgba(24, 25, 43, 0.55) 20%,
      rgba(24, 25, 43, 0.25) 35%,
      rgba(24, 25, 43, 0.08) 60%,
      rgba(24, 25, 43, 0.08) 100%
    )`,
    teas: modernTea,
  },
  {
    id: "cultural-tea",
    label: "Cultural Tea",
    subtitle: "Traditions, rituals & stories",
    background: "cultural-tea",
    image: culturalBackground,
    overlay: `linear-gradient(
  to bottom,
  rgba(53, 28, 22, 0.65) 0%,
  rgba(53, 28, 22, 0.40) 20%,
  rgba(53, 28, 22, 0.15) 40%,
  rgba(53, 28, 22, 0.05) 100%
)`,
    teas: culturalTea,
  },
];

function App() {
  const [activeWorld, setActiveWorld] = useState("true-tea");
  const [selectedTea, setSelectedTea] = useState(null);
  const [discoveredTeas, setDiscoveredTeas] = useState(() => {
    try {
      const saved = localStorage.getItem("tea-explorer-discovered");

      const parsed = saved ? JSON.parse(saved) : [];

      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        "tea-explorer-discovered",
        JSON.stringify([...discoveredTeas]),
      );
    } catch (error) {
      console.warn("Unable to save exploration progress", error);
    }
  }, [discoveredTeas]);

  const currentWorld = worlds.find((world) => world.id === activeWorld);
  const currentTeas = currentWorld.teas;
  const markerPositions = useMemo(
    () => generateMarkerPositions(currentTeas, activeWorld),
    [currentTeas, activeWorld],
  );
  const handleTeaClick = (tea) => {
    setSelectedTea(tea);

    setDiscoveredTeas((previous) => {
      const updated = new Set(previous);
      updated.add(tea.name);
      return updated;
    });
  };
  const exploredCount = currentTeas.filter((tea) =>
    discoveredTeas.has(tea.name),
  ).length;

  const unexploredTeas = currentTeas.filter(
    (tea) => !discoveredTeas.has(tea.name),
  );

  const handleDiscoverTea = () => {
    if (!unexploredTeas.length) return;

    const randomIndex = Math.floor(Math.random() * unexploredTeas.length);

    handleTeaClick(unexploredTeas[randomIndex]);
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
            type="button"
            aria-pressed={activeWorld === world.id}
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
      <div className="exploration-toolbar">
        <div className="discovery-shortcut">
          <button
            type="button"
            className="discover-tea-button"
            onClick={handleDiscoverTea}
            disabled={unexploredTeas.length === 0}
          >
            {unexploredTeas.length > 0
              ? "Discover a tea"
              : "Chapter fully explored"}
          </button>

          <p className="discovery-shortcut-note">
            {unexploredTeas.length > 0
              ? "A little serendipity for your journey."
              : "Every tea in this world has been discovered."}
          </p>
        </div>

        <div className="exploration-journal">
          <p className="exploration-journal-heading">Field notes</p>

          <span className="world-discovery-count">
            {exploredCount} / {currentTeas.length} explored
          </span>

          <progress
            className="exploration-progress"
            value={exploredCount}
            max={currentTeas.length}
            aria-label={`${currentWorld.label} exploration progress`}
          />

          {exploredCount === currentTeas.length && (
            <p className="exploration-complete">Chapter fully explored</p>
          )}

          {discoveredTeas.size > 0 && (
            <button
              type="button"
              className="reset-discovery"
              onClick={() => setDiscoveredTeas(new Set())}
            >
              Reset all exploration
            </button>
          )}
        </div>
      </div>
      <div className="world-exploration">
        <div className="world-viewport">
          <section
            key={activeWorld}
            className={`world world--${activeWorld}`}
            style={{
              backgroundImage: `
      ${currentWorld.overlay},
      url("${currentWorld.image}")
    `,
            }}
          >
            <div className="world-intro">
              <p>{currentWorld.subtitle}</p>
              <h2>{currentWorld.label}</h2>

              <span className="world-tea-count">
                {currentTeas.length} {currentTeas.length === 1 ? "tea" : "teas"}{" "}
                to explore
              </span>
            </div>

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
          </section>
        </div>
      </div>
      <TeaPopup tea={selectedTea} onClose={() => setSelectedTea(null)} />
    </main>
  );
}

export default App;
