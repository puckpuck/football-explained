/* Opens pages the reader already visited when there is no connection.
   Pages come from the network first, so nobody sees an old page while online. */
const PAGES = "pages-v1";
const FILES = "files-v1";
/** Old builds leave files behind. This is enough for the pages of several builds. */
const MAX_FILES = 80;

const root = new URL("./", self.location).href;
const offlinePage = `${root}offline/`;
/** Saved copies are the same for every request, whatever the server's Vary header says. */
const ANY = { ignoreVary: true };
/** Astro puts a hash in these names, so a file never changes. */
const isFile = (url) => url.startsWith(`${root}_astro/`);

async function addFiles(urls) {
  const cache = await caches.open(FILES);
  await Promise.all(
    [...new Set(urls)].filter(isFile).map(async (url) => {
      if (!(await cache.match(url, ANY))) await cache.add(url);
    }),
  );
  const keys = await cache.keys();
  await Promise.all(keys.slice(0, Math.max(0, keys.length - MAX_FILES)).map((k) => cache.delete(k)));
}

async function addPage(url, files = []) {
  const response = await fetch(url);
  if (!response.ok || response.redirected) return;
  const html = await response.clone().text();
  const linked = [...html.matchAll(/"([^"]*\/_astro\/[^"]+)"/g)].map((m) => new URL(m[1], url).href);
  await addFiles([...linked, ...files]);
  await (await caches.open(PAGES)).put(url, response);
}

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(Promise.all([addPage(offlinePage), addPage(root)]));
});

self.addEventListener("activate", (event) => {
  const old = async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((n) => n !== PAGES && n !== FILES).map((n) => caches.delete(n)));
    await self.clients.claim();
  };
  event.waitUntil(old());
});

self.addEventListener("message", (event) => {
  const { page, files } = event.data ?? {};
  if (typeof page === "string" && page.startsWith(root))
    event.waitUntil(addPage(page, files).catch(() => {}));
});

async function openFile(request) {
  const saved = await caches.match(request, ANY);
  if (saved) return saved;
  const response = await fetch(request);
  if (response.ok) await (await caches.open(FILES)).put(request, response.clone());
  return response;
}

async function openPage(request) {
  try {
    return await fetch(request);
  } catch (error) {
    const saved = await caches.match(request, { ignoreSearch: true, ignoreVary: true });
    return saved ?? (await caches.match(offlinePage, ANY)) ?? Promise.reject(error);
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || !request.url.startsWith(root)) return;
  if (isFile(request.url)) event.respondWith(openFile(request));
  else if (request.mode === "navigate") event.respondWith(openPage(request));
});
