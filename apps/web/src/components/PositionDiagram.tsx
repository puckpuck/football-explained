import { useEffect, useRef, useState } from "react";
import { ROLES, splitPath, type Play, type Position, type Teams } from "@football/content";
import { LINE_VIEW, playArrows, type Marker } from "@football/field";
import { isPhone, swipeProps } from "../lib/gestures";
import { sitePath, viewHref } from "../lib/url";
import { usePlayerPopup } from "../lib/usePlayerPopup";
import Field from "./Field";
import Looks from "./Looks";

/** A play and its players. */
interface Picture {
  play: Play;
  teams: Teams;
}
/** The kinds of play on each position page that have an address of their own. */
type OtherLooks = Record<string, string[]>;

/** The same kind of play on another position's page, if it has one that is not already the first. */
const lookFor = (others: OtherLooks, id?: string, look?: string) =>
  id && look && others[id].includes(look) ? look : undefined;

/** The players of a play link to their position pages. */
function linker(teams: Teams, others: OtherLooks, look?: string) {
  return (m: Marker) => {
    const player = teams[m.team ? "defense" : "offense"].players.find((p) => p.id === m.id);
    const id = player && ROLES[player.role].position;
    if (!id) return undefined;
    return viewHref({ kind: "position", id, look: lookFor(others, id, look) });
  };
}

interface PositionProps {
  /** Only what the picture needs, because the page carries it. */
  position: Pick<Position, "id" | "team" | "looks">;
  /** By the id of the play. */
  pictures: Record<string, Picture>;
  otherLooks: OtherLooks;
  previous: string;
  next: string;
}

/** One position on the field, with a switch between the kinds of play. */
export function PositionDiagram({ position, pictures, otherLooks, previous, next }: PositionProps) {
  const { id } = position;
  const [lookId, setLookId] = useState(position.looks[0].id);
  const look = position.looks.find((l) => l.id === lookId)!;
  const { play, teams } = pictures[look.play];
  const other = position.team === "offense" ? "defense" : "offense";
  const touch = useRef(null);

  // The page is static HTML, so a play named in the address applies after it loads.
  useEffect(() => {
    const { query } = splitPath(sitePath(location));
    if (position.looks.some((l) => l.id === query.play)) setLookId(query.play);
  }, [position]);

  const choose = (next: string) => {
    setLookId(next);
    const look = next === position.looks[0].id ? undefined : next;
    history.replaceState(null, "", viewHref({ kind: "position", id, look }));
  };

  return (
    <div
      className="diagram"
      {...swipeProps(touch, (direction, target) => {
        if (isPhone() && direction !== "down" && !target.closest("#pop"))
          location.replace(direction === "left" ? next : previous);
      })}
    >
      <Field
        formation={teams[position.team]}
        opponent={teams[other]}
        highlight={look.players}
        focus
        arrows={playArrows(play, teams, { [position.team]: look.players }, look.also)}
        hideLineRule
        view={look.close ? LINE_VIEW : undefined}
        {...usePlayerPopup(teams, look.id, linker(teams, otherLooks, look.id), (p) =>
          lookFor(otherLooks, ROLES[p.role].position, look.id),
        )}
      />
      <p className="caption">
        One example play. Yellow is this player, and white is someone he works with or against.{" "}
        {teams.offense.drawing ?? "Distances are not exact."}
        <span className="needs-js"> Select any player to see his job.</span>
      </p>
      <Looks label="Kind of play" choices={position.looks} chosen={look.id} onChoose={choose} />
    </div>
  );
}

const STAGES = [
  { id: "start", name: "Before the snap" },
  { id: "run", name: "Run" },
  { id: "pass", name: "Pass" },
];

const NOTES: Record<string, string> = {
  start: "The offense is the circles and the defense is the squares.",
  run: "The left guard leaves his spot and leads the running back through a gap on the right. Everyone else blocks or chases. Yellow is the offense, and white is the defense.",
  pass: "Five linemen form a pocket around the quarterback while the receivers get open. Four defenders rush and seven cover. Yellow is the offense, and white is the defense.",
};

/** All 22 players of a normal play. Each one opens his position page. */
export function PositionMap({
  pictures,
  otherLooks,
}: {
  pictures: { run: Picture; pass: Picture };
  otherLooks: OtherLooks;
}) {
  const [stage, setStage] = useState("start");
  const { play, teams } = pictures[stage === "pass" ? "pass" : "run"];
  return (
    <div className="diagram">
      <div className="stages needs-js" role="group" aria-label="Moment of the play">
        {STAGES.map((s) => (
          <button key={s.id} type="button" aria-pressed={s.id === stage} onClick={() => setStage(s.id)}>
            {s.name}
          </button>
        ))}
      </div>
      <Field
        formation={teams.offense}
        opponent={teams.defense}
        arrows={stage === "start" ? [] : playArrows(play, teams, { offense: "all" }, { defense: "all" })}
        hideLineRule
        {...usePlayerPopup(teams, stage, linker(teams, otherLooks, stage), (p) =>
          lookFor(otherLooks, ROLES[p.role].position, stage),
        )}
      />
      <p className="caption" aria-live="polite">
        {NOTES[stage]}
      </p>
    </div>
  );
}
