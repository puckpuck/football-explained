import { against, formationById } from "./formations";
import { PLAYS, type Play } from "./plays";
import type { Formation, Point } from "./types";

/** The players at the moment of a foul. The places are general football knowledge, not from a real play. */
export interface FoulScene {
  /** Id of a penalty. */
  foul: string;
  /** What the reader sees. */
  text: string;
  /** The example play that it happens on, "pass" if not set. On a kick, the kicking team is the offense. */
  play?: string;
  /** "snap" starts from the places before the snap, and "end" from the end of the example play. */
  moment: "snap" | "end";
  /** The player who fouls. */
  by: { team: "offense" | "defense"; id: string };
  /** Players who stand somewhere else than `moment` says. */
  at: { offense?: Record<string, Point>; defense?: Record<string, Point> };
  /** Movement to draw as arrows. */
  moves: Play["moves"];
  /** Where the ball is. A thrown ball also has the start of its line, which points back to the quarterback. */
  ball: { at: Point; from?: Point };
  /** The part of the field to show, from its left side and its far side, in yards. */
  corner: Point;
  /** Shows more of the field. 1 is the size of the picture of the line. */
  scale?: number;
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
    moment: "end",
    by: { team: "offense", id: "lt" },
    at: { offense: { lt: [-5.2, -2.9] }, defense: { "de-left": [-4.3, -4.5] } },
    moves: { offense: {}, defense: { "de-left": [[-1.4, -6.2]] } },
    ball: { at: [0.75, -6.4] },
    corner: BACKFIELD,
  },
  {
    foul: "defensive-pass-interference",
    text: "The ball is still in the air. The cornerback hits the receiver before it arrives.",
    moment: "end",
    by: { team: "defense", id: "cb-right" },
    at: {
      offense: { z: [12.6, 13.6] },
      defense: { "cb-right": [11.1, 12.7], ss: [4.6, 16.4], m: [4.6, 7.6] },
    },
    moves: { offense: { z: [[14.4, 17.4]] }, defense: {} },
    ball: { from: [7.91, 6.5], at: [10, 10] },
    corner: DOWNFIELD,
  },
  {
    foul: "offensive-pass-interference",
    text: "The receiver pushes the cornerback away to get open, and the ball is on its way.",
    moment: "end",
    by: { team: "offense", id: "z" },
    at: { offense: { z: [12, 13] }, defense: { "cb-right": [13.7, 13.9], ss: [4.6, 16.4], m: [4.6, 7.6] } },
    moves: { offense: {}, defense: { "cb-right": [[17, 15.6]] } },
    ball: { from: [7.91, 6.5], at: [9.7, 9.5] },
    corner: DOWNFIELD,
  },
  {
    foul: "illegal-contact",
    text: "The slot corner (nickel back) hits the slot receiver more than 5 yards past the line. The quarterback still has the ball.",
    moment: "end",
    by: { team: "defense", id: "nb" },
    at: {
      offense: { h: [-9, 7.2], qb: [0, -5.4], rb: [6.4, -5] },
      defense: { nb: [-7.4, 8.2], "de-left": [-3.6, -4.4], "de-right": [3.4, -4.6] },
    },
    moves: { offense: { h: [[-4.4, 10]] }, defense: {} },
    ball: { at: [0.75, -5] },
    corner: [-18, 10.8],
    scale: 1.3,
  },
  {
    foul: "roughing-the-passer",
    text: "The pass is already on its way, but the defensive end still hits the quarterback.",
    moment: "end",
    by: { team: "defense", id: "de-right" },
    at: { defense: { "de-right": [1.6, -6.2] } },
    moves: { offense: {}, defense: {} },
    ball: { from: [0, -5.8], at: [0.8, 3.4] },
    corner: BACKFIELD,
  },
  {
    foul: "block-in-the-back",
    text: "On a punt return, a blocker pushes a tackler from behind, so that the returner can get away.",
    play: "punt-jam",
    moment: "end",
    by: { team: "defense", id: "vi-4" },
    at: {
      offense: { "gn-right": [7, 10.6] },
      defense: { pr: [1.6, 11.6], "vi-4": [8.8, 9.9], "vi-3": [12.6, 6] },
    },
    moves: {
      offense: {},
      defense: {
        pr: [
          [-0.8, 9],
          [-1, 5],
        ],
      },
    },
    ball: { at: [2.35, 11.9] },
    corner: [-5, 16],
  },
];
export const foulSceneById: Record<string, FoulScene> = Object.fromEntries(
  FOUL_SCENES.map((s) => [s.foul, s]),
);

/** Both teams, with every player in his place at the moment of the foul. */
export function sceneTeams(scene: FoulScene): { offense: Formation; defense: Formation } {
  const play = PLAYS[scene.play ?? "pass"];
  const place = (f: Formation, side: "offense" | "defense"): Formation => ({
    ...f,
    players: f.players.map((p) => {
      const ran = scene.moment === "end" ? play.moves[side][p.id]?.at(-1) : undefined;
      const [x, y] = scene.at[side]?.[p.id] ?? ran ?? [p.x, p.y];
      return { ...p, x, y };
    }),
  });
  return {
    offense: place(against(formationById[play.offense], play.defense), "offense"),
    defense: place(against(formationById[play.defense], play.offense), "defense"),
  };
}
