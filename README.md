# Tea Explorer 

*An illustrated journey through the world of tea.*

Tea Explorer is an interactive, visual encyclopedia that invites users to discover the origins, flavours, brewing methods and cultural heritage of tea through four immersive illustrated worlds.

Inspired by vintage textbooks, botanical illustrations and travel journals, the project reimagines traditional information browsing as a calm, exploratory experience.

Rather than presenting tea through a conventional catalogue, Tea Explorer allows users to discover individual teas through interactive, antique-coin-inspired markers scattered across illustrated landscapes.

**[Explore Tea Explorer 🍵](https://tea-explorer-rho.vercel.app)**

## The Four Worlds

| World | Description | Entries |
|---|---|---:|
| 🏯 True Tea | Traditional teas derived from *Camellia sinensis*, set against the winding Great Wall of China. | 22 |
| 🌸 Floral & Herbal | Botanical, floral and herbal infusions explored through a picturesque English cottage garden. | 16 |
| 🧋 Modern Tea | Contemporary tea drinks and café culture set within a nostalgic, city-pop-inspired night market. | 8 |
| 🫖 Cultural Tea | Traditional tea preparations and cultural practices presented against intricate Persian carpets. | 14 |

**60 entries. Four worlds. One journey.**

## Features

- **Immersive illustrated environments** — Four distinct landscapes with individually tailored colour palettes, lighting and atmospheric effects.
- **Interactive tea discovery** — Explore teas through antique-coin-inspired markers embedded within each environment.
- **Deterministic marker placement** — Seeded positioning with collision avoidance creates organic, consistent marker arrangements.
- **Detailed tea encyclopedia** — Discover origins, classifications, tasting notes, caffeine information, brewing recommendations and cultural significance.
- **Tea photography** — Reference photographs sourced primarily from Wikipedia and Wikimedia Commons, accompanied by attribution and licensing information.
- **Exploration journal** — Track discoveries across individual worlds, with progress preserved using localStorage.
- **Serendipitous discovery** — Discover an unexplored tea through a randomized selection feature.
- **World-specific visual identities** — Custom marker colours, background treatments and atmospheric haze.
- **Accessible interactions** — Keyboard navigation, modal focus management, Escape-to-close functionality and reduced-motion support.
- **Desktop-first design** — Expansive landscapes with horizontal exploration support on smaller screens.

## Design Philosophy

Tea Explorer was designed around the idea that learning can be an experience rather than a task.

Its visual identity combines:

- Vintage geography textbooks
- Antique botanical field guides
- Traditional cultural artwork
- Retro city-pop aesthetics
- Parchment textures and editorial typography
- Subtle, atmospheric interactions

Each world has its own personality while maintaining a cohesive visual language throughout the application.

The experience prioritizes curiosity, discovery and visual storytelling over conventional gamification.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | Component-based interface and state management |
| Vite | Development environment and production bundling |
| JavaScript | Application logic and deterministic marker generation |
| CSS3 | Responsive layouts, animations and visual styling |
| SVG | Custom favicon and vector elements |
| Web Storage API | Persistent exploration progress |
| Wikimedia APIs | Photograph and attribution metadata collection |
| Node.js | Image metadata collection script |

## Technical Highlights

### Deterministic Marker Generation

Tea markers are positioned using a seeded pseudorandom number generator combined with distance-based collision avoidance.

This approach creates organic arrangements while maintaining consistent marker positions across page reloads and world navigation.

### Data-Driven Architecture

Tea information is organized into separate datasets for each thematic world.

Reusable React components render tea markers and information popups dynamically, allowing the collection to be maintained independently of the presentation layer.

### Persistent Exploration

Discovered teas are stored locally using the browser's localStorage API, allowing users to continue their exploration across sessions without requiring authentication or a backend.

### Image Metadata Collection

A Node.js utility retrieves tea photographs and attribution metadata through Wikipedia and Wikimedia Commons APIs.

The collection script supports incremental progress, resumable execution and rate-limit handling.

### Accessible Modal Architecture

Tea information popups are rendered using React portals and support keyboard focus management, scroll locking and multiple dismissal methods.

## Project Structure

```text
tea-explorer/
├── public/
│   └── favicon.svg
├── scripts/
│   └── fetchTeaImages.mjs
├── src/
│   ├── assets/
│   │   └── worlds/
│   ├── components/
│   │   └── tea/
│   │       ├── TeaMarker.jsx
│   │       ├── TeaMarker.css
│   │       ├── TeaPopup.jsx
│   │       └── TeaPopup.css
│   ├── data/
│   │   ├── trueTea.js
│   │   ├── floralHerbal.js
│   │   ├── modernTea.js
│   │   ├── culturalTea.js
│   │   ├── teaImages.js
│   │   ├── teaImages.generated.js
│   │   └── index.js
│   ├── utils/
│   │   └── markerPositions.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone <repository-url>
cd tea-explorer
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

### Production Build

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Image Credits

The illustrated world backgrounds were created using AI-assisted image generation and curated to establish the individual visual identities of the four worlds.

Tea reference photographs are primarily sourced from Wikipedia and Wikimedia Commons.

Individual photographer credits, original sources and applicable image licences are displayed within the corresponding tea information popups.

Third-party photographs remain subject to their respective licences.

## Notes

- Tea Explorer is designed primarily for desktop exploration.
- Exploration progress is stored locally on the user's device.
- Brewing recommendations are indicative and may vary depending on the tea variety, preparation method and personal preference.
- External photographs depend on the availability of their original hosting services.
- Some tea entries may not have a dedicated reference photograph.


*Every tea has a story. Every world holds something to discover.*
