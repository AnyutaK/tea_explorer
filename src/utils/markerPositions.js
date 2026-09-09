function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}
function seededRandom(seed) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}
function distance(a, b) {
  return Math.sqrt(
    Math.pow(a.x - b.x, 2) +
    Math.pow(a.y - b.y, 2)
  );
}
export function generateMarkerPositions(teas, worldId) {
  const positions = [];
  const minDistance = 12;
  const maxAttempts = 100;
  teas.forEach((tea) => {
    const baseSeed = hashString(`${worldId}-${tea.name}`);
    let position;
    let attempts = 0;
    do {
      const seed = baseSeed + attempts * 100;
      position = {
        x: 12 + seededRandom(seed) * 76,
        y: 25 + seededRandom(seed + 1) * 55,
      };
      attempts++;
    } while (
      positions.some(
        (existingPosition) =>
          distance(position, existingPosition) < minDistance
      ) &&
      attempts < maxAttempts
    );
    positions.push(position);
  });
  return positions;
}