
function hashString(str) {
  let hash = 2166136261;

  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  return hash >>> 0;
}

function mulberry32(seed) {
  return function () {
    let t = (seed += 0x6D2B79F5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function distance(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;

  return Math.sqrt(dx * dx + dy * dy);
}

export function generateMarkerPositions(teas, worldId) {
  if (!teas.length) return [];

  const bounds = {
    minX: 9,
    maxX: 91,
    minY: 31,
    maxY: 89,
  };

  const placed = new Map();
  const positions = [];

  // Sort to prevent input order from affecting positions.
  const sortedTeas = [...teas].sort((a, b) =>
    (a.id || a.name).localeCompare(b.id || b.name)
  );

  // Slightly reduce spacing in larger collections.
  const minDistance =
    teas.length > 18 ? 10 :
    teas.length > 12 ? 12 :
    15;

  sortedTeas.forEach((tea) => {
    const id = tea.id || tea.name;
    const random = mulberry32(hashString(`${worldId}-${id}`));

    let bestPosition = null;
    let bestDistance = -1;

    for (let attempt = 0; attempt < 250; attempt++) {
      const candidate = {
        x: bounds.minX + random() * (bounds.maxX - bounds.minX),
        y: bounds.minY + random() * (bounds.maxY - bounds.minY),
      };

      const nearestDistance = positions.length
        ? Math.min(...positions.map((pos) => distance(candidate, pos)))
        : Infinity;

      if (nearestDistance >= minDistance) {
        bestPosition = candidate;
        break;
      }

      if (nearestDistance > bestDistance) {
        bestDistance = nearestDistance;
        bestPosition = candidate;
      }
    }

    placed.set(id, bestPosition);
    positions.push(bestPosition);
  });

  return teas.map((tea) => placed.get(tea.id || tea.name));
}
