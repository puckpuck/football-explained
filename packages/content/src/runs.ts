import { pathsFrom, type Lesson, type Paths, type Version } from "./lessons";
import { RUN_STEPS } from "./runPaths";
import type { Citation, Point } from "./types";

const cite = (field: string, ...sources: string[]): Citation[] =>
  sources.map((source) => ({ field, source }));
const DEFENSE = "4-3-over";
const I = "i-formation",
  GUN = "11-personnel";

/** The defense wins. The runner's path ends early, and these defenders get there. */
interface Stop {
  text: string;
  runner: Point[];
  defense: Paths;
}
interface Run {
  id: string;
  name: string;
  aka?: string;
  group: string;
  offense: string;
  sum: string;
  how: string;
  /** Seconds after the snap when the runner gets the ball. */
  handoff: number;
  /** Changes to the paths from the research file. */
  paths?: Paths;
  /** Where defenders go in both versions, when they do not chase the ball. */
  defense?: Paths;
  /** Seconds that a player waits before he moves. */
  wait?: Record<string, number>;
  /** The blockers who make the play. */
  key: string[];
  stop: Stop;
  why: string;
  watch: string;
  cites: Citation[];
}

const ZONE = "Zone runs",
  GAP = "Gap runs",
  SURPRISE = "Outside, late, and short",
  READ = "The quarterback decides";

