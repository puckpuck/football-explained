import { href } from "./url";

/** Save the page at the current address, so that it opens without a connection. */
export async function keepPage() {
  if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;
  const { active } = await navigator.serviceWorker.ready;
  // The worker can start after the files of the first page load, so name them.
  const files = performance.getEntriesByType("resource").map((r) => r.name);
  active?.postMessage({ page: location.origin + location.pathname, files });
}

export function startOffline() {
  if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;
  addEventListener("load", () => {
    navigator.serviceWorker.register(href("sw.js")).then(keepPage, () => {
      // The site works without it, for example in a private window.
    });
  });
}
