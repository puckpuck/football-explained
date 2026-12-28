import type { Formation, Play } from "@football/content";
import { boldArrow } from "./scene";
import type { Shape } from "./shapes";

/** Which players' paths to draw. "all" draws the whole team. */
type Who = string[] | "all";

export interface PlayPaths {
  offense?: Who;
  defense?: Who;
}

/** The paths of a play as arrows. `strong` paths are yellow, and `soft` ones are thin and white. */
export function playArrows(
  play: Play,
  teams: { offense: Formation; defense: Formation },
  strong: PlayPaths,
  soft: PlayPaths = {},
): Shape[] {
  const draw = (who: PlayPaths, bold: boolean) =>
    (["offense", "defense"] as const).flatMap((side) =>
      teams[side].players.flatMap((p): Shape[] => {
        const move = play.moves[side][p.id];
        if (!move || !who[side] || (who[side] !== "all" && !who[side].includes(p.id))) return [];
        // Start at the edge of the marker, so that a short block still shows.
        const [x, y] = move[0];
        // A player who holds his ground barely moves. An arrow would only hide his letters.
        if (bold && move.length === 1 && Math.hypot(x - p.x, y - p.y) < 1.1) return [];
        const share = Math.min(0.9 / Math.hypot(x - p.x, y - p.y), 0.8);
        const points = [[p.x + (x - p.x) * share, p.y + (y - p.y) * share] as [number, number], ...move];
        const arrow = boldArrow(points);
        return bold
          ? arrow
          : arrow.map(
              (s, i) =>
                (i ? { ...s, stroke: "chalk", strokeWidth: 0.13 } : { ...s, strokeWidth: 0.26 }) as Shape,
            );
      }),
    );
  return [...draw(soft, false), ...draw(strong, true)];
}
