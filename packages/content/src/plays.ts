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
    offense: "11-personnel",
    defense: "nickel-4-2-5",
    moves: {
      offense: {
        lt: [[-4.9, -0.3]],
        // The left guard pulls: he runs behind the line and leads through the hole.
        lg: [
          [-1.5, -3],
          [4.2, -3],
          [4.95, -1],
          [4.9, 0.8],
          [4.2, 2.9],
        ],
        c: [[-1.1, 0]],
        rg: [[2.3, 0.2]],
        rt: [[3.4, 0.3]],
        y: [[6.7, -0.2]],
        qb: [[1.1, -5.3]],
        rb: [
          [2, -4.5],
          [4.3, -3.3],
          [4.95, -1],
          [5.3, 2.4],
          [5.7, 7],
        ],
        x: [[-16.5, 4.4]],
        h: [[-10, 2.6]],
        z: [[16.5, 4.4]],
      },
      defense: {
        "de-left": [
          [-6.5, -1],
          [-4.2, -3.6],
        ],
        "dt-left": [[-1.4, 1.8]],
        "dt-right": [[2.8, 2.1]],
        "de-right": [[7.6, 0.3]],
        w: [[1.4, 3.4]],
        m: [[4.2, 4.6]],
        nb: [[-4.6, 3.6]],
        "cb-left": [[-9.5, 6.6]],
        "cb-right": [
          [14, 3.4],
          [10.6, 2.6],
        ],
        fs: [[1.2, 8.4]],
        ss: [[6.6, 5.4]],
      },
    },
  },
  {
    id: "pass",
    name: "Pass",
    offense: "11-personnel",
    defense: "nickel-4-2-5",
    moves: {
      // Each blocker ends in the path of a rusher. Two of them stop the left defensive tackle.
      offense: {
        lt: [[-5.3, -3.2]],
        lg: [[-2, -2.9]],
        c: [[-0.6, -2.6]],
        rg: [[2.2, -2.9]],
        rt: [[5.5, -3.2]],
        y: [
          [5.85, 5.6],
          [1.2, 7],
        ],
        qb: [[0, -6.8]],
        rb: [
          [6.4, -6],
          [9.8, -3],
          [10.6, 0.6],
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
          [-6.6, -2.4],
          [-3, -5.6],
        ],
        "dt-left": [[-1.3, -1.2]],
        "dt-right": [[2.4, -1.4]],
        "de-right": [
          [7.2, -2.4],
          [3, -5.6],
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
          [3.9, -3.4],
          [4.95, -1],
          [5.4, 3.2],
        ],
        rb: [
          [3.6, -4.4],
          [4.9, -1],
          [3.9, 2.6],
          [3.6, 7.4],
        ],
      },
      defense: { s: [[5.9, 4.9]] },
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
        qb: [[-1.9, -6.4]],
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
        c: [[-0.5, -0.5]],
        rg: [[1.05, -0.4]],
        rb: [
          [2.8, -5],
          [6.6, -3],
        ],
        u: [[-5.2, -0.6]],
      },
      defense: {
        nt: [[0.3, 0.5]],
        "ilb-left": [[1, 2.8]],
        "olb-left": [
          [-7.8, -1.6],
          [-6.6, -4.4],
          [-3, -5],
        ],
        "olb-right": [[8, -0.8]],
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
        qb: [[0, -5.6]],
        c: [[-0.2, -2]],
        lt: [[-5.4, -3.6]],
        rt: [[5.5, -3.4]],
        u: [
          [-9.4, -1.6],
          [-10.4, 4],
        ],
      },
      defense: {
        nt: [[0.1, -0.4]],
        "olb-left": [
          [-7, -2],
          [-5.8, -5],
          [-2.6, -5.6],
        ],
        "olb-right": [
          [7.6, -2.6],
          [5.6, -5.2],
          [2.6, -5.6],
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
          [2.8, -5],
          [4.95, -1.2],
          [5.2, 0.6],
        ],
      },
      defense: { w: [[0.8, 3]], m: [[4.2, 2.8]], s: [[8.6, 1.6]] },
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
    // The same kick as "punt", but the jammers win.
    id: "punt-jam",
    name: "Punt",
    offense: "punt",
    defense: "punt-return",
    moves: {
      offense: {
        "gn-right": [
          [15.4, 3],
          [11, 8],
        ],
        "gn-left": [
          [-15.4, 3],
          [-11, 8],
        ],
      },
      defense: {
        "vi-1": [
          [-15.6, 6],
          [-9.6, 10.6],
        ],
        "vi-2": [
          [-12.8, 5],
          [-8.6, 9],
        ],
        "vi-3": [
          [12.8, 5],
          [8.6, 9],
        ],
        "vi-4": [
          [15.6, 6],
          [9.6, 10.6],
        ],
        pr: [
          [2.8, 11.4],
          [4.4, 5],
        ],
      },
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
