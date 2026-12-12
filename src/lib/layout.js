const TAU = Math.PI * 2;
const START_ANGLE = -Math.PI / 2;
const RING_PHASE = 0.24;

/**
 * Deterministic radial layout.
 *
 * `rings` is an ordered list of
 * `{ items: [{ id, width, height }], baseRadius, perItem, minGap }`.
 * The first ring is normally a single item and lands at the origin.
 *
 * Positions are returned as top-left coordinates so they can be fed straight
 * into React Flow nodes. No DOM measurements or external layout libraries are
 * used, which keeps the result identical across reloads.
 */
export function radialLayout(rings) {
  const positions = {};

  rings.forEach((ring, ringIndex) => {
    const items = [...ring.items].sort((a, b) => a.id.localeCompare(b.id));
    if (items.length === 0) return;

    if (items.length === 1) {
      const [item] = items;
      positions[item.id] = {
        x: -(item.width ?? 0) / 2,
        y: -(item.height ?? 0) / 2,
      };
      return;
    }

    const largest = Math.max(
      ...items.map((item) => Math.max(item.width ?? 0, item.height ?? 0)),
    );
    const minGap = ring.minGap ?? 44;
    const spacingRadius = (items.length * (largest + minGap)) / TAU;
    const radius = Math.max(
      (ring.baseRadius ?? 0) + items.length * (ring.perItem ?? 0),
      spacingRadius,
    );
    const phase = START_ANGLE + ringIndex * RING_PHASE;

    items.forEach((item, index) => {
      const angle = phase + (TAU * index) / items.length;
      positions[item.id] = {
        x: Math.cos(angle) * radius - (item.width ?? 0) / 2,
        y: Math.sin(angle) * radius - (item.height ?? 0) / 2,
      };
    });
  });

  return positions;
}
