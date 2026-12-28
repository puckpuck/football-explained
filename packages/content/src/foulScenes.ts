import { against, formationById } from "./formations";
import { PLAYS, type Play } from "./plays";
import type { Formation, Point } from "./types";

/** The players at the moment of a foul. The places are general football knowledge, not from a real play. */
export interface FoulScene {
  /** Id of a penalty. */
  foul: string;
  /** What the reader sees. */
  text: string;
  /** "snap" starts from the places before the snap, and "pass" from the end of the example pass. */
  moment: "snap" | "pass";
  /** The player who fouls. */
  by: { team: "offense" | "defense"; id: string };
  /** Players who stand somewhere else than `moment` says. */
  at: { offense?: Record<string, Point>; defense?: Record<string, Point> };
  /** Movement to draw as arrows. */
  moves: Play["moves"];
  /** Where the ball is. A thrown ball also has the place that it came from. */
  ball: { at: Point; from?: Point };
  /** The part of the field to show, from its left side and its far side, in yards. */
  corner: Point;
}

const NEAR_LINE: Point = [-10.5, 5.8];
const BACKFIELD: Point = [-10.5, 4.4];
const DOWNFIELD: Point = [-1, 20];

export const FOUL_SCENES: FoulScene[] = [
  {
    foul: "false-start",
    text: "The ball has not moved, but the right tackle steps back early.",
    moment: "snap",
    by: { team: "offense", id: "rt" },
    at: {},
    moves: { offense: { rt: [[4.6, -4.1]] }, defense: {} },
    ball: { at: [0, 0] },
    corner: NEAR_LINE,
  },
  {
    foul: "offside",
    text: "The ball is snapped now, and the defensive end is already past it.",
    moment: "snap",
    by: { team: "defense", id: "de-left" },
    at: { defense: { "de-left": [-6.7, -0.7] } },
    moves: {
      offense: {},
      defense: {
        "de-left": [
          [-5.6, -3.4],
          [-2.6, -5],
        ],
      },
    },
    ball: { at: [0, 0] },
    corner: NEAR_LINE,
  },
  {
    foul: "offensive-holding",
    text: "The defensive end is past the left tackle. The tackle grabs him from behind to protect the quarterback.",
    moment: "pass",
    by: { team: "offense", id: "lt" },
    at: { offense: { lt: [-5.2, -2.9] }, defense: { "de-left": [-4.3, -4.5] } },
    moves: { offense: {}, defense: { "de-left": [[-1.4, -6.2]] } },
    ball: { at: [0.75, -6.4] },
    corner: BACKFIELD,
  },
  {
    foul: "defensive-pass-interference",
    text: "The ball is still in the air. The cornerback hits the receiver before it arrives.",
    moment: "pass",
    by: { team: "defense", id: "cb-right" },
    at: { offense: { z: [12.6, 13.6] }, defense: { "cb-right": [11.1, 12.7], ss: [4.6, 16.4] } },
    moves: { offense: { z: [[14.4, 17.4]] }, defense: {} },
    ball: { from: [2.4, 6.7], at: [9.2, 15.2] },
    corner: DOWNFIELD,
  },
  {
    foul: "offensive-pass-interference",
    text: "The receiver pushes the cornerback away to get open, and the ball is on its way.",
    moment: "pass",
    by: { team: "offense", id: "z" },
    at: { offense: { z: [12, 13] }, defense: { "cb-right": [13.7, 13.9], ss: [4.6, 16.4] } },
    moves: { offense: {}, defense: { "cb-right": [[17, 15.6]] } },
    ball: { from: [2.4, 6.7], at: [7.6, 11] },
    corner: DOWNFIELD,
  },
];
export const foulSceneById: Record<string, FoulScene> = Object.fromEntries(
  FOUL_SCENES.map((s) => [s.foul, s]),
);

const OFFENSE = "11-personnel";
const DEFENSE = "nickel-4-2-5";

/** Both teams, with every player in his place at the moment of the foul. */
export function sceneTeams(scene: FoulScene): { offense: Formation; defense: Formation } {
  const place = (f: Formation, side: "offense" | "defense"): Formation => ({
    ...f,
    players: f.players.map((p) => {
      const ran = scene.moment === "pass" ? PLAYS.pass.moves[side][p.id]?.at(-1) : undefined;
      const [x, y] = scene.at[side]?.[p.id] ?? ran ?? [p.x, p.y];
      return { ...p, x, y };
    }),
  });
  return {
    offense: place(against(formationById[OFFENSE], DEFENSE), "offense"),
    defense: place(against(formationById[DEFENSE], OFFENSE), "defense"),
  };
}
