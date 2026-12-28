export type Side = "offense" | "defense" | "special";
/** Group of positions. It decides the color and shape of a marker. */
export type Kind = "OL" | "QB" | "RB" | "TE" | "WR" | "DL" | "LB" | "DB";

/** x runs sideways from the ball, and y is depth. Negative y is the offense or kicking side. */
export type Point = [x: number, y: number];

export interface Player {
  /** Permanent, and unique within the formation. Links and highlights use it. */
  id: string;
  /** The letters on the marker. They can repeat, and can mean different roles in other formations. */
  label: string;
  x: number;
  y: number;
  kind: Kind;
  /** Id of a role in `ROLES`. */
  role: string;
  /** True for a player who counts as on the line of scrimmage. Only the side with the ball uses it. */
  onLine?: boolean;
}

/** An area that a defender guards: his player id, then the center and radii. */
export type Zone = [player: string, x: number, y: number, rx: number, ry: number];

/** How a defense changes against one opponent. Anything left out stays the same. */
export interface Adjustment {
  /** Player id to his new place. */
  at: Record<string, Point>;
  zones?: Zone[];
  man?: Record<string, string>;
}

/** The part of a formation that a drawing needs. */
export type Lineup = Pick<
  Formation,
  "id" | "side" | "name" | "players" | "drawing" | "lines" | "zones" | "man" | "rush"
>;

/** The part of a formation or position that a source supports. */
export interface Citation {
  /** Name of the field that holds the claim. */
  field: string;
  /** Id of a source in `SOURCES`. */
  source: string;
  /** The season the claim is true for. */
  season?: number;
  /** Rule number, for the rulebook. */
  rule?: string;
}

export interface Formation {
  id: string;
  side: Side;
  group: string;
  name: string;
  aka: string;
  /** Ids of typical opponents. The first one shows by default. */
  vs: string[];
  /** Exactly 11 players. */
  players: Player[];
  sum: string;
  spot: string;
  when: string;
  why: string;
  risk: string;
  /** How the other side responds, or the key detail for special teams. Unused for defense. */
  answer?: string;
  /** What the drawing changes on purpose, such as a distance that isn't to scale. */
  drawing?: string;
  lines?: "kick" | "onside";
  zones?: Zone[];
  /** Id of a defender to the id of the player he covers. */
  man?: Record<string, string>;
  /** Ids of the pass rushers. */
  rush?: string[];
  /** Changes by opponent id. */
  adjust?: Record<string, Adjustment>;
  /** Claims with a source. Anything not listed is general football knowledge. */
  cites?: Citation[];
}
