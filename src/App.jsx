import { useState } from "react";

const worlds = [
  {
    id: "true-tea",
    label: "True Tea",
    subtitle: "The world of Camellia sinensis",
    background: "true-tea",
  },
  {
    id: "floral-herbal",
    label: "Floral & Herbal",
    subtitle: "Gardens, flowers & infusions",
    background: "floral-herbal",
  },
  {
    id: "modern-tea",
    label: "Modern Tea",
    subtitle: "Tea in the modern world",
    background: "modern-tea",
  },
  {
    id: "cultural-tea",
    label: "Cultural Tea",
    subtitle: "Traditions, rituals & stories",
    background: "cultural-tea",
  },
];

const teas = [
  {
    name: "Longjing",
    origin: "China · Zhejiang",
    description:
      "A famous green tea with a delicate, fresh character and a gently roasted aroma.",
  },
  {
    name: "Matcha",
    origin: "Japan",
    description:
      "Finely ground green tea celebrated for its vivid colour, rich umami and traditional preparation.",
  },
  {
    name: "Darjeeling",
    origin: "India · West Bengal",
    description:
      "Light, floral and slightly fruity, often called the champagne of teas.",
  },
];

function App() {
  const [activeWorld, setActiveWorld] = useState("true-tea");
  const [selectedTea, setSelectedTea] = useState(null);
  const currentWorld = worlds.find((world) => world.id === activeWorld);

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
            onClick={() => setActiveWorld(world.id)}
          >
            {world.label}
          </button>
        ))}
      </nav>

      <section className="world">
        <div className="world-intro">
          <p>{currentWorld.subtitle}</p>
          <h2>{currentWorld.label}</h2>
        </div>

        {activeWorld === "true-tea" && (
          <div className="tea-markers">
            {teas.map((tea, index) => (
              <button
                className={`tea-marker marker-${index + 1}`}
                key={tea.name}
                onClick={() => setSelectedTea(tea)}
              >
                <span className="marker-dot"></span>
                <span className="marker-label">{tea.name}</span>
              </button>
            ))}
          </div>
        )}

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

              <p className="popup-category">TRUE TEA</p>

              <h3>{selectedTea.name}</h3>

              <p className="popup-origin">{selectedTea.origin}</p>

              <div className="popup-divider"></div>

              <p className="popup-description">
                {selectedTea.description}
              </p>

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