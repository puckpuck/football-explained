import { useEffect, useRef, useState } from "react";
import { PLAYS, ROLES, against, formationById, pathToView, positionById, type Play } from "@football/content";
import { LINE_VIEW, playArrows, type Marker } from "@football/field";
import { isPhone, swipeProps } from "../lib/gestures";
import { sitePath, viewHref } from "../lib/url";
import { usePlayerPopup } from "../lib/usePlayerPopup";
import Field from "./Field";
import Looks from "./Looks";

const teamsOf = (play: Play) => ({
  offense: against(formationById[play.offense], play.defense),
  defense: against(formationById[play.defense], play.offense),
});

/** The same kind of play on another position's page, if it has one that is not already the first. */
const lookFor = (id?: string, look?: string) =>
  id && positionById[id].looks.slice(1).some((l) => l.id === look) ? look : undefined;

/** The players of a play link to their position pages. */
function linker(play: Play, look?: string) {
  const teams = teamsOf(play);
  return (m: Marker) => {
    const player = teams[m.team ? "defense" : "offense"].players.find((p) => p.id === m.id);
    const id = player && ROLES[player.role].position;
    if (!id) return undefined;
    return viewHref({ kind: "position", id, look: lookFor(id, look) });
  };
}

/** One position on the field, with a switch between the kinds of play. */
export function PositionDiagram({ id, previous, next }: { id: string; previous: string; next: string }) {
  const position = positionById[id];
  const [lookId, setLookId] = useState(position.looks[0].id);
  const look = position.looks.find((l) => l.id === lookId)!;
  const play = PLAYS[look.play];
  const teams = teamsOf(play);
  const other = position.team === "offense" ? "defense" : "offense";
  const touch = useRef(null);

  // The page is static HTML, so a play named in the address applies after it loads.
  useEffect(() => {
    const view = pathToView(sitePath(location));
    if (view?.kind === "position" && view.look) setLookId(view.look);
  }, []);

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
        {...usePlayerPopup(teams, look.id, linker(play, look.id), (p) =>
          lookFor(ROLES[p.role].position, look.id),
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
export function PositionMap() {
  const [stage, setStage] = useState("start");
  const play = PLAYS[stage === "pass" ? "pass" : "run"];
  const teams = teamsOf(play);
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
        {...usePlayerPopup(teams, stage, linker(play, stage), (p) => lookFor(ROLES[p.role].position, stage))}
      />
      <p className="caption" aria-live="polite">
        {NOTES[stage]}
      </p>
    </div>
  );
}
