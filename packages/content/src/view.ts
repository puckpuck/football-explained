import { playIndex } from "./drive";
import { knownChoices } from "./endgame";
import { flagCallById } from "./flagCalls";
import { formationById } from "./formations";
import { guideById } from "./guides";
import { findLesson } from "./lessonList";
import { penaltyById } from "./penalties";
import { positionById } from "./positions";
import { signalById } from "./signals";
import { TOPICS } from "./topics";

/** The value of `opponentId` that hides the other team. */
export const NO_OPPONENT = "none";

/** A screen in any of the apps. Add a kind when a section needs it. Ids are permanent. */
export type View =
  | { kind: "home" }
  | { kind: "terms" }
  | { kind: "topic"; id: string }
  /** One play of the example drive in the basics topic. */
  | { kind: "drive"; playId: string }
  /** The end-of-game example in the clock topic, after these choices. */
  | { kind: "endgame"; choices: string[] }
  /** A short page of text and pictures inside a topic. */
  | { kind: "guide"; id: string }
  | { kind: "penalty"; id: string }
  /** The penalty finder, showing one signal of the referee. */
  | { kind: "signal"; id: string }
  /** One play on the accept-or-decline page. */
  | { kind: "flag"; id: string }
  /** `look` is one kind of play, such as "run". Leave it out for the first one. */
  | { kind: "position"; id: string; look?: string }
  /** A page with an animated play. `version` is one thing that can happen. Leave it out for the first one. */
  | { kind: "lesson"; topic: string; id: string; version?: string }
  | {
      kind: "formation";
      id: string;
      /** The team drawn on the other side. Leave it out for the usual one. */
      opponentId?: string;
      /** Ids of players in this formation to point out. */
      highlight?: string[];
    };

/**
 * The address of a view, relative to the root of the site, with no leading slash. Each app adds its own prefix.
 * Ids hold only letters, numbers, and hyphens, so they need no escaping.
 */
export function viewToPath(view: View): string {
  switch (view.kind) {
    case "home":
      return "";
    case "terms":
      return "terms/";
    case "topic":
      return `${view.id}/`;
    case "drive":
      return `basics/?play=${view.playId}`;
    case "endgame":
      return `clock/?do=${view.choices.join(",")}`;
    case "guide":
      return `${guideById[view.id].topicId}/${view.id}/`;
    case "penalty":
      return `penalties/${view.id}/`;
    case "signal":
      return `penalties/?signal=${view.id}`;
    case "flag":
      return `penalties/accept-or-decline/?play=${view.id}`;
    case "position":
      return `positions/${view.id}/${view.look ? `?play=${view.look}` : ""}`;
    case "lesson":
      return `${view.topic}/${view.id}/${view.version ? `?if=${view.version}` : ""}`;
    case "formation": {
      const query = [
        view.opponentId && `vs=${view.opponentId}`,
        view.highlight?.length && `show=${view.highlight.join(",")}`,
      ].filter(Boolean);
      return `formations/${view.id}/${query.length ? `?${query.join("&")}` : ""}`;
    }
  }
}

/** Read an address that `viewToPath` made. Return null when it is not one of our views. */
export function pathToView(path: string): View | null {
  const [address, search = ""] = path.split("#")[0].split("?");
  const parts = address.split("/").filter(Boolean);
  if (parts.length === 0) return { kind: "home" };
  const [topicId, id] = parts;
  const query = Object.fromEntries(
    search
      .replaceAll("%2C", ",")
      .split("&")
      .map((pair) => pair.split("=")),
  );
  if (parts.length === 1 && topicId === "basics" && playIndex(query.play) >= 0)
    return { kind: "drive", playId: query.play };
  if (parts.length === 1 && topicId === "clock" && query.do) {
    const choices = knownChoices(query.do.split(","));
    if (choices.length) return { kind: "endgame", choices };
  }
  if (parts.length === 1 && topicId === "penalties" && Object.hasOwn(signalById, query.signal ?? ""))
    return { kind: "signal", id: query.signal };
  if (parts.length === 1 && topicId === "terms") return { kind: "terms" };
  if (parts.length === 1) return TOPICS.some((t) => t.id === topicId) ? { kind: "topic", id: topicId } : null;
  if (parts.length > 2) return null;
  // Anything in the query that doesn't fit this view is ignored, so the link still opens.
  if (topicId === "positions" && Object.hasOwn(positionById, id)) {
    const known = positionById[id].looks.some((l) => l.id === query.play);
    return { kind: "position", id, ...(known && { look: query.play }) };
  }
  if (topicId === "penalties" && Object.hasOwn(penaltyById, id)) return { kind: "penalty", id };
  if (id === "accept-or-decline" && Object.hasOwn(flagCallById, query.play ?? ""))
    return { kind: "flag", id: query.play };
  if (Object.hasOwn(guideById, id) && guideById[id].topicId === topicId) return { kind: "guide", id };
  const lesson = findLesson(topicId, id);
  if (lesson) {
    const known = lesson.versions.some((v) => v.id === query.if);
    return { kind: "lesson", topic: topicId, id, ...(known && { version: query.if }) };
  }
  if (topicId !== "formations" || !Object.hasOwn(formationById, id)) return null;

  const { vs, players } = formationById[id];
  const highlight = query.show?.split(",").filter((p: string) => players.some((o) => o.id === p));
  return {
    kind: "formation",
    id,
    ...((vs.includes(query.vs) || query.vs === NO_OPPONENT) && { opponentId: query.vs }),
    ...(highlight?.length && { highlight }),
  };
}
