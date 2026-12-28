import { PLAYS, POSITIONS, positionById, type Lesson } from "@football/content";
import { teamsOf } from "@football/field";

/* What the diagrams get from the page. These run in the build, so the browser does not load all the content
   to show one play. */

export const lessonProps = ({ topic, id, versions }: Lesson) => ({
  lesson: { topic, id, versions },
  teams: Object.fromEntries(versions.map((v) => [v.id, teamsOf(v)])),
});

/** A play and its players. */
export const picture = (id: string) => ({ play: PLAYS[id], teams: teamsOf(PLAYS[id]) });

/** The kinds of play on each position page, without the first one, which needs no address. */
export const otherLooks = Object.fromEntries(POSITIONS.map((p) => [p.id, p.looks.slice(1).map((l) => l.id)]));

export const positionProps = (id: string) => {
  const { team, looks } = positionById[id];
  return {
    position: { id, team, looks },
    pictures: Object.fromEntries(looks.map((l) => [l.play, picture(l.play)])),
    otherLooks,
  };
};
