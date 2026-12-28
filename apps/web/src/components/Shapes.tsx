import type { Color, Shape } from "@football/field";

export const color = (c: Color) => (c === "transparent" ? c : `var(--${c})`);

/** Draw shapes from `@football/field` as SVG. An arrow needs `ArrowHeads` in the same SVG. */
export function Shapes({ shapes, className }: { shapes: Shape[]; className?: string }) {
  return shapes.map((s, i) => <ShapeView key={i} shape={s} className={className} />);
}

function ShapeView({ shape: s, className }: { shape: Shape; className?: string }) {
  if (s.type === "text")
    return (
      <text x={s.x} y={s.y} fontSize={s.size} textAnchor={s.anchor} fill={color(s.fill)}>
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
        <polyline
          points={s.points.map((p) => p.join()).join(" ")}
          markerEnd={s.arrow ? `url(#arrow-${s.stroke})` : undefined}
          strokeLinejoin="round"
          {...paint}
          fill="none"
        />
      );
  }
}

const ARROW_COLORS: Color[] = ["chalk", "pick", "rush"];

/** The heads for arrows in the same SVG. Older browsers can't copy the color of the line, so each has its own. */
export function ArrowHeads() {
  return (
    <defs>
      {ARROW_COLORS.map((c) => (
        <marker
          key={c}
          id={`arrow-${c}`}
          viewBox="0 0 6 6"
          refX={5}
          refY={3}
          markerWidth={4.5}
          markerHeight={4.5}
          orient="auto"
        >
          <path d="M0 0L6 3L0 6z" fill={color(c)} />
        </marker>
      ))}
    </defs>
  );
}
