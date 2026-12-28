import { ROUTES, TREE_FORMATION, TREE_PLAYER, formationById } from "@football/content";
import { PATH_COLOR, PLAY_VIEW, buildScene, pathArrow } from "@football/field";
import { viewHref } from "../lib/url";
import { ArrowHeads, Shapes } from "./Shapes";

/** Where each name goes, so that no name covers a path. */
const LABELS: Record<string, [number, number]> = {
  flat: [-18.2, 2.9],
  slant: [-3.4, 8.2],
  comeback: [-10.7, 7.5],
  curl: [-7.4, 9],
  out: [-18.2, 14.6],
  dig: [-1.5, 14.6],
  corner: [-18.2, 22],
  post: [-3.9, 21.4],
  go: [-9.3, 22.6],
};

/** The nine routes from one receiver. Each one links to its page. */
export default function RouteTree() {
  const scene = buildScene(formationById[TREE_FORMATION], null, null, { zones: false });
  const player = scene.markers.find((m) => m.id === TREE_PLAYER)!;
  const { left, top, width, height } = PLAY_VIEW;
  return (
    <div className="field tree">
      <svg viewBox={`${left} ${top} ${width} ${height}`} role="group" aria-label="The route tree">
        <ArrowHeads />
        <Shapes shapes={scene.ground.filter((s) => s.type !== "text")} />
        {scene.markers.map((m) => (
          <g
            key={m.key}
            className={`p still${m === player ? " lit" : " dim"}`}
            style={{ transform: `translate(${m.at[0]}px, ${m.at[1]}px)` }}
          >
            <Shapes shapes={m.shapes} className="mark" />
          </g>
        ))}
        {ROUTES.map((r) => {
          const [x, y] = r.path[r.path.length - 1];
          const start: [number, number] = [player.at[0], -player.at[1]];
          const points = [start, ...r.path];
          return (
            <a key={r.id} href={viewHref({ kind: "lesson", topic: "routes", id: r.id })} className="route">
              <title>{r.name}</title>
              <polyline
                points={
                  r.path.length > 1
                    ? r.path.map(([a, b]) => `${a},${-b}`).join(" ")
                    : `${x},${-y} ${x},${-y + 6}`
                }
                fill="none"
                stroke="transparent"
                strokeWidth={2.2}
              />
              <Shapes shapes={pathArrow(points, PATH_COLOR.offense, true)} />
              <text
                x={LABELS[r.id][0]}
                y={-LABELS[r.id][1]}
                fontSize={0.95}
                textAnchor={r.id === "comeback" ? "end" : "start"}
                fill="var(--dark-ink)"
              >
                {`${r.number} ${r.name}`}
              </text>
            </a>
          );
        })}
      </svg>
    </div>
  );
}
