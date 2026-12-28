import { pathsFrom, type Lesson, type Paths, type Version } from "./lessons";
import type { Citation, Point } from "./types";

const TREE = "The route tree";
const cite = (field: string, ...sources: string[]): Citation[] =>
  sources.map((source) => ({ field, source }));

/* ---------- Single routes ---------- */

/** Every route on the tree page starts from the slot receiver, who has room on both sides. */
export const TREE_FORMATION = "11-personnel";
export const TREE_PLAYER = "h";

interface Route {
  number: number;
  id: string;
  name: string;
  aka?: string;
  steps: Point[];
  /** Seconds after the snap when the ball arrives. */
  at: number;
  sum: string;
  why: string;
  watch: string;
  depth: string;
  /** What the picture shows, when it needs more than the usual sentence. */
  shown?: string;
  /** The path of the deep safety, when he matters. */
  safety?: Point[];
  sources: string[];
}

const ROUTE_LIST: Route[] = [
  {
    number: 1,
    id: "flat",
    name: "Flat",
    steps: [
      [-2, 3.4],
      [-8, 4.9],
    ],
    at: 1.5,
    depth: "1 to 3 yards",
    sum: "He runs quickly toward the sideline and stays short.",
    why: "The ball comes out fast, and the receiver has open grass ahead if nobody is near him. Running backs run it often.",
    watch:
      "A short throw to the side, right after the snap. The first tackle decides whether it gains 2 yards or 10.",
    sources: ["br-route-tree"],
  },
  {
    number: 2,
    id: "slant",
    name: "Slant",
    steps: [
      [0, 5.4],
      [6, 11.4],
    ],
    at: 1.6,
    depth: "Short",
    sum: "He takes a few steps up, then cuts inside at an angle.",
    why: "It is a fast answer to a blitz. The receiver catches the ball on the run, between defenders.",
    watch: "The quarterback throws almost at once. A tackle missed here can become a long gain.",
    sources: ["br-route-tree", "wiki-route"],
  },
  {
    number: 3,
    id: "comeback",
    name: "Comeback",
    steps: [
      [0, 14.9],
      [-2.5, 12.4],
    ],
    at: 3,
    depth: "Breaks at 12 to 15 yards",
    sum: "He runs up the field, then turns back toward the sideline.",
    why: "A defender who is afraid of the deep ball keeps running. The receiver stops, and the space is his.",
    watch: "The throw leaves before he turns. If it is late, the defender has time to come back.",
    sources: ["br-route-tree"],
  },
  {
    number: 4,
    id: "curl",
    name: "Curl",
    aka: "Hook. A short one is called a hitch",
    steps: [
      [0, 14.9],
      [2, 12.4],
    ],
    at: 2.8,
    depth: "Breaks at 12 to 15 yards",
    sum: "He runs up the field, then turns back toward the quarterback.",
    why: "It finds the soft space in front of a deep defender. The receiver's body shields the ball.",
    watch: "He stops and shows his chest to the quarterback. He is usually tackled right away.",
    sources: ["br-route-tree"],
  },
  {
    number: 5,
    id: "out",
    name: "Out",
    steps: [
      [0, 16.9],
      [-8, 16.9],
    ],
    at: 3,
    depth: "Breaks at 12 to 15 yards",
    sum: "He runs up the field, then cuts square to the sideline.",
    why: "He runs away from defenders in the middle, and he can step out of bounds to stop the clock.",
    watch: "It is a long throw across the field. If it is late, a cornerback can run in front of it.",
    sources: ["br-route-tree"],
  },
  {
    number: 6,
    id: "dig",
    name: "Dig",
    aka: "In",
    steps: [
      [0, 16.9],
      [13, 16.9],
    ],
    at: 3.6,
    depth: "Breaks at 12 to 15 yards",
    sum: "He runs up the field, then cuts square across the middle.",
    why: "It attacks the space behind the linebackers and in front of the safeties.",
    watch: "The quarterback needs time, so the blocking has to hold. The catch is often in traffic.",
    sources: ["br-route-tree"],
  },
  {
    number: 7,
    id: "corner",
    name: "Corner",
    aka: "Flag",
    steps: [
      [0, 18.9],
      [-5.5, 24.4],
    ],
    at: 3.4,
    depth: "Breaks at 10 yards or deeper",
    sum: "He runs up the field, then angles toward the deep sideline.",
    why: "It runs away from a safety in the middle, and over a cornerback who stays short.",
    watch:
      "The ball goes high, toward the sideline, where only the receiver can reach it. It is common near the end zone.",
    sources: ["br-route-tree", "wiki-route"],
  },
  {
    number: 8,
    id: "post",
    name: "Post",
    steps: [
      [0, 18.9],
      [5.5, 24.4],
    ],
    at: 3.6,
    depth: "Breaks at 10 to 20 yards",
    shown:
      "The slot receiver runs it here. The deep safety has moved to the other side, so the middle is open.",
    safety: [[5, 17]],
    sum: "He runs up the field, then angles toward the goal posts.",
    why: "It attacks the deep middle. It works best when no safety is there, or when another route has moved him.",
    watch: "Find the deep safety. If he moves the wrong way, this route can score.",
    sources: ["br-route-tree", "wiki-route"],
  },
  {
    number: 9,
    id: "go",
    name: "Go",
    aka: "Fly, streak, or fade",
    steps: [[0, 25.4]],
    at: 3.6,
    depth: "Deep",
    sum: "He runs straight up the field as fast as he can.",
    why: "It can score at once. It also pulls defenders deep, which opens space for everyone else.",
    watch: "Is the receiver even with his defender? If he is, he only has to keep running.",
    sources: ["br-route-tree"],
  },
];