const LIST: Run[] = [
  {
    id: "inside-zone",
    name: "Inside zone",
    group: ZONE,
    offense: I,
    sum: "The linemen all step the same way and block whoever is in their area. The runner starts inside and picks the opening.",
    how: "Two blockers start on one defender, then one of them moves up to a linebacker. The runner takes the space that opens.",
    handoff: 0.45,
    key: ["lg", "rt"],
    stop: {
      text: "The linemen hold their gaps, and Mike runs into the hole before a blocker reaches him.",
      runner: [
        [1.2, -5],
        [1.6, -1.6],
        [1.6, -0.2],
      ],
      defense: { m: [[1.6, 1.8]], "dt-right": [[2.9, 0.9]] },
    },
    why: "It works against many fronts, because the blockers have areas and not fixed men.",
    watch: "Watch the runner's feet. He takes a few patient steps, then makes one cut.",
    cites: cite("sum", "wiki-zone-blocking").concat(cite("versions", "wiki-zone-blocking")),
  },
  {
    id: "outside-zone",
    name: "Outside zone",
    aka: "Wide zone or stretch",
    group: ZONE,
    offense: I,
    sum: "Every blocker steps wide to get outside his man. The runner heads for the edge, then cuts up where a space opens.",
    how: "The defense has to run sideways. The runner turns up the field when a gap opens.",
    handoff: 0.4,
    // Wide enough to miss the tight end's block.
    paths: {
      rb: [
        [3, -6],
        [8.6, -2.6],
        [9, 1.4],
        [8.6, 8],
      ],
      fb: [
        [4, -3],
        [10.6, 0],
        [10.8, 5],
      ],
    },
    key: ["rg", "rt", "y"],
    stop: {
      text: "The end stays wide, so the runner can't get outside. The others run him down from behind.",
      runner: [
        [3, -6],
        [6.4, -3.2],
        [7.2, -1.8],
      ],
      defense: { "de-right": [[8.4, 0.2]], s: [[7.6, 1.2]], m: [[5.2, 1.6]] },
    },
    why: "It stretches the defense from side to side until someone is out of place.",
    watch: "All five linemen run the same way at the snap, like dancers in a line.",
    cites: cite("sum", "wiki-zone-blocking").concat(cite("versions", "wiki-zone-blocking")),
  },
  {
    id: "power",
    name: "Power",
    group: GAP,
    offense: I,
    sum: "Blockers on the right push inward. The left guard leaves his spot and leads the runner through the hole. That move is called a pull.",
    how: "The fullback blocks the end toward the sideline. The guard goes inside that block and up to Mike.",
    handoff: 0.36,
    key: ["lg", "fb"],
    stop: {
      text: "The end squeezes in and makes the hole small. Sam fills what is left.",
      runner: [
        [1, -5.5],
        [4.2, -2.6],
        [4.7, -1.2],
      ],
      defense: { "de-right": [[6, -0.4]], s: [[4.9, 1]], m: [[3.4, 1.6]] },
    },
    why: "It brings an extra blocker to one place, so the offense has more players there.",
    watch: "Look for a guard who runs behind the line. The runner follows him.",
    cites: cite("sum", "wiki-power-run").concat(cite("versions", "wiki-power-run")),
  },
  {
    id: "counter",
    name: "Counter",
    aka: "GT counter, for guard and tackle",
    group: GAP,
    offense: I,
    sum: "The runner steps left, then goes right. The left guard and left tackle both pull to lead him.",
    how: "The first step fools the linebackers. The guard blocks the end, and the tackle leads up the field.",
    handoff: 0.6,
    key: ["lg", "lt"],
    stop: {
      text: "The linebackers wait and watch the two linemen who pull, not the runner's first step.",
      runner: [
        [-1.5, -7],
        [1, -5],
        [4, -2.4],
        [4.4, -1],
      ],
      defense: {
        m: [[4.4, 1.4]],
        s: [[6, 1.6]],
        "de-left": [
          [-3.4, -2.6],
          [1.4, -3.4],
        ],
      },
    },
    why: "Linebackers who follow the first step are going the wrong way when the run comes back.",
    watch: "Two big linemen run across together. It is the easiest pull to see.",
    cites: cite("sum", "wiki-counter").concat(cite("versions", "wiki-counter")),
  },
  {
    id: "trap",
    name: "Trap",
    group: GAP,
    offense: I,
    sum: "The offense lets a defensive tackle come through. Then a guard from the other side blocks him from the side.",
    how: "Nobody blocks the right tackle at first. The left guard arrives and pushes him out of the way.",
    handoff: 0.4,
    key: ["lg"],
    stop: {
      text: "The tackle notices that nobody blocks him, so he stops and closes the hole.",
      runner: [
        [0.4, -5],
        [1.2, -2.6],
      ],
      defense: { "dt-right": [[1.7, -0.6]], m: [[0.9, 1.4]] },
    },
    why: "It uses a defender's own speed against him. The harder he charges, the better it works.",
    watch: "A defensive tackle comes free, then disappears from the side of the picture.",
    cites: cite("sum", "wiki-trap").concat(cite("versions", "wiki-trap")),
  },
  {
    id: "toss-sweep",
    name: "Toss sweep",
    group: SURPRISE,
    offense: I,
    sum: "The quarterback tosses the ball to a runner who is already heading wide. Both guards pull to lead him around the edge.",
    how: "The tight end holds the end inside. The guards run in front of the runner and block the first defenders they meet.",
    handoff: 0.6,
    key: ["lg", "rg", "y"],
    stop: {
      text: "The strong safety comes up outside and turns the runner back in. The linebackers are waiting.",
      runner: [
        [4, -6.5],
        [9, -4],
        [10.2, -2.2],
      ],
      defense: {
        ss: [
          [11.8, 1],
          [11.6, -0.6],
        ],
        s: [[9.6, 0.2]],
        m: [[7.4, 1.4]],
      },
    },
    why: "It gets a fast runner to the outside with blockers in front of him.",
    watch: "The ball flies through the air behind the line, and the whole play moves toward one sideline.",
    cites: cite("sum", "wiki-sweep").concat(cite("versions", "wiki-sweep")),
  },
  {
    id: "draw",
    name: "Draw",
    group: SURPRISE,
    offense: GUN,
    sum: "It looks like a pass. The linemen step back and push the rushers wide, then the runner goes up the middle.",
    how: "The receivers run deep and take defenders with them. The quarterback waits, then hands the ball off.",
    handoff: 1.1,
    wait: { rb: 0.85 },
    // They expect a pass: the ends rush wide, and the others go back with the receivers.
    defense: {
      "de-left": [
        [-6.8, -1.6],
        [-5.4, -5],
      ],
      "de-right": [
        [8.4, -1.6],
        [6, -5],
      ],
      w: [[-7.4, 10.4]],
      s: [[8, 11]],
      "cb-left": [[-16.3, 17.6]],
      "cb-right": [[16.3, 17.6]],
      fs: [[-5, 16]],
      ss: [[6, 15.4]],
    },
    key: ["lt", "rt", "c"],
    stop: {
      text: "The rushers stay in their lanes, and Mike waits instead of running back to cover a pass.",
      runner: [
        [1.2, -6],
        [0.8, -3],
        [0.7, -1.4],
      ],
      defense: { m: [[0.7, 1.2]], "dt-right": [[1.9, 0]] },
    },
    why: "Rushers who run hard at the quarterback run past the ball.",
    watch: "It is common on third down with a long way to go, when everyone expects a pass.",
    cites: cite("sum", "wiki-draw").concat(cite("versions", "wiki-draw")),
  },
  {
    id: "qb-sneak",
    name: "Quarterback sneak",
    group: SURPRISE,
    offense: I,
    sum: "The quarterback takes the snap and pushes straight ahead. Teams use it when they need about a yard.",
    how: "The center and guards drive forward together, and the quarterback stays right behind them.",
    handoff: 0,
    key: ["c", "lg", "rg"],
    stop: {
      text: "The big linemen get low and stop the push where it starts.",
      runner: [[0.3, -1.9]],
      defense: { "dt-left": [[-0.4, 0.4]], "dt-right": [[1.5, 0.4]], m: [[0.5, 1.6]] },
    },
    why: "It is over before the defense can react, and nobody has to hand the ball to anyone.",
    watch:
      "Everyone is packed tightly around the ball. Look for where the ball stops, not where the pile stops.",
    cites: cite("sum", "wiki-sneak").concat(cite("versions", "wiki-sneak")),
  },
];

const RIGHT = "Every example goes to the right. Teams run the same play to both sides.";

const paths = (offense: string, id: string) => pathsFrom(offense, RUN_STEPS[id]);

