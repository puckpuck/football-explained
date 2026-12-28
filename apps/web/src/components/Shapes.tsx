import type { Color, Shape } from "@football/field";

export const color = (c: Color) => (c === "transparent" ? c : `var(--${c})`);

/** Draw shapes from `@football/field` as SVG. An arrow needs `ArrowHead` in the same SVG. */
export function Shapes({ shapes, className }: { shapes: Shape[]; className?: string }) {
  return shapes.map((s, i) => <ShapeView key={i} shape={s} className={className} />);
}

function ShapeView({ shape: s, className }: { shape: Shape; className?: string }) {
  if (s.type === "label")
    return (
      <text className="yard" x={s.x} y={s.y}>
        {s.text}
      </text>
    );
  const paint = {
    className,
    fill: s.fill && color(s.fill),
    stroke: s.stroke && color(s.stroke),
    strokeWidth: s.strokeWidth,
    strokeDasharray: s.dash?.join(" "),
    opacity: s.opacity,
  };
  switch (s.type) {
    case "rect":
      return <rect x={s.x} y={s.y} width={s.width} height={s.height} rx={s.radius} {...paint} />;
    case "ellipse":
      return <ellipse cx={s.x} cy={s.y} rx={s.rx} ry={s.ry} {...paint} />;
    case "line":
      return (
        <line
          x1={s.from[0]}
          y1={s.from[1]}
          x2={s.to[0]}
          y2={s.to[1]}
          markerEnd={s.arrow ? "url(#arrow)" : undefined}
          {...paint}
        />
      );
  }
}

export function ArrowHead() {
  return (
    <defs>
      <marker
        id="arrow"
        viewBox="0 0 6 6"
        refX={5}
        refY={3}
        markerWidth={4.5}
        markerHeight={4.5}
        orient="auto"
      >
        <path d="M0 0L6 3L0 6z" fill="var(--chalk)" />
      </marker>
    </defs>
  );
}
