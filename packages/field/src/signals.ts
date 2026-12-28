import type { Point } from "@football/content";
import type { Box, Shape } from "./shapes";

/* Our own drawings of the referee, made from written descriptions. He faces the reader, so his right arm is on
   the left. Units are arbitrary: he is about 27 tall. */
export const SIGNAL_VIEW: Box = { left: -11.5, top: -6, width: 23, height: 30 };

type Hand = "fist" | "open" | "palm" | "thumb";
interface Arm {
  elbow: Point;
  hand: Point;
  shape?: Hand;
  /** Drawn before the body. */
  behind?: boolean;
}
interface Pose {
  right: Arm;
  left: Arm;
  /** Where a leg ends, when he lifts it. */
  foot?: Point;
  rightFoot?: Point;
  /** Lines that show movement. Each ends in an arrow. */
  moves?: Point[][];
  /** Short lines around a hand that comes toward the reader. */
  push?: Point[];
}

const SHOULDER = { right: [-3.5, 7.2] as Point, left: [3.5, 7.2] as Point };
const DOWN = {
  right: { elbow: [-4.9, 11.6], hand: [-4.8, 15.8] } as Arm,
  left: { elbow: [4.9, 11.6], hand: [4.8, 15.8] } as Arm,
};

/** Points along part of an ellipse. Degrees grow clockwise, and 0 points right. */
function curve(cx: number, cy: number, rx: number, ry: number, from: number, to: number): Point[] {
  return Array.from({ length: 11 }, (_, i): Point => {
    const a = ((from + ((to - from) * i) / 10) * Math.PI) / 180;
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
  });
}

