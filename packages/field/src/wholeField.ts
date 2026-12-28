import type { FieldFigure, FieldMark, Point, Yard } from "@football/content";
import type { Box, Shape } from "./shapes";

/* The field from above, 120 by 53 1/3 yards. x is yards from Blue's goal line, and y grows down from the top
   sideline. Blue attacks to the right. */
const WIDTH = 160 / 3;
const MIDDLE = WIDTH / 2;
/** The hash marks are 70 feet 9 inches from each sideline. */
const HASH = 70.75 / 3;
/** The goal posts are 18 feet 6 inches apart. */
const POST = 18.5 / 6;
/** The grass runs this far past the lines, so that wide and tall windows stay filled. */
const EDGE = 150;

export const WHOLE_VIEW: Box = { left: -12, top: -2, width: 124, height: WIDTH + 4 };

export interface WholeScene {
  view: Box;
  ground: Shape[];
  marks: Shape[];
  /** The ball that moves. Its shapes are drawn around this point. */
  ball: { at: Point; shapes: Shape[] } | null;
}

/** Text and lines keep the same size on the screen when the view is a small part of the field. */
const unitOf = (view: Box) => view.width / WHOLE_VIEW.width;

function viewOf(crop: FieldFigure["crop"]): Box {
  if (!crop) return WHOLE_VIEW;
  const left = crop[0] - 1;
  const width = crop[1] + 1 - left;
  const height = width * 0.52;
  return { left, top: MIDDLE - height / 2, width, height };
}

const line = (points: Point[], stroke: "chalk" | "pick" | "wr", strokeWidth: number, opacity = 1): Shape => ({
  type: "line",
  points,
  stroke,
  strokeWidth,
  opacity,
});

const text = (
  x: Yard,
  y: number,
  value: string,
  size: number,
  fill: "chalk" | "light-ink" = "chalk",
): Shape => ({
  type: "text",
  x,
  y: y + size * 0.36,
  text: value,
  size,
  anchor: "middle",
  fill,
});

function ground(): Shape[] {
  const across = (x: Yard, width: number, opacity = 1) =>
    line(
      [
        [x, 0],
        [x, WIDTH],
      ],
      "chalk",
      width,
      opacity,
    );
  const shapes: Shape[] = [
    { type: "rect", x: -EDGE, y: -EDGE, width: EDGE * 2.7, height: EDGE * 2.4, fill: "turf" },
  ];
  for (let x = 0; x < 100; x += 20)
    shapes.push({ type: "rect", x, y: 0, width: 10, height: WIDTH, fill: "turf-2" });
  shapes.push(
    { type: "rect", x: -10, y: 0, width: 10, height: WIDTH, fill: "db" },
    { type: "rect", x: 100, y: 0, width: 10, height: WIDTH, fill: "rb" },
  );
  for (let x = 5; x < 100; x += 5) shapes.push(across(x, 0.22, 0.6));
  for (const y of [HASH, WIDTH - HASH])
    shapes.push({
      ...line(
        [
          [0.9, y],
          [99.5, y],
        ],
        "chalk",
        0.7,
        0.6,
      ),
      dash: [0.2, 0.8],
    } as Shape);
  shapes.push(across(0, 0.5), across(100, 0.5), {
    type: "rect",
    x: -10,
    y: 0,
    width: 120,
    height: WIDTH,
    fill: "transparent",
    stroke: "chalk",
    strokeWidth: 0.5,
  });
  for (const x of [-10, 110])
    shapes.push(
      line(
        [
          [x, MIDDLE - POST],
          [x, MIDDLE + POST],
        ],
        "pick",
        0.9,
      ),
    );
  return shapes;
}

/** The yard numbers and team names. They go over shading and lines, so that the reader can always read them. */
function numbers(view: Box): Shape[] {
  const u = unitOf(view);
  const at = (row: number) => view.top + row * view.height;
  const inView = (x: number, room: number) => x - room >= view.left && x + room <= view.left + view.width;
  const shapes: Shape[] = [];
  for (let x = 10; x < 100; x += 10)
    for (const row of [0.13, 0.9])
      if (inView(x, 2 * u)) shapes.push(text(x, at(row), `${Math.min(x, 100 - x)}`, 3.8 * u));
  if (inView(-5, 4)) shapes.push(text(-5, at(0.13), "BLUE", 3 * Math.min(1, u * 1.6)));
  if (inView(105, 4)) shapes.push(text(105, at(0.13), "GOLD", 3 * Math.min(1, u * 1.6), "light-ink"));
  return shapes;
}

const ballShapes = (x: number, y: number, u: number): Shape[] => [
  {
    type: "ellipse",
    x,
    y,
    rx: 2 * u,
    ry: 1.3 * u,
    fill: "dl",
    stroke: "chalk",
    strokeWidth: 0.45 * u,
  },
];

/** The line of a ball in the air. It bends up the screen, and it ends just above the spot. */
function arc(from: Yard, to: Yard, u: number): Point[] {
  const end = MIDDLE - 2 * u;
  const rise = Math.min(Math.abs(to - from) * 0.45, 26 * u);
  const steps = 16;
  return Array.from({ length: steps + 1 }, (_, i): Point => {
    const t = i / steps;
    return [from + (to - from) * t, MIDDLE + (end - MIDDLE) * t - rise * 2 * t * (1 - t)];
  });
}

