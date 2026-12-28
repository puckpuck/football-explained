import { playIndex } from "./drive";
import { knownChoices } from "./endgame";
import { formationById, readFormation } from "./formations";
import { guideById } from "./guides";
import { flagCallById } from "./flagCalls";
import { findLesson } from "./lessonList";
import { penaltyById } from "./penalties";
import { positionById } from "./positions";
import { signalById } from "./signals";
import { TOPICS } from "./topics";
import { splitPath, type View } from "./view";

/* This needs all the content, so a page that only reads its own address uses `splitPath` instead. */

/** Read an address that `viewToPath` made. Return null when it is not one of our views. */
export function pathToView(path: string): View | null {
  const { parts, query } = splitPath(path);
  if (parts.length === 0) return { kind: "home" };
  const [topicId, id] = parts;
  if (parts.length === 1 && topicId === "basics" && playIndex(query.play) >= 0)
    return { kind: "drive", playId: query.play };
  if (parts.length === 1 && (topicId === "learn" || topicId === "terms" || topicId === "stats"))
    return { kind: topicId };
  if (parts.length === 1 && topicId === "clock" && query.do) {
    const choices = knownChoices(query.do.split(","));
    if (choices.length) return { kind: "endgame", choices };
  }
  if (parts.length === 1 && topicId === "penalties" && Object.hasOwn(signalById, query.signal ?? ""))
    return { kind: "signal", id: query.signal };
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
  return readFormation(id, query);
}
