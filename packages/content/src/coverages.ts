import { type Lesson, type Paths, type Version } from "./lessons";
import { conceptPaths } from "./routes";
import type { Citation } from "./types";

const cite = (field: string, ...sources: string[]): Citation[] =>
  sources.map((source) => ({ field, source }));
const OFFENSE = "11-personnel";

/** Routes for the plays that no passing concept covers. */
const POST_AND_GOS: Paths = {
  x: [
    [-17.5, 6],
    [-17.5, 22],
  ],
  h: [
    [-7, 6],
    [-6, 22],
  ],
  y: [
    [6.5, 6],
    [0.6, 20.4],
  ],
  z: [
    [17.5, 6],
    [17.5, 22],
  ],
  rb: [
    [3, -1],
    [1, 3.4],
  ],
};
const DEEP_SHOTS: Paths = {
  x: [
    [-16.5, 12],
    [-11, 20.5],
  ],
  h: [
    [-10, 4.6],
    [-8.6, 3.8],
  ],
  y: [
    [5.85, 3],
    [-2, 4.4],
  ],
  z: [
    [17.5, 6],
    [17.5, 22],
  ],
  rb: [
    [7, -3.4],
    [13, -0.6],
  ],
};

type Side = Pick<Version, "id" | "name" | "text" | "ball" | "paths" | "key"> & Partial<Version>;
const version = (defense: string, v: Side): Version => ({
  offense: OFFENSE,
  defense,
  type: "pass",
  focus: "defense",
  zones: true,
  ...v,
});
const strong = (defense: string, v: Omit<Side, "id" | "name">) =>
  version(defense, { id: "strong", name: "What it takes away", ...v });
const weak = (defense: string, v: Omit<Side, "id" | "name">) =>
  version(defense, { id: "weak", name: "Where it is weak", ...v });

type Entry = Omit<Lesson, "topic" | "facts"> & { spot: string; why: string; risk: string; more?: string };

const START = "Start here",
  COVERAGE = "Coverages",
  BLITZ = "Blitzes";

/* The blitzers' lanes. Each goes through a different gap. */
const COVER_0_RUSH: Paths = {
  "de-left": [
    [-4.4, 0.6],
    [-4.4, -2.4],
  ],
  fs: [
    [-6.6, -1.4],
    [-1.4, -6.6],
  ],
  w: [
    [-1.2, 1],
    [-1.1, -4.6],
  ],
};

