import { useEffect, useMemo, useRef, useState } from "react";
import { splitPath, type Lesson, type Teams } from "@football/content";
import { buildMotion } from "@football/field";
import { isPhone, swipeProps } from "../lib/gestures";
import { sitePath, viewHref } from "../lib/url";
import { usePlayerPopup } from "../lib/usePlayerPopup";
import Field from "./Field";
import Looks from "./Looks";

interface Props {
  /** True on a start screen, where the address stays the same. */
  start?: boolean;
  /** Only what the picture needs, because the page carries it. */
  lesson: Pick<Lesson, "topic" | "id" | "versions">;
  /** The players of each version, by its id. */
  teams: Record<string, Teams>;
  previous?: string;
  next?: string;
}

/** An animated play, with a switch between the things that can happen. */
export default function PlayDiagram({ lesson, teams, previous, next, start }: Props) {
  const { topic, id, versions } = lesson;
  const [versionId, setVersionId] = useState(versions[0].id);
  const version = versions.find((v) => v.id === versionId)!;
  const motion = useMemo(() => buildMotion(version, teams[versionId]), [version, teams, versionId]);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const touch = useRef(null);
  const players = usePlayerPopup(motion.teams, versionId);
  const done = time >= motion.duration;

  // The page is static HTML, so a version named in the address applies after it loads.
  useEffect(() => {
    const { query } = splitPath(sitePath(location));
    if (versions.some((v) => v.id === query.if)) setVersionId(query.if);
  }, [versions]);

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    let last = performance.now();
    const step = (now: number) => {
      const passed = Math.min(now - last, 100) / 1000;
      last = now;
      setTime((t) => Math.min(t + passed, motion.duration));
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [playing, motion]);
  useEffect(() => {
    if (done) setPlaying(false);
  }, [done]);

  // The popup points at a player, so he has to stand still.
  useEffect(() => {
    if (players.selection) setPlaying(false);
  }, [players.selection]);

  const play = () => {
    if (playing) return setPlaying(false);
    // Readers who ask for less motion get the end of the play. They can still step with the slider.
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setTime(done ? 0 : motion.duration);
    if (done) setTime(0);
    setPlaying(true);
  };
  const choose = (chosen: string) => {
    setVersionId(chosen);
    setTime(0);
    setPlaying(false);
    if (start) return;
    const version = chosen === versions[0].id ? undefined : chosen;
    history.replaceState(null, "", viewHref({ kind: "lesson", topic, id, version }));
  };

  return (
    <div
      className="diagram"
      {...swipeProps(touch, (direction, target) => {
        const page = direction === "left" ? next : previous;
        if (isPhone() && direction !== "down" && page && !target.closest("input, #pop"))
          location.replace(page);
      })}
    >
      <Field
        formation={motion.teams.offense}
        opponent={motion.teams.defense}
        highlight={version.key.offense}
        highlightOpponent={version.key.defense}
        arrows={motion.arrows}
        play={{ motion, time, zones: !!version.zones }}
        hideLineRule
        ringOffense={!version.focus}
        {...players}
      />
      <div className="player needs-js">
        <button type="button" onClick={play}>
          {playing ? "Pause" : done ? "Play again" : "Play"}
        </button>
        <input
          type="range"
          min={0}
          max={motion.duration}
          step={0.05}
          value={time}
          aria-label="Moment of the play"
          aria-valuetext={`${time.toFixed(1)} seconds after the snap`}
          onChange={(e) => {
            setPlaying(false);
            setTime(Number(e.target.value));
          }}
        />
      </div>
      <p className="caption">
        One example play.{" "}
        {version.focus
          ? "Yellow is the defense, and white is the offense."
          : version.type === "run"
            ? "Yellow is the runner and the key blockers, and white is everyone else."
            : version.only
              ? "Yellow is the route."
              : "Yellow is what to watch: these routes put the defender with the white ring in a bind."}{" "}
        Distances are not exact.
        <span className="needs-js"> Select any player to see his job.</span>
      </p>
      <Looks label="What happens" choices={versions} chosen={versionId} onChoose={choose} />
    </div>
  );
}
