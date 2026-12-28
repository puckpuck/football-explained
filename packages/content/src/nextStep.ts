import { FORMATIONS, formationById } from "./formations";
import { GUIDES, guideById } from "./guides";
import { findLesson, lessonsIn } from "./lessonList";
import { PENALTIES, penaltyById } from "./penalties";
import { POSITIONS, positionById } from "./positions";
import { signalById } from "./signals";
import { TOPICS } from "./topics";
import type { View } from "./view";

/** The name of what a view shows. */
export function viewName(view: View): string {
  switch (view.kind) {
    case "home":
      return "Home";
    case "learn":
      return "Learn";
    case "terms":
      return "Terms";
    case "stats":
      return "Stats and sources";
    case "lesson":
      return findLesson(view.topic, view.id)!.name;
    case "position":
      return positionById[view.id].name;
    case "formation":
      return formationById[view.id].name;
    case "guide":
      return guideById[view.id].name;
    case "penalty":
      return penaltyById[view.id].name;
    case "signal":
      return signalById[view.id].name;
    case "flag":
      return guideById["accept-or-decline"].name;
    case "drive":
      return viewName({ kind: "topic", id: "basics" });
    case "endgame":
      return viewName({ kind: "topic", id: "clock" });
    case "topic":
      return TOPICS.find((t) => t.id === view.id)!.name;
  }
}

/** The pages of a topic after its first one, in reading order. */
export function pagesOf(topicId: string): View[] {
  if (topicId === "positions") return POSITIONS.map(({ id }) => ({ kind: "position", id }));
  if (topicId === "formations") return FORMATIONS.map(({ id }) => ({ kind: "formation", id }));
  const guides = GUIDES.filter((g) => g.topicId === topicId);
  const guideViews = guides.map(({ id }): View => ({ kind: "guide", id }));
  if (topicId === "penalties")
    return [...guideViews, ...PENALTIES.map(({ id }): View => ({ kind: "penalty", id }))];
  if (guides.length) return guideViews;
  return lessonsIn(topicId).map(({ id }) => ({ kind: "lesson", topic: topicId, id }));
}

export interface NextStep {
  view: View;
  name: string;
  /** What the link leads to: the next page here, the next topic, or the list of topics after the last one. */
  leads: "page" | "topic" | "home";
}

/** Where a reader goes after a page: the next page of the topic, or the next topic in menu order. */
export function nextStep(topicId: string, id?: string): NextStep {
  const pages = pagesOf(topicId);
  // The Formations start screen already shows the first formation.
  const first = topicId === "formations" ? pages[1] : pages[0];
  const here = pages.findIndex((p) => "id" in p && p.id === id);
  const page = id === undefined ? first : pages[here + 1];
  if (page) return { view: page, name: viewName(page), leads: "page" };
  const live = TOPICS.filter((t) => t.live);
  const topic = live[live.findIndex((t) => t.id === topicId) + 1];
  if (!topic) return { view: { kind: "home" }, name: "All topics", leads: "home" };
  return { view: { kind: "topic", id: topic.id }, name: topic.name, leads: "topic" };
}
