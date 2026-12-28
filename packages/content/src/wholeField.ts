/** Yards from Blue's goal line, 0 to 100. Blue attacks to the right. Below 0 and above 100 are the end zones. */
export type Yard = number;

/** How the ball moved. It decides how the line is drawn. */
export type Movement = "run" | "pass" | "incomplete" | "kick";

/** Something to draw on the whole field. */
export type FieldMark =
  | { type: "line"; yard: Yard; as: "scrimmage" | "gain" | "plain"; label?: string }
  /** A shaded part of the field. */
  | { type: "band"; from: Yard; to: Yard; as: "gain" | "zone"; label?: string }
  | { type: "path"; from: Yard; to: Yard; how: Movement; past?: boolean }
  /** A ball at rest, with a caption under it. */
  | { type: "spot"; yard: Yard; label?: string }
  /** `row` is 0 at the top sideline and 1 at the bottom one. */
  | { type: "label"; yard: Yard; row: number; text: string };

export interface FieldFigure {
  /** What the picture shows, for a reader who can't see it. */
  alt: string;
  marks: FieldMark[];
  /** The ball that moves from one picture to the next. */
  ball?: Yard;
  /** The part of the field to show. Leave it out for the whole field. */
  crop?: [from: Yard, to: Yard];
}

/** The 2026 rulebook is the source for each rule number in the basics and clock topics. */
export const RULES_SEASON = 2026;

/** Name a spot as an announcer does. Blue's own half is "own", and the other half is Gold's. */
export function spotName(yard: Yard): string {
  if (yard === 50) return "midfield";
  return yard < 50 ? `own ${yard}` : `Gold's ${100 - yard}`;
}
