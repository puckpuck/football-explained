import { formationById } from "./formations";
import type { Citation, Formation, Point } from "./types";

/** Player id to the points he moves through after the snap. */
export type Paths = Record<string, Point[]>;

/** One thing that can happen on a play. It holds all that an app needs to draw and animate it. */
export interface Version {
  /** Short, and unique within the lesson. It appears in the address. */
  id: string;
  name: string;
  text: string;
  /** Formation ids. */
  offense: string;
  defense: string;
  type: "pass" | "run";
  /** Players without a path do the usual thing: block, rush, cover their man or zone, or chase the ball. */
  paths: { offense: Paths; defense?: Paths };
  /** The players to watch. */
  key: { offense?: string[]; defense?: string[] };
  /** Who gets the ball after the snap, in order. `at` is seconds after the snap. */
  ball: { to: string | Point; at: number }[];
  /** The team that the lesson is about. Its paths are drawn boldly. It is the offense when left out. */
  focus?: "defense";
  /** Draw only these players, for a lesson about one of them. */
  only?: { offense: string[]; defense: string[] };
  /** A throw that the defense takes away. The quarterback holds the ball, or a defender breaks up the pass. */
  denied?: { to: string; at: number; result: "held" | "broken up" };
  /** Defenders in man coverage who fall a few yards behind. */
  beaten?: string[];
  /** Seconds that a player waits before he moves. */
  wait?: Record<string, number>;
  /** Draw the areas of the zone defenders. */
  zones?: boolean;
}

export interface Lesson {
  /** Permanent, and unique within the topic. */
  id: string;
  /** Id of a topic in `TOPICS`. */
  topic: string;
  group: string;
  name: string;
  aka?: string;
  /** A formation that shows the same thing before the snap. */
  formation?: string;
  sum: string;
  versions: Version[];
  facts: { title: string; text: string }[];
  /** Claims with a source. `field` is `sum`, `versions`, or the title of a fact. */
  cites: Citation[];
}

/** Turn steps from each player's starting place into places on the field. */
export function pathsFrom(formationId: string, steps: Paths): Paths {
  const { players } = formationById[formationId];
  return Object.fromEntries(
    Object.entries(steps).map(([id, points]) => {
      const start = players.find((p) => p.id === id);
      if (!start) throw new Error(`${formationId} has no player ${id}`);
      return [id, points.map(([dx, dy]): Point => [round(start.x + dx), round(start.y + dy)])];
    }),
  );
}
const round = (n: number) => Math.round(n * 100) / 100;

/** A formation, with its places and jobs changed to fit the opponent. */
export type Teams = { offense: Formation; defense: Formation };
