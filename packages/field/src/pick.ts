import { BELT, MARKER_RADIUS } from "@football/content";
import type { Marker, Scene } from "./scene";
import type { Point } from "./shapes";

/**
 * Find what a fingertip meant to touch. Players are smaller than a finger on a phone, so take the nearest
 * thing within `reach` yards. A touch on a marker always means that player.
 */
export function pickTarget(scene: Scene, [x, y]: Point, reach: number): Marker | "line" | null {
  let best: Marker | null = null;
  let distance = Infinity;
  for (const m of scene.markers) {
    const d = Math.hypot(m.at[0] - x, m.at[1] - y);
    if (!m.hidden && d < distance) [best, distance] = [m, d];
  }
  if (best && distance <= MARKER_RADIUS) return best;
  const toLine = scene.lineRule ? Math.abs(y + BELT) : Infinity;
  if (toLine <= reach && toLine < distance - MARKER_RADIUS) return "line";
  return distance <= reach ? best : null;
}