const simple: Lesson[] = LIST.map((r) => {
  const runner = r.id === "qb-sneak" ? "qb" : "rb";
  const base = { offense: r.offense, defense: DEFENSE, type: "run" as const, wait: r.wait };
  const ball = runner === "qb" ? [] : [{ to: runner, at: r.handoff }];
  const moves = { ...paths(r.offense, r.id), ...r.paths };
  return {
    id: r.id,
    topic: "run-game",
    group: r.group,
    name: r.name,
    aka: r.aka,
    sum: r.sum,
    versions: [
      {
        ...base,
        id: "works",
        name: "How it works",
        text: r.how,
        paths: { offense: moves, defense: r.defense },
        key: { offense: [runner, ...r.key] },
        ball,
      },
      {
        ...base,
        id: "stopped",
        name: "How the defense stops it",
        text: r.stop.text,
        focus: "defense",
        paths: {
          offense: { ...moves, [runner]: r.stop.runner },
          defense: { ...r.defense, ...r.stop.defense },
        },
        key: { offense: [runner], defense: Object.keys(r.stop.defense) },
        ball,
      },
    ],
    facts: [
      { title: "Why teams run it", text: r.why },
      { title: "What to watch for on TV", text: r.watch },
      { title: "About the direction", text: RIGHT },
    ],
    cites: r.cites,
  };
});

const option = (v: Pick<Version, "id" | "name" | "text" | "paths" | "key" | "ball">): Version => ({
  offense: GUN,
  defense: DEFENSE,
  type: "run",
  ...v,
});

const READ_OPTION = paths(GUN, "read-option");
const RPO = paths(GUN, "rpo");

const reads: Lesson[] = [
  {
    id: "read-option",
    topic: "run-game",
    group: READ,
    name: "Read option",
    aka: "Zone read",
    sum: "The offense leaves one defender alone, and the quarterback watches him. That defender's choice decides who runs.",
    versions: [
      option({
        id: "keep",
        name: "The left end chases the runner",
        text: "He has left his side open. The quarterback keeps the ball and runs there.",
        paths: {
          offense: READ_OPTION,
          defense: {
            "de-left": [
              [-3.6, -1.2],
              [-0.4, -2.4],
            ],
          },
        },
        key: { offense: ["qb"], defense: ["de-left"] },
        ball: [],
      }),
      option({
        id: "give",
        name: "The left end stays home",
        text: "He is waiting for the quarterback. The quarterback hands the ball to the back.",
        paths: {
          offense: {
            ...READ_OPTION,
            qb: [
              [0.3, -5],
              [-3.4, -4.4],
            ],
          },
          defense: { "de-left": [[-5.6, -1.4]] },
        },
        key: { offense: ["rb"], defense: ["de-left"] },
        ball: [{ to: "rb", at: 0.42 }],
      }),
    ],
    facts: [
      {
        title: "Why teams run it",
        text: "The offense doesn't have to block the end, so it has one more blocker for everyone else.",
      },
      {
        title: "What to watch for on TV",
        text: "The quarterback holds the ball in the runner's stomach for a moment. He is looking at the end.",
      },
      {
        title: "How the defense stops it",
        text: "The end waits and makes the quarterback choose early, or a linebacker or safety takes the quarterback.",
      },
    ],
    cites: cite("sum", "wiki-read-option").concat(cite("versions", "wiki-read-option")),
  },
  {
    id: "rpo",
    topic: "run-game",
    group: READ,
    name: "Run-pass option",
    aka: "RPO",
    sum: "The offense calls a run and a quick pass together. The quarterback watches one defender and picks after the snap.",
    versions: [
      option({
        id: "throw",
        name: "Will steps up to stop the run",
        text: "The space behind him is empty. The quarterback throws the slant to H.",
        paths: {
          offense: RPO,
          defense: {
            w: [
              [-3.4, 2],
              [-1.6, 0.9],
            ],
          },
        },
        key: { offense: ["h"], defense: ["w"] },
        ball: [{ to: "h", at: 1.45 }],
      }),
      option({
        id: "give",
        name: "Will stays back",
        text: "He is in the way of the pass, and he is not stopping the run. The quarterback hands the ball off.",
        paths: { offense: RPO, defense: { w: [[-6, 5.4]] } },
        key: { offense: ["rb"], defense: ["w"] },
        ball: [{ to: "rb", at: 0.42 }],
      }),
    ],
    facts: [
      { title: "Why teams run it", text: "One defender has two jobs, and he can't do both." },
      {
        title: "What to watch for on TV",
        text: "The linemen block for a run while the quarterback throws. That mix is the sign of an RPO.",
      },
      {
        title: "How the defense stops it",
        text: "The defender fakes a step forward and drops back, or a safety takes the slant.",
      },
      {
        title: "The rule behind it",
        text: "On a pass beyond the line, a lineman can't be more than one yard downfield when the ball is thrown. The penalty is 5 yards. That is why the linemen stay close to the line here.",
      },
    ],
    cites: [
      ...cite("sum", "wiki-read-option"),
      ...cite("versions", "wiki-read-option"),
      { field: "The rule behind it", source: "rulebook", season: 2026, rule: "8-3-1" },
    ],
  },
];

export const RUN_LESSONS: Lesson[] = [...simple, ...reads];
