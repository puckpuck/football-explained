import type { Point } from "@football/content";

/** Colors by role. Each app maps them to its own light and dark theme. */
export type Color =
  | "turf"
  | "turf-2"
  | "chalk"
  | "zone"
  | "pick"
  /** Pass rushers. */
  | "rush"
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
  /** A line through two or more points. */
  | ({ type: "line"; points: Point[]; arrow?: boolean } & Paint)
  | {
      type: "text";
      x: number;
      y: number;
      text: string;
      size: number;
      anchor: "start" | "middle";
      fill: Color;
    };

export interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** Something the reader can select. */
export interface Target {
  id: string;
  /** What a screen reader says. */
  spoken: string;
  shapes: Shape[];
  /** The area that reacts to a touch. */
  tap: Shape;
}
