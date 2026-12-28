import { useEffect, useRef, useState } from "react";
import { PLAYS, ROLES, against, formationById, pathToView, positionById, type Play } from "@football/content";
import { playArrows, type Marker } from "@football/field";
import { isPhone, swipeProps } from "../lib/gestures";
import { sitePath, viewHref } from "../lib/url";
import Field from "./Field";

const teamsOf = (play: Play) => ({
  offense: against(formationById[play.offense], play.defense),
  defense: against(formationById[play.defense], play.offense),
});

/** The players of a play link to their position pages. */
function linker(play: Play, look?: string) {
  const teams = teamsOf(play);
  return (m: Marker) => {
    const player = teams[m.team ? "defense" : "offense"].players.find((p) => p.id === m.id);
    const id = player && ROLES[player.role].position;
    if (!id) return undefined;
    const known = positionById[id].looks.some((l) => l.id === look);
    return viewHref({
      kind: "position",
      id,
      look: known && look !== positionById[id].looks[0].id ? look : undefined,
    });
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
      {...swipeProps(touch, (direction) => {
        if (isPhone() && direction !== "down") location.assign(direction === "left" ? next : previous);
      })}
    >
      <Field
        formation={teams[position.team]}
        opponent={teams[other]}
        highlight={look.players}
        focus
        arrows={playArrows(play, teams, { [position.team]: look.players }, look.also)}
        linkFor={linker(play, lookId)}
      />
      <div className="looks" role="group" aria-label="Kind of play">
        {position.looks.map((l) =>
          position.looks.length > 1 ? (
            <button key={l.id} type="button" aria-pressed={l.id === lookId} onClick={() => choose(l.id)}>
              <b>{l.name}</b>
              <span>{l.text}</span>
            </button>
          ) : (
            <p key={l.id}>
              <b>{l.name}</b>
              <span>{l.text}</span>
            </p>
          ),
        )}
      </div>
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
        linkFor={linker(play, stage)}
      />
      <p className="caption" aria-live="polite">
        {NOTES[stage]} <b>Select a player to learn his position.</b>
      </p>
    </div>
  );
}
