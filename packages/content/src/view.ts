import { guideTopics } from "./guideTopics";

/** The value of `opponentId` that hides the other team. */
export const NO_OPPONENT = "none";

/** A screen in any of the apps. Add a kind when a section needs it. Ids are permanent. */
export type View =
  | { kind: "home" }
  /** Every topic, in learning order. */
  | { kind: "learn" }
  | { kind: "terms" }
  /** How often teams use each formation, and where the facts come from. */
  | { kind: "stats" }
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
    case "learn":
    case "terms":
    case "stats":
      return `${view.kind}/`;
    case "topic":
      return `${view.id}/`;
    case "drive":
      return `basics/?play=${view.playId}`;
    case "endgame":
      return `clock/?do=${view.choices.join(",")}`;
    case "guide":
      return `${guideTopics[view.id]}/${view.id}/`;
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

/** Split an address into its folders and its query. */
export function splitPath(path: string): { parts: string[]; query: Record<string, string> } {
  const [address, search = ""] = path.split("#")[0].split("?");
  const query = Object.fromEntries(
    search
      .replaceAll("%2C", ",")
      .split("&")
      .map((pair) => pair.split("=")),
  );
  return { parts: address.split("/").filter(Boolean), query };
}
