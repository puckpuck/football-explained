import { viewToPath, type View } from "@football/content";

const root = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Build a site link that includes the base path GitHub Pages needs. */
export const href = (path = "") => `${root}/${path}`;
export const viewHref = (view: View) => href(viewToPath(view));
export const formationHref = (id: string) => viewHref({ kind: "formation", id });
/** The place of one term on the Terms page. */
export const termHref = (id: string) => `${viewHref({ kind: "terms" })}#term-${id}`;

/** The opposite of `href`: an address without the base path, for `pathToView`. */
export const sitePath = (at: { pathname: string; search?: string }) =>
  at.pathname.slice(root.length + 1) + (at.search ?? "");