/** The key is the id of a signal in `@football/content`. */
export const POSES: Record<string, Pose> = {
  "rolling-forearms": {
    right: { elbow: [-6, 11], hand: [1.6, 9.6], shape: "fist" },
    left: { elbow: [6, 12], hand: [-1.6, 12.6], shape: "fist" },
    moves: [curve(0, 11, 8.6, 5.6, 215, 325), curve(0, 11, 8.6, 5.6, 35, 145)],
  },
  "hands-on-hips": {
    right: { elbow: [-8, 11.6], hand: [-3.6, 14.8] },
    left: { elbow: [8, 11.6], hand: [3.6, 14.8] },
  },
  "grab-wrist-fist": {
    right: { elbow: [-6, 12.6], hand: [1, 9], shape: "fist" },
    left: { elbow: [6, 13], hand: [-1.4, 10.4], shape: "open" },
  },
  "grab-wrist-open": {
    right: { elbow: [-6, 13], hand: [1, 9.6], shape: "palm" },
    left: { elbow: [6, 13.4], hand: [-1.4, 11], shape: "open" },
  },
  "both-hands-forward": {
    right: { elbow: [-6.2, 11.6], hand: [-4.8, 8], shape: "palm" },
    left: { elbow: [6.2, 11.6], hand: [4.8, 8], shape: "palm" },
    push: [
      [-4.8, 7.4],
      [4.8, 7.4],
    ],
  },
  "one-hand-forward": {
    right: { elbow: [-6.2, 11.6], hand: [-4.8, 8], shape: "palm" },
    left: DOWN.left,
    push: [[-4.8, 7.4]],
  },
  "wrist-strike": {
    right: { elbow: [-6, 2.6], hand: [1, -2.4], shape: "fist" },
    left: { elbow: [6, 1.4], hand: [-0.6, -4], shape: "fist" },
    moves: [
      [
        [4.6, -5],
        [4.6, -1.6],
      ],
    ],
  },
  "throwing-arm": {
    right: { elbow: [-7.4, 6], hand: [-8, 0.6], shape: "fist" },
    left: DOWN.left,
    moves: [curve(-4, 3.4, 6.2, 7, 235, 320)],
  },
  "swinging-leg": {
    right: DOWN.right,
    left: DOWN.left,
    foot: [8, 19.4],
    moves: [curve(1.6, 15, 8.4, 8, 75, 25)],
  },
  "thigh-strike": {
    right: { elbow: [-6.4, 11.4], hand: [-3.9, 17] },
    left: { elbow: [6.4, 11.4], hand: [3.9, 17] },
    moves: [
      [
        [-9.4, 17],
        [-5.8, 17],
      ],
      [
        [9.4, 17],
        [5.8, 17],
      ],
    ],
  },
  "front-thigh-strike": {
    right: { elbow: [-6.4, 11.4], hand: [-2, 17.2] },
    left: { elbow: [6.4, 11.4], hand: [2, 17.2] },
    moves: [
      [
        [-2, 11.6],
        [-2, 15.4],
      ],
      [
        [2, 11.6],
        [2, 15.4],
      ],
    ],
  },
  "calf-strike": {
    right: { elbow: [-6.2, 13], hand: [-3.6, 19.4] },
    left: DOWN.left,
    moves: [
      [
        [-9.4, 19.4],
        [-5.6, 19.4],
      ],
    ],
  },
  "heel-tap": {
    right: DOWN.right,
    left: DOWN.left,
    rightFoot: [0.4, 20.6],
    moves: [
      [
        [-6.4, 21.4],
        [-2.2, 21.4],
      ],
    ],
  },
  "face-grasp": {
    right: { elbow: [-6.2, 10], hand: [-0.8, 4.6], shape: "fist" },
    left: DOWN.left,
    moves: [
      [
        [-4.6, 1.8],
        [-4.6, 5.4],
      ],
    ],
  },
  "folded-arms": {
    right: { elbow: [-5.4, 11.6], hand: [3, 10], shape: "fist" },
    left: { elbow: [5.4, 11.6], hand: [-3, 11.8], shape: "fist" },
  },
  "hands-on-head": {
    right: { elbow: [-7, 2.6], hand: [-1.5, -0.2] },
    left: { elbow: [7, 2.6], hand: [1.5, -0.2] },
  },
  "one-hand-on-head": {
    right: { elbow: [-7, 2.6], hand: [-0.8, -0.2] },
    left: DOWN.left,
  },
  "one-arm-sweep": {
    right: { elbow: [-6, 11], hand: [-9, 11] },
    left: DOWN.left,
    moves: [curve(-4.4, 14.6, 5.6, 2.2, 10, 160)],
  },
  "two-arm-sweep": {
    right: { elbow: [-6, 10.4], hand: [-9, 10.4] },
    left: { elbow: [6, 10.4], hand: [9, 10.4] },
    moves: [curve(-4.8, 13.8, 5.2, 2.2, 10, 160), curve(4.8, 13.8, 5.2, 2.2, 170, 20)],
  },
  "diagonal-wave": {
    right: { elbow: [0, 10.8], hand: [5.4, 14.4] },
    left: { elbow: [6, 10], hand: [9, 13.2] },
    moves: [curve(1.6, 12, 8.4, 7.6, 40, 110)],
  },
  "hands-behind-head": {
    right: { elbow: [-7.4, 3], hand: [-1.4, 2.6], behind: true },
    left: { elbow: [7.4, 3], hand: [1.4, 2.6], behind: true },
  },
  "hand-behind-back": {
    right: { elbow: [-6.8, 11.4], hand: [-1, 14], behind: true },
    left: DOWN.left,
    moves: [curve(-6, 15.4, 3.6, 2.2, 20, 170)],
  },
  "hand-above-head": {
    right: { elbow: [-6, 2.6], hand: [-4.8, -2.8] },
    left: DOWN.left,
    moves: [curve(-4.8, -2.6, 4.6, 2.2, 200, 340)],
  },
  "arms-out": {
    right: { elbow: [-6.8, 7.6], hand: [-10, 7.6] },
    left: { elbow: [6.8, 7.6], hand: [10, 7.6] },
  },
};

const stroke = (
  points: Point[],
  width: number,
  color: "light-ink" | "chalk" | "pick",
  opacity = 1,
): Shape => ({
  type: "line",
  points,
  stroke: color,
  strokeWidth: width,
  opacity,
});

