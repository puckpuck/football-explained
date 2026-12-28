/** Colors by role. Each app maps them to its own light and dark theme. */
export type Color =
  | "turf"
  | "turf-2"
  | "chalk"
  | "zone"
  | "pick"
  | "light-ink"
  | "dark-ink"
  | "ol"
  | "qb"
  | "rb"
  | "te"
  | "wr"
  | "dl"
  | "lb"
  | "db"
  | "transparent";

interface Paint {
  fill?: Color;
  stroke?: Color;
  strokeWidth?: number;
  /** Lengths of dash and gap. */
  dash?: [number, number];
  opacity?: number;
}

/** Things to draw. Units are yards. As on a screen, y grows downward, so the offense is at the bottom. */
export type Shape =
  | ({ type: "rect"; x: number; y: number; width: number; height: number; radius?: number } & Paint)
  | ({ type: "ellipse"; x: number; y: number; rx: number; ry: number } & Paint)
  | ({ type: "line"; from: Point; to: Point; arrow?: boolean } & Paint)
  | { type: "label"; x: number; y: number; text: string };

export type Point = [x: number, y: number];
