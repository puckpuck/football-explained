import type { Point } from "./types";

/** Player id to the points he moves through after the snap. */
export type Moves = Record<string, Point[]>;

/** One example play, with the movement of both teams. The paths are general football knowledge. */
export interface Play {
  id: string;
  name: string;
  /** Formation ids. In the kicking game, the kicking team is the offense. */
  offense: string;
  defense: string;
  moves: { offense: Moves; defense: Moves };
}

const mirror = (points: Point[]): Point[] => points.map(([x, y]) => [-x, y]);
const GUNNER: Point[] = [
  [13.7, 2.6],
  [8, 9.5],
  [1.8, 12.8],
];

const LIST: Play[] = [
  {
    id: "run",
    name: "Run",
    offense: "singleback",
    defense: "nickel-4-2-5",
    moves: {
      offense: {
        lt: [[-4.7, -0.2]],
        // The left guard pulls: he runs behind the line and leads through the hole.
        lg: [
          [-1.8, -4.3],
          [3.3, -4.3],
          [4.7, -0.8],
          [4, 2.8],
        ],
        c: [[-0.8, 0.4]],
        rg: [[2.4, 0.4]],
        rt: [[3.2, 0.3]],
        y: [[6.8, 0.2]],
        qb: [[1.1, -5]],
        rb: [
          [2.4, -5.4],
          [5, -1.4],
          [5.7, 7],
        ],
        x: [[-16.5, 4.4]],
        h: [[-10, 2.6]],
        z: [[16.5, 4.4]],
      },
      defense: {
        "de-left": [
          [-5.8, -1.2],
          [-3, -3.8],
        ],
        "dt-left": [[0.9, 0.3]],
        "dt-right": [[3.6, -0.6]],
        "de-right": [[7.6, -1.9]],
        w: [[2.6, 2.7]],
        m: [[4.7, 1.4]],
        nb: [[-4.6, 3.4]],
        "cb-left": [[-9.5, 6.6]],
        "cb-right": [
          [14, 3.4],
          [10.6, 2.6],
        ],
        fs: [[1.2, 8.4]],
        ss: [[6.2, 5]],
      },
    },
  },
  {
    id: "pass",
    name: "Pass",
    offense: "singleback",
    defense: "nickel-4-2-5",
    moves: {
      offense: {
        lt: [[-5.2, -4.3]],
        lg: [[-2.5, -3.6]],
        c: [[0.9, -2.9]],
        rg: [[2.7, -3.6]],
        rt: [[5.2, -4.3]],
        y: [
          [5.85, 5.6],
          [1.2, 7],
        ],
        qb: [[2.2, -7]],
        rb: [
          [-3, -5.8],
          [-7.4, -3.4],
          [-8.4, 1],
        ],
        x: [[-16.5, 9.8]],
        h: [
          [-10, 2],
          [-1.4, 2.8],
        ],
        z: [
          [16.5, 6],
          [11, 11],
        ],
      },
      defense: {
        "de-left": [
          [-6.6, -2.6],
          [-1.8, -7],
        ],
        "dt-left": [[-1.3, -4.8]],
        "dt-right": [[1.5, -5]],
        "de-right": [
          [7.4, -2.6],
          [4.4, -5.6],
        ],
        // Quarters coverage: four defenders go deep and three guard the short area.
        w: [[-0.8, 7.6]],
        m: [[7.6, 6.8]],
        nb: [[-9.6, 7.8]],
        "cb-left": [[-14.4, 12]],
        "cb-right": [[14.4, 12]],
        fs: [[-5, 14]],
        ss: [[5, 14]],
      },
    },
  },
  {
    id: "fullback-run",
    name: "Run",
    offense: "i-formation",
    defense: "4-3-over",
    moves: {
      offense: {
        fb: [
          [3.7, -2.6],
          [4.6, 2.6],
        ],
        rb: [
          [3, -5.2],
          [5, -1],
          [5.8, 7],
        ],
      },
      defense: {},
    },
  },
  {
    id: "fullback-pass",
    name: "Pass",
    offense: "i-formation",
    defense: "4-3-over",
    moves: {
      offense: {
        fb: [
          [4.6, -4.4],
          [9.6, -1.6],
          [12, 0.6],
        ],
        qb: [[-2.2, -7]],
      },
      defense: {},
    },
  },
  {
    id: "three-four-run",
    name: "Run",
    offense: "12-personnel",
    defense: "3-4",
    moves: {
      offense: {
        c: [[-0.3, 0.3]],
        rg: [[0.9, 0.3]],
        rb: [
          [2.6, -5],
          [5.2, -1.4],
        ],
      },
      defense: {
        nt: [[0.6, -0.8]],
        "de-left": [[-3.2, -0.6]],
        "de-right": [[3.9, -0.8]],
        "ilb-left": [[1, 2.8]],
        "ilb-right": [[4.6, 1.6]],
        "olb-left": [
          [-7, -1.4],
          [-3.4, -4],
        ],
        "olb-right": [[7.8, -1.9]],
      },
    },
  },
  {
    id: "three-four-pass",
    name: "Pass",
    offense: "12-personnel",
    defense: "3-4",
    moves: {
      offense: {
        qb: [[2.2, -7]],
        c: [[-0.4, -2.4]],
        lt: [[-5.2, -4.3]],
        rt: [[5.2, -4.3]],
      },
      defense: {
        nt: [[0.5, -4.6]],
        "olb-left": [
          [-7.6, -2.6],
          [-1.8, -7.2],
        ],
        "olb-right": [
          [8, -2.6],
          [4.4, -5.6],
        ],
      },
    },
  },
  {
    id: "linebackers-run",
    name: "Run",
    offense: "12-personnel",
    defense: "4-3-over",
    moves: {
      offense: {
        rb: [
          [2.6, -5],
          [5, -1.4],
        ],
      },
      defense: { w: [[0.8, 3]], m: [[4.2, 1.8]], s: [[7.8, 0.8]] },
    },
  },
  {
    id: "linebackers-pass",
    name: "Pass",
    offense: "12-personnel",
    defense: "4-3-over",
    moves: {
      offense: {
        y: [
          [5.85, 4],
          [4.4, 9],
        ],
      },
      defense: { w: [[-8.6, 7]], m: [[0, 8]], s: [[5.6, 7.6]] },
    },
  },
  {
    id: "punt",
    name: "Punt",
    offense: "punt",
    defense: "punt-return",
    moves: {
      offense: {
        "gn-right": GUNNER,
        "gn-left": mirror(GUNNER),
        ls: [
          [0, 1.2],
          [0.6, 8],
        ],
        pp: [[2.8, -3.2]],
        p: [[0.4, -6.4]],
      },
      defense: {
        "vi-1": [
          [-16.6, 3.8],
          [-11.4, 9.6],
        ],
        "vi-2": [
          [-13.6, 4.2],
          [-8.6, 10.4],
        ],
        "vi-3": [
          [13.6, 4.2],
          [8.6, 10.4],
        ],
        "vi-4": [
          [16.6, 3.8],
          [11.4, 9.6],
        ],
        pr: [
          [2.8, 11.4],
          [4.4, 5],
        ],
      },
    },
  },
  {
    id: "field-goal",
    name: "Field goal",
    offense: "field-goal",
    defense: "field-goal-block",
    moves: { offense: { k: [[-0.6, -7.2]], ls: [[0, 0.6]] }, defense: {} },
  },
  {
    id: "kickoff",
    name: "Kickoff",
    offense: "kickoff",
    defense: "kickoff-return",
    moves: {
      offense: { k: [[0, -4.6]] },
      defense: {
        "kr-left": [
          [-3.6, 6.4],
          [-2.6, 0.4],
        ],
      },
    },
  },
];

export const PLAYS: Record<string, Play> = Object.fromEntries(LIST.map((p) => [p.id, p]));
