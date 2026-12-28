import { CONTENT_FILES } from "@football/content";
import type { APIRoute } from "astro";

/** The content as JSON for the future API and phone apps. The site itself doesn't read it. */
export const getStaticPaths = () => Object.keys(CONTENT_FILES).map((file) => ({ params: { file } }));

export const GET: APIRoute = ({ params }) => Response.json(CONTENT_FILES[params.file!]);
