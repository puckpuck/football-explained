import { describe, expect, it } from "vitest";
import {
  GUIDES,
  TERMS,
  TOPICS,
  guideTopics,
  nextStep,
  pagesOf,
  pathToView,
  termMarker,
  viewToPath,
} from "../src";

const marked = (text: string, mark = termMarker()) =>
  mark(text).flatMap((p) => (typeof p === "string" ? [] : [`${p.term.id}: ${p.text}`]));

describe("defined words", () => {
  it("marks only the first use on a page, and keeps the text", () => {
    const mark = termMarker();
    const text = "The seam is open. Find the seam.";
    const parts = mark(text);
    expect(parts.map((p) => (typeof p === "string" ? p : p.text)).join("")).toBe(text);
    expect(parts.filter((p) => typeof p !== "string")).toHaveLength(1);
    expect(marked("Another seam.", mark)).toEqual([]);
  });

  it("prefers the longer name", () => {
    expect(marked("A turnover on downs.")).toEqual(["turnover-on-downs: turnover on downs"]);
  });

  it("leaves other meanings of common words alone", () => {
    for (const text of [
      "A safety moves down.",
      "The guards drive forward.",
      "He pulls the safeties apart.",
      "Run the curl-flat concept.",
      "The holder kneels there.",
      "A nickel back covers him.",
      "The fifth defensive back is a safety.",
    ])
      expect(marked(text), text).toEqual([]);
    expect(marked("On third down, he runs to the flat.")).toEqual(["down: third down", "flat: flat"]);
  });

  it("sends each term to a page that exists", () => {
    for (const { id, see } of TERMS) if (see) expect(pathToView(viewToPath(see)), id).toEqual(see);
  });
});

describe("the next step", () => {
  const live = TOPICS.filter((t) => t.live);
  it.each(live.map((t) => t.id))("walks through every page of %s, then to the next topic", (id) => {
    const seen: string[] = [];
    let step = nextStep(id);
    while (step.leads === "page") {
      seen.push(viewToPath(step.view));
      expect(seen.length).toBeLessThan(200);
      step = nextStep(id, (step.view as { id: string }).id);
    }
    const pages = pagesOf(id).map(viewToPath);
    expect(seen).toEqual(id === "formations" ? pages.slice(1) : pages);
    const after = live[live.findIndex((t) => t.id === id) + 1];
    expect(step.view).toEqual(after ? { kind: "topic", id: after.id } : { kind: "home" });
  });
});

it("knows the topic of every guide", () => {
  expect(guideTopics).toEqual(Object.fromEntries(GUIDES.map((g) => [g.id, g.topicId])));
});
