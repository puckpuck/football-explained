import { FORMATIONS, findLesson, type Formation, type View } from "@football/content";
import type { FormationLinks, Link } from "../components/FormationExplorer";
import { nextLink } from "../components/NextLink";
import { viewHref } from "./url";

/** Topics that show what happens after the snap from this formation. */
function related(f: Formation): [string, View][] {
  if (f.side === "special") return [];
  if (f.side === "offense")
    return [
      ["See routes and passing concepts", { kind: "topic", id: "routes" }],
      ["See running plays", { kind: "topic", id: "run-game" }],
    ];
  return findLesson("coverages", f.id)
    ? [[`Watch ${f.name} in motion`, { kind: "lesson", topic: "coverages", id: f.id }]]
    : [["See coverages and blitzes", { kind: "topic", id: "coverages" }]];
}

export const formationLinks: FormationLinks = Object.fromEntries(
  FORMATIONS.map((f) => [
    f.id,
    {
      related: related(f).map(([text, view]): Link => [text, viewHref(view)]),
      next: nextLink("formations", f.id),
    },
  ]),
);
