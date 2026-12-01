/**
 * Minimal force-directed layout: nodes repel each other, links act as springs,
 * and a weak gravity keeps the graph in the middle of the canvas.
 * O(n²) repulsion is fine for the ~30 nodes the portfolio graph has.
 */

export type SimNode = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Pinned nodes keep their position (dragged or focused node). */
  pinned: boolean;
};

export type SimLink = { source: number; target: number };

export type Bounds = { width: number; height: number };

const REPULSION = 9000;
const LINK_DISTANCE = 90;
const LINK_STRENGTH = 0.08;
const GRAVITY = 0.004;
const DAMPING = 0.62;
const PADDING = 24;

/** Initial positions on a golden-angle spiral: deterministic and evenly spread. */
export function spiralLayout(count: number, { width, height }: Bounds): SimNode[] {
  const golden = Math.PI * (3 - Math.sqrt(5));
  const step = Math.min(width, height) / 2 / Math.sqrt(count + 1);
  return Array.from({ length: count }, (_, i) => {
    const r = step * Math.sqrt(i);
    return {
      x: width / 2 + r * Math.cos(i * golden),
      y: height / 2 + r * Math.sin(i * golden),
      vx: 0,
      vy: 0,
      pinned: false,
    };
  });
}

/** Advances the simulation by one step. `alpha` (0…1) scales all forces and cools down over time. */
export function tick(nodes: SimNode[], links: SimLink[], { width, height }: Bounds, alpha: number): void {
  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i];
    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const distSq = Math.max(dx * dx + dy * dy, 25);
      const force = (REPULSION * alpha) / distSq / Math.sqrt(distSq);
      a.vx -= dx * force;
      a.vy -= dy * force;
      b.vx += dx * force;
      b.vy += dy * force;
    }
  }

  for (const { source, target } of links) {
    const a = nodes[source];
    const b = nodes[target];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dist = Math.max(Math.hypot(dx, dy), 1);
    const force = ((dist - LINK_DISTANCE) / dist) * LINK_STRENGTH * alpha;
    a.vx += dx * force;
    a.vy += dy * force;
    b.vx -= dx * force;
    b.vy -= dy * force;
  }

  for (const node of nodes) {
    if (node.pinned) {
      node.vx = 0;
      node.vy = 0;
      continue;
    }
    node.vx = (node.vx + (width / 2 - node.x) * GRAVITY * alpha) * DAMPING;
    node.vy = (node.vy + (height / 2 - node.y) * GRAVITY * alpha) * DAMPING;
    node.x = Math.min(Math.max(node.x + node.vx, PADDING), width - PADDING);
    node.y = Math.min(Math.max(node.y + node.vy, PADDING), height - PADDING);
  }
}
