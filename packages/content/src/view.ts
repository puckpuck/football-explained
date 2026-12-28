import { formationById } from "./formations";
import { TOPICS } from "./topics";

/** The value of `opponentId` that hides the other team. */
export const NO_OPPONENT = "none";

/** A screen in any of the apps. Add a kind when a section needs it. Ids are permanent. */
export type View =
  | { kind: "home" }
  | { kind: "topic"; id: string }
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
    case "topic":
      return `${view.id}/`;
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
  if (parts.length === 1) return TOPICS.some((t) => t.id === topicId) ? { kind: "topic", id: topicId } : null;
  if (parts.length > 2 || topicId !== "formations" || !Object.hasOwn(formationById, id)) return null;

  // Opponents and players that don't fit this formation are ignored, so the link still opens.
  const query = Object.fromEntries(
    search
      .replaceAll("%2C", ",")
      .split("&")
      .map((pair) => pair.split("=")),
  );
  const { vs, players } = formationById[id];
  const highlight = query.show?.split(",").filter((p: string) => players.some((o) => o.id === p));
  return {
    kind: "formation",
    id,
    ...((vs.includes(query.vs) || query.vs === NO_OPPONENT) && { opponentId: query.vs }),
    ...(highlight?.length && { highlight }),
  };
}