/** The nine routes, in the order of the most common numbering. */
export const ROUTES = ROUTE_LIST.map(({ number, id, name, steps }) => ({
  number,
  id,
  name,
  path: pathsFrom(TREE_FORMATION, { [TREE_PLAYER]: steps })[TREE_PLAYER],
}));

const routeLessons: Lesson[] = ROUTE_LIST.map((r) => ({
  id: r.id,
  topic: "routes",
  group: TREE,
  name: r.name,
  aka: r.aka,
  sum: r.sum,
  versions: [
    {
      id: "route",
      name: `Number ${r.number} on the route tree`,
      text:
        r.shown ??
        "The slot receiver runs it here. The slot corner (nickel back) follows him, a step behind.",
      offense: TREE_FORMATION,
      defense: "cover-1",
      type: "pass",
      paths: {
        offense: pathsFrom(TREE_FORMATION, { [TREE_PLAYER]: r.steps }),
        defense: { w: [[0.4, 7.4]], ...(r.safety && { fs: r.safety }) },
      },
      beaten: ["nb"],
      only: {
        offense: ["lt", "lg", "c", "rg", "rt", "qb", TREE_PLAYER],
        defense: ["nb", "w", "fs"],
      },
      key: { offense: [TREE_PLAYER] },
      ball: [{ to: TREE_PLAYER, at: r.at }],
    },
  ],
  facts: [
    { title: "How deep", text: r.depth + "." },
    { title: "Why run it", text: r.why },
    { title: "What to watch for on TV", text: r.watch },
    {
      title: "About the number",
      text: "This is a common numbering. Some teams number their routes in another way, so announcers mostly use the names.",
    },
  ],
  cites: [...cite("sum", ...r.sources), ...cite("About the number", "br-route-tree", "wiki-route")],
}));

/* ---------- Concepts ---------- */

const SHOTGUN = "11-personnel";
type Case = Pick<Version, "id" | "name" | "text" | "ball"> & { defense?: Paths; offense?: Paths };

interface Concept {
  id: string;
  name: string;
  aka?: string;
  group: string;
  sum: string;
  offense?: string;
  defense: string;
  steps: Paths;
  /** The defender to watch. */
  key: string[];
  /** The routes that put him in a bind. They are drawn boldly. */
  pair: string[];
  cases: Case[];
  beats: string;
  watch: string;
  answer: string;
  cites: Citation[];
}

