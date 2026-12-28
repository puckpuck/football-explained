import { formationById } from "./formations";
import { TOPICS } from "./topics";

/** A screen in any of the apps. Add a kind when a section needs it. Ids are permanent. */
export type View =
  | { kind: "home" }
  | { kind: "topic"; id: string }
  /** `opponentId` is the team drawn on the other side. Leave it out for the usual one. */
  | { kind: "formation"; id: string; opponentId?: string };

/** The address of a view, relative to the root of the site. It has no leading slash. */
export function viewToPath(view: View): string {
  switch (view.kind) {
    case "home":
      return "";
    case "topic":
      return `${view.id}/`;
    case "formation":
      return `formations/${view.id}/${view.opponentId ? `?vs=${view.opponentId}` : ""}`;
  }
}

/** Read an address that `viewToPath` made. Return null when it is not one of our views. */
export function pathToView(path: string): View | null {
  const [address, query = ""] = path.split("#")[0].split("?");
  const parts = address.split("/").filter(Boolean);
  if (parts.length === 0) return { kind: "home" };
  const [topicId, id] = parts;
  if (parts.length === 1) return TOPICS.some((t) => t.id === topicId) ? { kind: "topic", id: topicId } : null;
  if (parts.length > 2 || topicId !== "formations" || !Object.hasOwn(formationById, id)) return null;

  const vs = query
    .split("&")
    .find((pair) => pair.startsWith("vs="))
    ?.slice(3);
  // An opponent that doesn't fit this formation is ignored, so the link still opens.
  return vs && formationById[id].vs.includes(vs)
    ? { kind: "formation", id, opponentId: vs }
    : { kind: "formation", id };
}