function arm(side: "right" | "left", a: Arm): Shape[] {
  const line = [SHOULDER[side], a.elbow, a.hand];
  const [x, y] = a.hand;
  const hand = (rx: number, ry: number): Shape => ({
    type: "ellipse",
    x,
    y,
    rx,
    ry,
    fill: "ol",
    stroke: "light-ink",
    strokeWidth: 0.35,
  });
  const shapes = [stroke(line, 2.5, "chalk"), stroke(line, 1.9, "light-ink")];
  if (a.shape === "palm") {
    // Four fingers above an open palm.
    for (const dx of [-1.05, -0.35, 0.35, 1.05]) {
      const finger: Point[] = [
        [x + dx, y - 0.6],
        [x + dx * 1.25, y - 2.6],
      ];
      shapes.push(stroke(finger, 0.95, "light-ink"), stroke(finger, 0.5, "chalk"));
    }
    return [...shapes, hand(1.45, 1.3)];
  }
  return [...shapes, a.shape === "fist" ? hand(1.15, 1.15) : hand(1.35, 0.95)];
}

function arrow(points: Point[]): Shape[] {
  const [[x0, y0], [x, y]] = points.slice(-2);
  const angle = Math.atan2(y - y0, x - x0);
  const side = (turn: number): Point => [x - Math.cos(angle + turn) * 1.8, y - Math.sin(angle + turn) * 1.8];
  const wing = [side(0.65), [x, y] as Point, side(-0.65)];
  return [
    stroke(points, 1.1, "light-ink", 0.6),
    stroke(wing, 1.1, "light-ink", 0.6),
    stroke(points, 0.6, "pick"),
    stroke(wing, 0.6, "pick"),
  ];
}

/** The referee making one signal. */
export function drawSignal(id: string): Shape[] {
  const pose = POSES[id];
  const arms = [
    { side: "right" as const, a: pose.right },
    { side: "left" as const, a: pose.left },
  ];
  const drawn = (behind: boolean) =>
    arms.filter(({ a }) => !!a.behind === behind).flatMap(({ side, a }) => arm(side, a));
  const leg = (from: Point, to: Point): Shape[] => [
    stroke([from, to], 3, "light-ink"),
    stroke([from, to], 2.4, "chalk"),
    { type: "ellipse", x: to[0], y: to[1] + 0.4, rx: 1.6, ry: 0.8, fill: "light-ink" },
  ];
  return [
    ...drawn(true),
    ...leg([-1.9, 15.6], pose.rightFoot ?? [-2, 22]),
    ...leg([1.9, 15.6], pose.foot ?? [2, 22]),
    {
      type: "rect",
      x: -3.9,
      y: 5.6,
      width: 7.8,
      height: 10.2,
      radius: 1.4,
      fill: "chalk",
      stroke: "light-ink",
      strokeWidth: 0.35,
    },
    ...[-2.4, -0.8, 0.8, 2.4].map((x) =>
      stroke(
        [
          [x, 6],
          [x, 15.2],
        ],
        0.75,
        "light-ink",
      ),
    ),
    { type: "ellipse", x: 0, y: 2.6, rx: 2.2, ry: 2.6, fill: "ol", stroke: "light-ink", strokeWidth: 0.35 },
    // His white cap, with a brim.
    {
      type: "rect",
      x: -2.3,
      y: -0.4,
      width: 4.6,
      height: 2.1,
      radius: 1,
      fill: "chalk",
      stroke: "light-ink",
      strokeWidth: 0.35,
    },
    { type: "rect", x: -2.7, y: 1.3, width: 5.4, height: 0.7, radius: 0.35, fill: "light-ink" },
    ...drawn(false),
    ...(pose.push ?? []).flatMap(([x, y]) =>
      [200, 235, 305, 340].map((degrees) => {
        const a = (degrees * Math.PI) / 180;
        const at = (r: number): Point => [x + r * Math.cos(a), y - 0.4 + r * Math.sin(a)];
        return stroke([at(3.3), at(4.7)], 0.6, "pick");
      }),
    ),
    ...(pose.moves ?? []).flatMap(arrow),
  ];
}