const SHORT = "Short concepts",
  DEEP = "Deeper concepts",
  FAKE = "Fakes and screens";

const CONCEPT_LIST: Concept[] = [
  {
    id: "slant-flat",
    name: "Slant-flat",
    group: SHORT,
    sum: "One receiver slants inside while another runs to the flat, the short area near the sideline. One defender can't cover both.",
    defense: "cover-3",
    steps: {
      x: [
        [0, 4.2],
        [5, 9.2],
      ],
      h: [
        [-2, 3.9],
        [-8.5, 4.9],
      ],
      z: [
        [0, 5.4],
        [-5, 10.4],
      ],
      y: [
        [3.15, 2.7],
        [12.65, 4.2],
      ],
      rb: [
        [-1.3, 4.4],
        [-2.3, 9.4],
      ],
    },
    key: ["nb"],
    pair: ["x", "h"],
    cases: [
      {
        id: "flat-covered",
        name: "The slot corner (nickel back) runs to the flat",
        text: "The slant is open behind him. Throw it to X.",
        defense: { nb: [[-16.4, 3.4]] },
        ball: [{ to: "x", at: 1.6 }],
      },
      {
        id: "slant-covered",
        name: "The slot corner stays inside",
        text: "He is in the way of the slant. Throw the flat to H.",
        defense: { nb: [[-11.6, 6.6]] },
        ball: [{ to: "h", at: 1.6 }],
      },
    ],
    beats: "Defenses with one deep safety, such as Cover 1 and Cover 3.",
    watch: "The ball is out in under two seconds. Look at the defender between the two receivers.",
    answer: "A cornerback can drive hard on the slant while another defender takes the flat.",
    cites: [...cite("versions", "usa-slant-flat"), ...cite("Meant to beat", "usa-slant-flat", "br-combos")],
  },
  {
    id: "stick",
    name: "Stick",
    group: SHORT,
    sum: "The tight end runs about 5 yards and stops, while the back runs to the flat on the same side.",
    defense: "cover-3",
    steps: {
      z: [
        [1, 8.9],
        [1, 22.9],
      ],
      y: [
        [0, 7.7],
        [1.65, 6.7],
      ],
      rb: [
        [4.7, 2.4],
        [10.7, 5.9],
        [16.2, 7.4],
      ],
      x: [
        [0, 4.2],
        [5, 9.2],
      ],
      h: [
        [0, 8.9],
        [0, 7.9],
      ],
    },
    key: ["ss"],
    pair: ["y", "rb"],
    cases: [
      {
        id: "flat-covered",
        name: "The strong safety runs to the flat",
        text: "The tight end is open where he stopped. Throw it to Y.",
        defense: { ss: [[15, 3.2]], m: [[2.4, 7]] },
        ball: [{ to: "y", at: 1.7 }],
      },
      {
        id: "stick-covered",
        name: "The strong safety stays with the tight end",
        text: "Nobody is in the flat. Throw it to the back.",
        defense: { ss: [[9.4, 5.4]], m: [[2.4, 7]] },
        ball: [{ to: "rb", at: 2.4 }],
      },
    ],
    beats:
      "Short zone defenders. Against man coverage, the tight end keeps running outside and doesn't stop.",
    watch:
      "It is a favorite when the offense needs a few yards. Look for the tight end to turn around quickly.",
    answer: "Two defenders can take the two routes and let a cornerback take the deep receiver.",
    cites: [...cite("sum", "fpc-stick"), ...cite("Meant to beat", "fpc-stick")],
  },
  {
    id: "curl-flat",
    name: "Curl-flat",
    group: SHORT,
    sum: "The outside receiver runs deeper and turns back, while the inside receiver runs to the flat in front of him.",
    defense: "cover-3",
    steps: {
      x: [
        [0, 14.7],
        [1.5, 12.7],
      ],
      h: [
        [-2, 4.4],
        [-8.5, 5.9],
      ],
      z: [
        [0, 15.9],
        [-1.5, 13.9],
      ],
      y: [
        [3.15, 3.2],
        [12.65, 4.7],
      ],
      rb: [
        [-1.3, 4.4],
        [-2.3, 9.4],
      ],
    },
    key: ["nb"],
    pair: ["x", "h"],
    cases: [
      {
        id: "flat-covered",
        name: "The slot corner (nickel back) runs to the flat",
        text: "The curl is open behind him. Throw it to X.",
        defense: { nb: [[-16.2, 4.4]] },
        ball: [{ to: "x", at: 2.7 }],
      },
      {
        id: "curl-covered",
        name: "The slot corner drops back",
        text: "He is under the curl. Throw the flat to H.",
        defense: { nb: [[-14, 8.8]] },
        ball: [{ to: "h", at: 1.9 }],
      },
    ],
    beats: "Cover 3, because its weak spot is the flats.",
    watch: "Both sides often run the same two routes. The quarterback picks a side before the snap.",
    answer: "A cornerback who sits on the curl can break it up, but then nobody is behind him.",
    cites: cite("Meant to beat", "fox-klatt"),
  },
  {
    id: "smash",
    name: "Smash",
    group: SHORT,
    sum: "The outside receiver stops short while the inside receiver runs a corner route behind him. This is a high-low: one route is in front of a defender, and one is behind him.",
    defense: "cover-2",
    steps: {
      x: [
        [0, 7.7],
        [0.5, 6.7],
      ],
      h: [
        [0, 12.9],
        [-7.5, 19.9],
      ],
      z: [
        [0, 8.9],
        [-0.5, 7.9],
      ],
      y: [
        [0.15, 11.7],
        [9.15, 19.7],
      ],
      rb: [
        [-1.3, 4.4],
        [-2.3, 9.4],
      ],
    },
    key: ["cb-left"],
    pair: ["x", "h"],
    cases: [
      {
        id: "corner-covered",
        name: "The cornerback drops back",
        text: "The short route is open in front of him. Throw it to X.",
        defense: { "cb-left": [[-16.3, 12.4]] },
        ball: [{ to: "x", at: 1.7 }],
      },
      {
        id: "short-covered",
        name: "The cornerback stays short",
        text: "The space behind him is open. Throw the corner route to H.",
        defense: { "cb-left": [[-15.4, 6.9]], fs: [[-8.6, 17]] },
        ball: [{ to: "h", at: 3.4 }],
      },
    ],
    beats: "Cover 2 and Cover 4.",
    watch: "Look at the cornerback on the outside. His feet tell you where the ball should go.",
    answer: "In Cover 2, the safety has to run to the sideline quickly to help on the corner route.",
    cites: [...cite("versions", "glazier-smash"), ...cite("Meant to beat", "glazier-smash")],
  },
  {
    id: "mesh",
    name: "Mesh",
    group: SHORT,
    sum: "Two receivers run short routes across the field from opposite sides and pass close to each other. Their defenders get stuck in the traffic.",
    defense: "cover-1",
    steps: {
      h: [
        [4, 6.9],
        [10, 8.4],
        [18, 8.4],
        [27, 8.9],
      ],
      y: [
        [-2.85, 4.7],
        [-5.85, 5.7],
        [-13.85, 6.2],
        [-22.85, 6.7],
      ],
      z: [
        [0, 8.9],
        [-6.5, 12.9],
        [-13.5, 12.4],
      ],
      x: [
        [0, 12.7],
        [-2, 19.7],
      ],
      rb: [
        [1.7, 1.4],
        [7.7, 4.4],
        [13.7, 6.4],
      ],
    },
    key: ["nb", "ss"],
    pair: ["h", "y"],
    cases: [
      {
        id: "nickel-back-stuck",
        name: "The slot corner (nickel back) gets stuck",
        text: "He has to run around the other pair. Throw it to H.",
        defense: {
          nb: [
            [-6.4, 6.4],
            [-3, 8.4],
            [4.6, 8],
          ],
          w: [[-5.6, 8]],
        },
        ball: [{ to: "h", at: 2.8 }],
      },
      {
        id: "safety-stuck",
        name: "The safety gets stuck",
        text: "He loses the tight end in the crowd. Throw it to Y.",
        defense: {
          ss: [
            [3.4, 5.8],
            [1, 7.6],
            [-5, 7],
          ],
          w: [[-2.4, 9]],
        },
        ball: [{ to: "y", at: 2.5 }],
      },
    ],
    beats: "Man coverage first. It can also stretch a zone.",
    watch:
      "Two receivers cross so close that they could touch. Receivers can't block a defender on purpose before the catch. That is a penalty.",
    answer: "Defenders can trade receivers when the two routes cross.",
    cites: [...cite("versions", "fpc-mesh"), ...cite("Meant to beat", "fpc-mesh")],
  },
  {
    id: "four-verticals",
    name: "Four verticals",
    aka: "Four verts",
    group: DEEP,
    sum: "Four receivers run straight up the field. The defense needs a deep defender for each of them. Cover 3, shown here, has only three.",
    defense: "cover-3",
    steps: {
      x: [
        [-1, 7.7],
        [-1, 23.7],
      ],
      h: [
        [3, 8.9],
        [4, 24.9],
      ],
      y: [
        [0.65, 7.7],
        [0.15, 23.7],
      ],
      z: [
        [1, 8.9],
        [1, 24.9],
      ],
      rb: [
        [0.7, 4.4],
        [-1.3, 9.4],
      ],
    },
    key: ["fs"],
    pair: ["h", "y"],
    cases: [
      {
        id: "safety-right",
        name: "The deep safety goes right",
        text: "He can't cover both inside receivers. Throw it to H, on the other side.",
        defense: { fs: [[4.4, 19.6]] },
        ball: [{ to: "h", at: 3.3 }],
      },
      {
        id: "safety-left",
        name: "The deep safety goes left",
        text: "Now the tight end is open. Throw it to Y.",
        defense: { fs: [[-4.4, 19.6]] },
        ball: [{ to: "y", at: 3.2 }],
      },
    ],
    beats: "Cover 3 and Cover 1. With a change to one inside route, it also attacks two deep safeties.",
    watch: "Find the deepest safety and see which way he leans. The ball should go the other way.",
    answer:
      "Linebackers can run back with the inside receivers. That leaves the back open for a short throw.",
    cites: cite("Meant to beat", "smart-verticals", "wiki-cover-3"),
  },
  {
    id: "flood",
    name: "Flood",
    aka: "Sail",
    group: DEEP,
    sum: "Three receivers run to the same side at three depths: deep, middle, and short.",
    defense: "cover-3",
    steps: {
      z: [
        [1.5, 8.9],
        [1.5, 24.9],
      ],
      y: [
        [1.15, 10.7],
        [4.15, 13.7],
        [12.15, 13.7],
      ],
      rb: [
        [5.7, 2.4],
        [10.7, 5.9],
        [16.2, 8.4],
      ],
      x: [
        [0, 12.7],
        [6.5, 19.7],
      ],
      h: [
        [0, 8.9],
        [0, 7.9],
      ],
    },
    key: ["ss"],
    pair: ["y", "rb"],
    cases: [
      {
        id: "short-covered",
        name: "The strong safety stays short",
        text: "The middle route is open behind him. Throw it to Y.",
        defense: { ss: [[16, 4.6]] },
        ball: [{ to: "y", at: 3.3 }],
      },
      {
        id: "middle-covered",
        name: "The strong safety drops back",
        text: "He is under the middle route. Throw it to the back.",
        defense: { ss: [[14.4, 10]] },
        ball: [{ to: "rb", at: 2.7 }],
      },
    ],
    beats: "Zone coverage, above all with three deep defenders. The deep route takes the cornerback away.",
    watch:
      "Count three receivers at different depths near one sideline. The quarterback often rolls that way.",
    answer: "Man coverage gives each route its own defender.",
    cites: cite("Meant to beat", "yfo-flood"),
  },
  {
    id: "dagger",
    name: "Dagger",
    group: DEEP,
    sum: "The slot receiver runs deep to pull the safety away. The outside receiver then cuts into the space behind him.",
    defense: "cover-2",
    steps: {
      h: [
        [2, 10.9],
        [4, 24.9],
      ],
      x: [
        [0, 15.7],
        [13.5, 15.7],
      ],
      y: [
        [-1.85, 3.7],
        [-13.85, 4.7],
      ],
      z: [
        [0, 17.9],
        [1.5, 14.9],
      ],
      rb: [
        [1.7, 1.4],
        [7.7, 4.4],
        [13.7, 6.4],
      ],
    },
    key: ["fs"],
    pair: ["h", "x"],
    cases: [
      {
        id: "safety-deep",
        name: "The safety runs deep",
        text: "The middle is empty. Throw the dig to X.",
        defense: { fs: [[-6.6, 21.4]] },
        ball: [{ to: "x", at: 3.9 }],
      },
      {
        id: "safety-short",
        name: "The safety stays",
        text: "He is in the way of the dig. Throw it deep to H.",
        defense: { fs: [[-9.4, 15]] },
        ball: [{ to: "h", at: 3.6 }],
      },
    ],
    beats: "Cover 1, Cover 2, and Cover 3.",
    watch:
      "The quarterback holds the ball for a while. Look for one receiver who clears out and one who comes in behind him.",
    answer: "A strong pass rush. These routes take a long time.",
    cites: cite("Meant to beat", "br-combos"),
  },
  {
    id: "play-action-boot",
    name: "Play-action boot",
    aka: "Bootleg",
    group: FAKE,
    sum: "The offense fakes a run to the left. The quarterback keeps the ball and rolls to the right.",
    offense: "singleback",
    defense: "cover-3",
    steps: {
      lt: [[-1.4, 1.5]],
      lg: [[-1.4, 1.5]],
      c: [[-1.4, 1.3]],
      rg: [[-1.4, 1.5]],
      rt: [[-1.4, 1.6]],
      qb: [
        [-0.8, -2.5],
        [3, -5],
        [9, -4],
      ],
      rb: [
        [-1.5, 2.4],
        [-4, 5.9],
        [-6, 8.4],
      ],
      y: [
        [-0.85, 1.2],
        [3.15, 3.2],
        [12.15, 4.7],
      ],
      x: [
        [0, 14.7],
        [7, 22.7],
      ],
      z: [
        [1, 8.9],
        [1, 23.5],
      ],
      h: [
        [0, 6.9],
        [19, 16.4],
      ],
    },
    key: ["ss"],
    pair: ["h", "y", "qb"],
    cases: [
      {
        id: "flat-covered",
        name: "The strong safety takes the tight end",
        text: "The deeper crossing route is open behind him. Throw it to H.",
        defense: {
          ss: [[14.4, 3.6]],
          "dt-left": [[-2.5, 1.6]],
          "dt-right": [[1.4, 1.6]],
          "de-left": [[-6, 1.5]],
          fs: [[-4, 21.6]],
          "cb-right": [[16, 21.6]],
          "de-right": [
            [5.6, 0.2],
            [4.6, -2.2],
          ],
          w: [[-3.6, 2.4]],
          m: [
            [1.4, 2.6],
            [3.4, 6],
          ],
        },
        ball: [{ to: "h", at: 4.2 }],
      },
      {
        id: "flat-open",
        name: "The strong safety drops back",
        text: "The tight end is alone in the flat. Throw it to Y.",
        defense: {
          ss: [[10.6, 9.6]],
          "dt-left": [[-2.5, 1.6]],
          "dt-right": [[1.4, 1.6]],
          "de-left": [[-6, 1.5]],
          fs: [[-4, 21.6]],
          "cb-right": [[16, 21.6]],
          "de-right": [
            [5.6, 0.2],
            [4.6, -2.2],
          ],
          w: [[-3.6, 2.4]],
          m: [
            [1.4, 2.6],
            [3.4, 6],
          ],
        },
        ball: [{ to: "y", at: 3 }],
      },
    ],
    beats:
      "Defenses that run forward to stop the run. The fake holds the linebackers while receivers get behind them.",
    watch: "Watch the linebackers. If their first steps are forward, the fake worked.",
    answer: "The end on the right stays home and runs at the quarterback.",
    cites: [...cite("sum", "wiki-play-action"), ...cite("Meant to beat", "wiki-play-action")],
  },
  {
    id: "rb-screen",
    name: "Running back screen",
    group: FAKE,
    sum: "The line lets the rush come through. The quarterback then throws short to the back, who has blockers in front of him.",
    defense: "cover-1",
    steps: {
      lg: [[-0.4, -2]],
      c: [
        [0.4, -1.4],
        [6, 1.1],
      ],
      rg: [
        [0.4, -1.6],
        [10, 0.6],
      ],
      rt: [
        [0.4, -1.6],
        [11.6, 0.8],
      ],
      qb: [[0, -3.6]],
      rb: [
        [1.7, 0.9],
        [7.7, 2.4],
      ],
      z: [
        [1, 8.9],
        [1, 20.9],
      ],
      y: [
        [2.15, 7.7],
        [3.15, 19.7],
      ],
      x: [
        [-1, 7.7],
        [-1, 19.7],
      ],
      h: [
        [0, 8.9],
        [0, 7.9],
      ],
    },
    key: ["de-right"],
    pair: ["rb", "c", "rg", "rt"],
    cases: [
      {
        id: "rush",
        name: "The end rushes",
        text: "He runs past the play. Throw it to the back, behind three linemen.",
        defense: {
          "dt-left": [
            [-1, -2.4],
            [-1.6, -6.9],
          ],
          "dt-right": [
            [2.6, -2.4],
            [1.6, -6.9],
          ],
          "de-right": [
            [6.6, -3],
            [2, -8],
          ],
          m: [[5.6, 3.4]],
        },
        ball: [{ to: "rb", at: 2.4 }],
      },
      {
        id: "stay",
        name: "The end stays with the back",
        text: "The screen is covered. Throw it at the back's feet and try again.",
        defense: {
          "dt-left": [
            [-1, -2.4],
            [-1.6, -6.9],
          ],
          "dt-right": [
            [2.6, -2.4],
            [1.6, -6.9],
          ],
          "de-right": [
            [7, -1.6],
            [10.8, -1.8],
          ],
          m: [[5.6, 3.4]],
        },
        ball: [{ to: [8.6, -3.6], at: 2.4 }],
      },
    ],
    beats: "Hard pass rushes and blitzes.",
    watch: "The rush gets to the quarterback too easily, and linemen run toward the sideline together.",
    answer: "A lineman who sees the back slip out and goes with him.",
    cites: [...cite("sum", "wiki-screen"), ...cite("Meant to beat", "wiki-screen")],
  },
];

/** The paths of a passing concept, for lessons in other topics that show it. */
export const conceptPaths: Record<string, Paths> = Object.fromEntries(
  CONCEPT_LIST.map((c) => [c.id, pathsFrom(c.offense ?? SHOTGUN, c.steps)]),
);

const conceptLessons: Lesson[] = CONCEPT_LIST.map((c) => ({
  id: c.id,
  topic: "routes",
  group: c.group,
  name: c.name,
  aka: c.aka,
  sum: c.sum,
  versions: c.cases.map(({ defense, ...rest }) => ({
    ...rest,
    offense: c.offense ?? SHOTGUN,
    defense: c.defense,
    type: "pass" as const,
    paths: { offense: conceptPaths[c.id], defense },
    key: { offense: c.pair, defense: c.key },
  })),
  facts: [
    { title: "Meant to beat", text: c.beats },
    { title: "What to watch for on TV", text: c.watch },
    { title: "How the defense answers", text: c.answer },
  ],
  cites: c.cites,
}));

export const ROUTE_LESSONS: Lesson[] = [...routeLessons, ...conceptLessons];