/** The arrow head is a plain line, so that it needs no shared definition in the page. */
function head(points: Point[], u: number): Shape[] {
  const [[x0, y0], [x, y]] = points.slice(-2);
  const angle = Math.atan2(y - y0, x - x0);
  const side = (turn: number): Point => [
    x - Math.cos(angle + turn) * 3 * u,
    y - Math.sin(angle + turn) * 3 * u,
  ];
  const wing: Point[] = [side(0.6), [x, y], side(-0.6)];
  return [
    { type: "line", points: wing, stroke: "light-ink", strokeWidth: 1.6 * u, opacity: 0.55 },
    { type: "line", points: wing, stroke: "chalk", strokeWidth: 0.9 * u },
  ];
}

function path(mark: Extract<FieldMark, { type: "path" }>, u: number): Shape[] {
  const { from, to, how, past } = mark;
  if (past)
    return [
      line(
        [
          [from + 0.4, MIDDLE],
          [to - 0.4, MIDDLE],
        ],
        "chalk",
        1 * u,
        0.55,
      ),
    ];
  const forward = Math.sign(to - from);
  const points: Point[] =
    how === "run"
      ? [
          [from, MIDDLE],
          [to - forward * 2.2 * u, MIDDLE],
        ]
      : arc(from, to, u);
  const dash: [number, number] | undefined = how === "run" ? undefined : [2 * u, 1.1 * u];
  const missed = how === "incomplete";
  const shapes: Shape[] = [
    { type: "line", points, stroke: "light-ink", strokeWidth: 1.5 * u, opacity: 0.55 },
    { type: "line", points, stroke: "chalk", strokeWidth: 0.8 * u, dash },
  ];
  if (!missed) shapes.push(...head(points, u));
  if (missed) {
    const [x, y] = points[points.length - 1];
    const r = 1.6 * u;
    for (const slope of [1, -1])
      shapes.push(
        line(
          [
            [x - r, y - r * slope],
            [x + r, y + r * slope],
          ],
          "pick",
          0.8 * u,
        ),
      );
  }
  return shapes;
}

function draw(mark: FieldMark, view: Box): Shape[] {
  const u = unitOf(view);
  const at = (row: number) => view.top + row * view.height;
  switch (mark.type) {
    case "line":
      return [
        line(
          [
            [mark.yard, 0],
            [mark.yard, WIDTH],
          ],
          mark.as === "scrimmage" ? "wr" : mark.as === "gain" ? "pick" : "chalk",
          0.8 * u,
        ),
      ];
    case "band": {
      const [left, right] = [Math.min(mark.from, mark.to), Math.max(mark.from, mark.to)];
      return [
        {
          type: "rect",
          x: left,
          y: 0,
          width: right - left,
          height: WIDTH,
          fill: mark.as === "gain" ? "wr" : "zone",
          opacity: mark.as === "gain" ? 0.4 : 1,
        },
      ];
    }
    case "path":
      return path(mark, u);
    case "spot":
      return [
        ...ballShapes(mark.yard, MIDDLE, u),
        ...(mark.label ? [text(mark.yard, MIDDLE + 5 * u, mark.label, 3.6 * u)] : []),
      ];
    case "label":
      return [text(mark.yard, at(mark.row), mark.text, 3.8 * u)];
  }
}

/** Shading and lines lie on the grass, under the numbers. Their captions go on top of everything. */
const isGround = (m: FieldMark) => m.type === "band" || m.type === "line";

/** A caption can cross a line, so it gets its own dark background. */
function chip(x: Yard, y: number, value: string, size: number): Shape[] {
  const width = (value.length * 0.6 + 0.7) * size;
  const height = size * 1.4;
  return [
    {
      type: "rect",
      x: x - width / 2,
      y: y - height / 2,
      width,
      height,
      radius: size * 0.3,
      fill: "light-ink",
      opacity: 0.8,
    },
    text(x, y, value, size),
  ];
}

function caption(mark: FieldMark, view: Box): Shape[] {
  const u = unitOf(view);
  if (mark.type === "line" && mark.label)
    return chip(mark.yard, view.top + 0.25 * view.height, mark.label, 3.6 * u);
  if (mark.type === "band" && mark.label)
    return chip((mark.from + mark.to) / 2, view.top + 0.72 * view.height, mark.label, 3.6 * u);
  return [];
}

/** Everything to draw for one picture of the whole field, or a part of it. */
export function buildWholeField(figure: FieldFigure): WholeScene {
  const view = viewOf(figure.crop);
  return {
    view,
    ground: ground(),
    marks: [
      ...figure.marks.filter(isGround).flatMap((m) => draw(m, view)),
      ...numbers(view),
      ...figure.marks.filter((m) => !isGround(m)).flatMap((m) => draw(m, view)),
      ...figure.marks.filter(isGround).flatMap((m) => caption(m, view)),
    ],
    ball:
      figure.ball === undefined
        ? null
        : { at: [figure.ball, MIDDLE], shapes: ballShapes(0, 0, unitOf(view)) },
  };
}
