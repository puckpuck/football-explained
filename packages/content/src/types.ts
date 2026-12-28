export type Side = "offense" | "defense" | "special";
export type Kind = "OL" | "QB" | "RB" | "TE" | "WR" | "DL" | "LB" | "DB";
export type Player = [label: string, x: number, y: number, kind: Kind];
/** Index of the defender, then the center and radii of his zone. */
export type Zone = [player: number, x: number, y: number, rx: number, ry: number];

export interface Formation {
  id: string;
  side: Side;
  group: string;
  name: string;
  aka: string;
  /** Ids of typical opponents. The first one shows by default. */
  vs: string[];
  /** Exactly 11 players. */
  pos: Player[];
  sum: string;
  spot: string;
  when: string;
  why: string;
  risk: string;
  /** How the other side responds, or the key detail for special teams. Unused for defense. */
  answer?: string;
  lines?: "kick" | "onside";
  zones?: Zone[];
  /** Defender index to the label of the receiver he covers. */
  man?: Record<number, string>;
  /** Indexes of the pass rushers. */
  rush?: number[];
}
