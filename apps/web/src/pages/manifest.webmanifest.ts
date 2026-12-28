import type { APIRoute } from "astro";
import { href } from "../lib/url";

/** Lets a phone install the site as an app. */
export const GET: APIRoute = () =>
  Response.json({
    name: "Football Explained",
    short_name: "Football",
    description: "A free, interactive guide to how NFL football works.",
    id: href(),
    start_url: href(),
    scope: href(),
    display: "standalone",
    background_color: "#f6f7f9",
    theme_color: "#ffffff",
    icons: [
      { src: href("icons/icon-192.png"), sizes: "192x192", type: "image/png" },
      { src: href("icons/icon-512.png"), sizes: "512x512", type: "image/png" },
      { src: href("icons/maskable-512.png"), sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  });
