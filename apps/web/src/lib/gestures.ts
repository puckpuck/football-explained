interface Touch {
  x: number;
  y: number;
  time: number;
}

/** Name the swipe between two touches, or return null for a tap, a scroll, or a slow drag. */
export function swipeDirection(from: Touch, to: Touch): "left" | "right" | "down" | null {
  const [dx, dy] = [to.x - from.x, to.y - from.y];
  if (to.time - from.time > 700) return null;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) return dx < 0 ? "left" : "right";
  if (dy > 50 && dy > Math.abs(dx) * 1.5) return "down";
  return null;
}

/** Phones use the screen edges for their own Back gesture. */
const EDGE = 24;

type Listener = (e: React.TouchEvent) => void;

/** Props that report swipes on an element. Safe to create on each render. */
export function swipeProps(
  start: { current: Touch | null },
  onSwipe: (direction: "left" | "right" | "down", target: Element) => void,
): { onTouchStart: Listener; onTouchEnd: Listener; onTouchCancel: Listener } {
  return {
    onTouchStart: (e) => {
      const t = e.touches[0];
      const zoomed = (window.visualViewport?.scale ?? 1) > 1.05;
      const usable = e.touches.length === 1 && !zoomed && t.clientX > EDGE && t.clientX < innerWidth - EDGE;
      start.current = usable ? { x: t.clientX, y: t.clientY, time: e.timeStamp } : null;
    },
    onTouchEnd: (e) => {
      const t = e.changedTouches[0];
      const from = start.current;
      start.current = null;
      const direction = from && swipeDirection(from, { x: t.clientX, y: t.clientY, time: e.timeStamp });
      if (direction) onSwipe(direction, e.target as Element);
    },
    onTouchCancel: () => {
      start.current = null;
    },
  };
}

/** Where the phone layout starts, upright or sideways. Keep it the same as in the style sheets. */
export const PHONE = "(max-width: 860px), (max-width: 960px) and (max-height: 500px)";
export const isPhone = () => matchMedia(PHONE).matches;
export const scrollStyle = (): ScrollBehavior =>
  matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