const LIST: Entry[] = [
  {
    id: "man-and-zone",
    group: START,
    name: "Man and zone",
    sum: "There are two ways to cover receivers. In man coverage, a defender follows one receiver. In zone coverage, he guards an area. Most defenses use both.",
    versions: [
      version("cover-1", {
        id: "man",
        name: "Man",
        text: "Each defender runs with his receiver. Two receivers who cross can force a defender to run around traffic. The deep safety and one linebacker are free to help.",
        paths: {
          offense: conceptPaths.mesh,
          defense: {
            nb: [
              [-6.4, 6.4],
              [-3, 8.4],
              [4.6, 8],
            ],
            w: [[-5.6, 8]],
          },
        },
        key: { defense: ["cb-left", "nb", "ss", "cb-right", "m"] },
        ball: [{ to: "h", at: 2.8 }],
      }),
      version("cover-3", {
        id: "zone",
        name: "Zone",
        text: "The routes are the same, but defenders go to areas and watch the quarterback. The crossing receivers run from one defender to the next.",
        paths: { offense: conceptPaths.mesh },
        key: { defense: ["nb", "w", "m", "ss"] },
        ball: [{ to: "y", at: 2.2 }],
      }),
    ],
    spot: "Send a receiver across before the snap. If one defender runs with him, it is probably man. If defenders only shift a step, it is probably zone. Neither clue is certain.",
    why: "Man coverage contests every throw. Zone coverage keeps defenders' eyes on the ball.",
    risk: "In man coverage, one lost matchup can be a big play. In zone, receivers can stop in the space between two defenders.",
    more: "Many modern zones turn into man after the receivers show their routes, so the line between the two is blurry.",
    cites: cite("Good to know", "br-cover-3", "br-cover-4"),
  },
  {
    id: "disguise",
    group: START,
    name: "Disguise",
    sum: "A defense can show one coverage before the snap and play another. Both of these plays start from the same picture.",
    versions: [
      version("nickel-4-2-5", {
        id: "stay",
        name: "The safeties stay deep",
        text: "Two safeties are deep before the snap, and two are deep after it. The flat on the right is open for the tight end.",
        paths: {
          offense: conceptPaths["curl-flat"],
          defense: {
            "cb-left": [[-14.6, 14]],
            "cb-right": [[14.6, 14]],
            fs: [[-5, 15]],
            ss: [[5, 15]],
            nb: [[-11, 6.6]],
            w: [[-0.4, 7]],
            m: [[8.4, 6.6]],
          },
        },
        key: { defense: ["fs", "ss"] },
        ball: [{ to: "y", at: 2.2 }],
      }),
      version("nickel-4-2-5", {
        id: "rotate",
        name: "One safety comes down",
        text: "At the snap, the strong safety runs to the flat and the free safety moves to the middle. It is now Cover 3, and that throw is gone.",
        paths: {
          offense: conceptPaths["curl-flat"],
          defense: {
            "cb-left": [[-13.4, 15.4]],
            "cb-right": [[13.4, 15.4]],
            fs: [[0, 15.6]],
            ss: [[17.3, 3.9]],
            nb: [[-13, 6.4]],
            w: [[-4.4, 7]],
            m: [[4.4, 7]],
          },
        },
        key: { offense: ["y"], defense: ["fs", "ss"] },
        ball: [],
        denied: { to: "y", at: 2.9, result: "held" },
      }),
    ],
    spot: "Watch the safeties in the last second before the snap. A safety who creeps forward or starts to turn is giving it away.",
    why: "The quarterback makes his first plan before the snap. A late change makes him start over while the rush is coming.",
    risk: "A defender who starts in the wrong place has farther to run.",
    cites: cite("sum", "br-cover-3"),
  },
  {
    id: "cover-0",
    group: COVERAGE,
    name: "Cover 0",
    aka: "Zero blitz",
    formation: "cover-0",
    sum: "The zero means nobody is deep. Every receiver has one defender, and everyone else rushes.",
    versions: [
      strong("cover-0", {
        text: "Six defenders rush. The quarterback has very little time, and long routes don't have time to develop.",
        paths: { offense: conceptPaths["four-verticals"], defense: COVER_0_RUSH },
        key: { defense: ["fs", "w"] },
        ball: [],
      }),
      weak("cover-0", {
        text: "A quick throw beats the rush. If X breaks one tackle, nobody is behind him.",
        paths: {
          offense: conceptPaths["slant-flat"],
          defense: {
            ...COVER_0_RUSH,
            "cb-left": [
              [-16.4, 4.6],
              [-14.3, 6.9],
            ],
          },
        },
        key: { defense: ["cb-left"] },
        ball: [{ to: "x", at: 1.7 }],
      }),
    ],
    spot: "No safety is deep, and extra players crowd the line.",
    why: "It forces the quarterback to throw before he wants to.",
    risk: "Any lost matchup can score. Offenses answer with slants and other fast throws.",
    cites: cite("sum", "wiki-cover-3"),
  },
  {
    id: "cover-1",
    group: COVERAGE,
    name: "Cover 1",
    aka: "Man free",
    formation: "cover-1",
    sum: "The one is a single safety in the deep middle. Five others play man coverage, and one linebacker is free to help.",
    versions: [
      strong("cover-1", {
        text: "Each receiver has a defender next to him, so every throw is contested. Here the cornerback breaks up the pass to X.",
        paths: {
          defense: {
            "cb-left": [
              [-16.2, 12.6],
              [-14.3, 12],
            ],
          },
          offense: conceptPaths["curl-flat"],
        },
        key: { offense: ["x"], defense: ["cb-left", "nb", "ss", "cb-right"] },
        ball: [],
        denied: { to: "x", at: 2.8, result: "broken up" },
      }),
      weak("cover-1", {
        text: "Receivers who cross make defenders run through traffic. H gets away from the slot corner (nickel back).",
        paths: {
          offense: conceptPaths.mesh,
          defense: {
            nb: [
              [-6.4, 6.4],
              [-3, 8.4],
              [4.6, 8],
            ],
            w: [[-5.6, 8]],
          },
        },
        key: { defense: ["nb"] },
        ball: [{ to: "h", at: 2.8 }],
      }),
    ],
    spot: "One safety is in the deep middle, and the cornerbacks are often close to the receivers.",
    why: "It contests every throw and still has one player deep.",
    risk: "Crossing routes, and two deep routes at once, because the safety can help on only one.",
    cites: cite("sum", "wiki-cover-3").concat(cite("Where it is weak", "wiki-cover-3")),
  },
  {
    id: "cover-2",
    group: COVERAGE,
    name: "Cover 2",
    formation: "cover-2",
    sum: "Two safeties each take half of the deep field. Five defenders split the short area.",
    versions: [
      strong("cover-2", {
        text: "A cornerback waits in each flat. The quarterback wants the quick throw to H, but he has to hold the ball.",
        paths: {
          defense: {
            "cb-left": [
              [-16.2, 6],
              [-17.3, 4],
            ],
          },
          offense: conceptPaths["curl-flat"],
        },
        key: { offense: ["h"], defense: ["cb-left", "cb-right"] },
        ball: [],
        denied: { to: "h", at: 2, result: "held" },
      }),
      weak("cover-2", {
        text: "The outside receivers pull the safeties apart. Y runs into the deep middle between them.",
        paths: { offense: POST_AND_GOS, defense: { fs: [[-9.5, 20.6]], ss: [[9.5, 20.6]] } },
        key: { defense: ["fs", "ss"] },
        ball: [{ to: "y", at: 3.3 }],
      }),
    ],
    spot: "Two safeties are deep and wide, and the cornerbacks are close.",
    why: "Five short defenders take away quick throws.",
    risk: "The deep middle, and the sideline between a cornerback and the safety behind him.",
    cites: cite("sum", "wiki-cover-3").concat(cite("Where it is weak", "wiki-cover-3")),
  },
  {
    id: "tampa-2",
    group: COVERAGE,
    name: "Tampa 2",
    formation: "tampa-2",
    sum: "It is Cover 2 with one change: the middle linebacker runs back to guard the deep middle.",
    versions: [
      strong("tampa-2", {
        text: "This is the throw that beats Cover 2. Now the middle linebacker is there, and he breaks it up.",
        paths: { defense: { m: [[0.6, 20]] }, offense: POST_AND_GOS },
        key: { offense: ["y"], defense: ["m"] },
        ball: [],
        denied: { to: "y", at: 3.3, result: "broken up" },
      }),
      weak("tampa-2", {
        text: "With the middle linebacker gone, there is space between the other linebacker and the cornerback.",
        paths: {
          offense: {
            ...POST_AND_GOS,
            y: [
              [6.2, 5.6],
              [10.9, 8.6],
            ],
          },
        },
        key: { defense: ["w", "cb-right"] },
        ball: [{ to: "y", at: 2.2 }],
      }),
    ],
    spot: "It looks like Cover 2. After the snap, the middle linebacker turns and runs back.",
    why: "It closes the hole in Cover 2 and still rushes four.",
    risk: "The space between an outside linebacker and a cornerback, and runs up the middle.",
    cites: cite("sum", "wiki-tampa-2").concat(cite("Where it is weak", "wiki-tampa-2")),
  },
  {
    id: "cover-3",
    group: COVERAGE,
    name: "Cover 3",
    formation: "cover-3",
    sum: "Both cornerbacks and one safety each take a third of the deep field. Four defenders guard the short area.",
    versions: [
      strong("cover-3", {
        text: "The deep throws outside are covered. The cornerback stays behind Z and breaks up the pass.",
        paths: { defense: { "cb-right": [[16.4, 20]] }, offense: DEEP_SHOTS },
        key: { offense: ["z"], defense: ["cb-left", "fs", "cb-right"] },
        ball: [],
        denied: { to: "z", at: 3.3, result: "broken up" },
      }),
      weak("cover-3", {
        text: "Four receivers run deep against three deep defenders. The safety goes with Y, so H is open.",
        paths: { offense: conceptPaths["four-verticals"], defense: { fs: [[4.4, 19.6]] } },
        key: { defense: ["fs"] },
        ball: [{ to: "h", at: 3.3 }],
      }),
    ],
    spot: "One safety is deep, and the cornerbacks are 7 to 8 yards off. They can also start close and back up at the snap.",
    why: "It protects deep and keeps an extra defender near the run.",
    risk: "The flats, and the seams, which are the lanes between two zones.",
    more: "Teams often start with two deep safeties and move one down at the snap.",
    cites: ["sum", "How to spot it", "Where it is weak", "Good to know"].flatMap((f) =>
      cite(f, "br-cover-3"),
    ),
  },
  {
    id: "cover-4",
    group: COVERAGE,
    name: "Cover 4",
    aka: "Quarters",
    formation: "cover-4",
    sum: "Both cornerbacks and both safeties each take a quarter of the deep field. Three defenders guard the short area.",
    versions: [
      strong("cover-4", {
        text: "Four receivers run deep, and four defenders are there. The quarterback has no deep throw.",
        paths: { defense: { fs: [[-5.6, 19.4]] }, offense: conceptPaths["four-verticals"] },
        key: { offense: ["h"], defense: ["cb-left", "fs", "ss", "cb-right"] },
        ball: [],
        denied: { to: "h", at: 3.3, result: "held" },
      }),
      weak("cover-4", {
        text: "Three short defenders can't reach both sidelines. H is alone in the flat.",
        paths: { offense: conceptPaths["curl-flat"] },
        key: { defense: ["nb"] },
        ball: [{ to: "h", at: 1.9 }],
      }),
    ],
    spot: "The cornerbacks are 7 to 8 yards off, and both safeties are 10 to 12 yards deep.",
    why: "It takes away long throws, and the safeties can come up fast against the run.",
    risk: "The flats, play action, and three short routes on one side.",
    cites: ["sum", "How to spot it", "Where it is weak"].flatMap((f) => cite(f, "br-cover-4")),
  },
  {
    id: "cover-6",
    group: COVERAGE,
    name: "Cover 6",
    aka: "Quarter-quarter-half",
    formation: "cover-6",
    sum: "The field is split. One side plays Cover 4 and the other plays Cover 2. Four plus two is six.",
    versions: [
      strong("cover-6", {
        text: "On the left, it is Cover 2. The cornerback stays short and takes away the throw to H.",
        paths: {
          defense: {
            "cb-left": [
              [-16.2, 6],
              [-17.3, 4],
            ],
          },
          offense: conceptPaths["curl-flat"],
        },
        key: { offense: ["h"], defense: ["cb-left", "fs"] },
        ball: [],
        denied: { to: "h", at: 2, result: "held" },
      }),
      weak("cover-6", {
        text: "On the right, it is Cover 4. The cornerback goes deep, so the flat is open for Y.",
        paths: { offense: conceptPaths["curl-flat"] },
        key: { defense: ["ss", "cb-right"] },
        ball: [{ to: "y", at: 2.4 }],
      }),
    ],
    spot: "One cornerback is close and the other is several yards off.",
    why: "It gives extra deep help on one side, usually the side with more receiving threats.",
    risk: "Short throws outside on the Cover 4 side, and the space between the cornerback and safety on the Cover 2 side.",
    more: "The version with the sides reversed is often called Cover 8.",
    cites: ["sum", "Why it works", "Good to know"].flatMap((f) => cite(f, "mq-cover-6")),
  },
  {
    id: "2-man",
    group: COVERAGE,
    name: "2-man",
    aka: "Two-man under",
    formation: "2-man",
    sum: "Two safeties split the deep field, and five defenders play tight man coverage below them.",
    versions: [
      strong("2-man", {
        text: "H has a defender next to him and a safety over the top. The defender breaks up the pass.",
        paths: {
          defense: {
            nb: [
              [-9.4, 10.6],
              [-15.2, 15.2],
            ],
          },
          offense: conceptPaths.smash,
        },
        key: { offense: ["h"], defense: ["nb", "fs"] },
        ball: [],
        denied: { to: "h", at: 3.3, result: "broken up" },
      }),
      weak("2-man", {
        text: "The defenders run with their receivers and turn their backs. The quarterback runs, and nobody is watching him.",
        paths: {
          offense: {
            ...conceptPaths["four-verticals"],
            rb: [
              [7, -3.4],
              [13, -0.6],
            ],
            c: [[1.2, -3]],
            lg: [[-1.6, -3.4]],
            lt: [[-5.6, -3.6]],
            qb: [
              [0, -6.6],
              [-3.4, -4.4],
              [-3.4, 1],
              [-2.6, 8],
            ],
          },
          defense: { "dt-left": [[-0.6, -1.6]] },
        },
        key: { offense: ["qb"], defense: ["w"] },
        ball: [],
      }),
    ],
    spot: "Two safeties are deep, and the cornerbacks are tight and look at the receivers.",
    why: "Defenders can stay close, because they have help behind them.",
    risk: "A quarterback who runs, and the deep middle.",
    cites: cite("sum", "wiki-cover-3"),
  },
  {
    id: "man-blitz",
    group: BLITZ,
    name: "Man blitz",
    sum: "A blitz is a rush by five or more defenders. In a man blitz, the rest play man coverage, most often with one safety deep.",
    versions: [
      version("cover-1", {
        id: "free",
        name: "Nobody blocks him",
        text: "The line expected four rushers, so two linemen block the same tackle. The weakside linebacker (Will) runs through the open gap. The back has left to catch a pass, so nobody stops him.",
        paths: {
          offense: {
            ...conceptPaths["curl-flat"],
            rb: [
              [7, -3.4],
              [13, -0.6],
            ],
          },
          defense: {
            w: [
              [-3.3, 1.6],
              [-3.4, -2.6],
              [-0.9, -6],
            ],
          },
        },
        key: { defense: ["w"] },
        ball: [],
      }),
      version("cover-1", {
        id: "picked-up",
        name: "The offense answers",
        text: "The back stays and blocks Will. X runs a slant, and the ball is gone in under two seconds.",
        paths: {
          offense: { ...conceptPaths["slant-flat"], rb: [[-1.6, -5]] },
          defense: {
            m: [[1.6, 2.6]],
            "cb-left": [
              [-16.4, 5.4],
              [-14.3, 7.6],
            ],
            w: [
              [-3.3, 1.6],
              [-3.2, -3.4],
            ],
          },
        },
        key: { defense: ["w"] },
        ball: [{ to: "x", at: 1.7 }],
      }),
    ],
    spot: "A linebacker or safety creeps toward a gap, the space between two linemen. It can also be a bluff.",
    why: "The offense has to find and block a rusher it did not expect.",
    risk: "Every extra rusher is one fewer defender in coverage.",
    cites: cite("sum", "wiki-blitz"),
  },
  {
    id: "zone-blitz",
    group: BLITZ,
    name: "Zone blitz",
    aka: "Fire zone",
    sum: "Five or more rush, but a lineman can drop back into coverage. The defenders behind the rush play zone.",
    versions: [
      version("cover-3", {
        id: "strong",
        name: "What it takes away",
        text: "The quarterback sees a blitz and throws short, where a blitz often leaves space. The end is standing there and knocks the ball down.",
        zones: false,
        paths: {
          offense: { ...conceptPaths.stick },
          defense: {
            "de-right": [
              [8.2, 3],
              [8.6, 5.4],
            ],
            nb: [
              [-7.4, -2.4],
              [-4.4, -7],
            ],
            m: [
              [4.8, 1],
              [4.6, -3],
              [2.2, -6.4],
            ],
            w: [[-6, 6.6]],
            "de-left": [
              [-4.4, 0.6],
              [-4.4, -2.4],
            ],
          },
        },
        key: { offense: ["y"], defense: ["de-right", "nb", "m"] },
        ball: [],
        denied: { to: "y", at: 1.9, result: "broken up" },
      }),
      version("cover-3", {
        id: "weak",
        name: "Where it is weak",
        text: "The slot corner (nickel back) rushed, so the flat behind him is empty. Throw it to H.",
        zones: false,
        paths: {
          offense: {
            ...conceptPaths["curl-flat"],
            y: [
              [5.85, 6],
              [7.5, 5],
            ],
          },
          defense: {
            "de-right": [
              [8.2, 3],
              [8.6, 5.4],
            ],
            nb: [
              [-7.4, -2.4],
              [-4.4, -7],
            ],
            m: [
              [4.8, 1],
              [4.6, -3],
              [2.2, -6.4],
            ],
            w: [[-6, 6.6]],
            "de-left": [
              [-4.4, 0.6],
              [-4.4, -2.4],
            ],
          },
        },
        key: { defense: ["nb"] },
        ball: [{ to: "h", at: 1.8 }],
      }),
    ],
    spot: "After the snap, look for a big lineman who runs backward.",
    why: "Blockers get ready for a lineman who never comes, and a different rusher comes free.",
    risk: "A lineman is covering receivers, and there are fewer short defenders than usual.",
    cites: cite("sum", "wiki-zone-blitz"),
  },
  {
    id: "simulated-pressure",
    group: BLITZ,
    name: "Simulated pressure",
    sum: "It looks like a blitz, but only four defenders rush. They are not the four that the offense expects.",
    versions: [
      version("mug", {
        id: "pressure",
        name: "Four rush, but which four?",
        text: "Six defenders stand at the line. The weakside linebacker (Will) rushes, while the middle linebacker (Mike) and the right end drop back. The defense still has seven in coverage.",
        zones: false,
        paths: {
          offense: conceptPaths["curl-flat"],
          defense: {
            w: [
              [-0.9, -1.4],
              [-0.5, -5.8],
            ],
            m: [[-3, 6.6]],
            "de-right": [
              [8.6, 3],
              [9.4, 5.8],
            ],
            nb: [[-13, 6.4]],
            "cb-left": [[-14, 15.4]],
            "cb-right": [[14, 15.4]],
            fs: [[0, 15.4]],
            ss: [[4.4, 7.6]],
          },
        },
        key: { defense: ["w", "m", "de-right"] },
        ball: [],
      }),
      version("mug", {
        id: "weak",
        name: "Where it is weak",
        text: "The right end is a pass rusher, and now he has to cover. Y runs to the flat, and the end can't get there.",
        zones: false,
        paths: {
          offense: conceptPaths["curl-flat"],
          defense: {
            w: [
              [-0.9, -1.4],
              [-0.5, -5.8],
            ],
            m: [[-3, 6.6]],
            "de-right": [
              [8.6, 3],
              [9.4, 5.8],
            ],
            nb: [[-13, 6.4]],
            "cb-left": [[-14, 15.4]],
            "cb-right": [[14, 15.4]],
            fs: [[0, 15.4]],
            ss: [[4.4, 7.6]],
          },
        },
        key: { offense: ["y"], defense: ["de-right"] },
        ball: [{ to: "y", at: 2.1 }],
      }),
    ],
    spot: "Count who comes, not who stands at the line. Four rushers means it was not a blitz.",
    why: "The offense prepares for a blitz, but only four defenders rush, and seven still cover.",
    risk: "A lineman who drops back is covering in place of a better pass defender, and he starts far from his area.",
    cites: [],
  },
];

export const COVERAGE_LESSONS: Lesson[] = LIST.map(({ spot, why, risk, more, ...l }) => ({
  ...l,
  topic: "coverages",
  facts: [
    { title: "How to spot it", text: spot },
    { title: "Why it works", text: why },
    { title: "Where it is weak", text: risk },
    ...(more ? [{ title: "Good to know", text: more }] : []),
  ],
}));
