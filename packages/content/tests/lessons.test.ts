import { describe, expect, it } from "vitest";
import { FORMATIONS, LESSONS, ROUTES, TOPICS, formationById, sourceById } from "../src";

it("never changes a published id", () => {
  expect(
    LESSONS.map((l) => `${l.topic}/${l.id}: ${l.versions.map((v) => v.id).join(" ")}`),
  ).toMatchSnapshot();
});

it("uses each address once", () => {
  const all = LESSONS.map((l) => `${l.topic}/${l.id}`);
  expect(new Set(all).size).toBe(all.length);
  expect(ROUTES.map((r) => r.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
});

describe.each(LESSONS.map((l) => [`${l.topic}/${l.id}`, l] as const))("%s", (_, l) => {
  it("belongs to a topic and cites known sources for text that exists", () => {
    expect(TOPICS.some((t) => t.id === l.topic)).toBe(true);
    expect(JSON.stringify(l)).not.toContain("\u2014");
    const fields = ["sum", "versions", ...l.facts.map((f) => f.title)];
    for (const c of l.cites) {
      expect(sourceById[c.source], c.source).toBeDefined();
      expect(fields).toContain(c.field);
    }
  });

  it("moves, points out, and throws to real players", () => {
    for (const v of l.versions) {
      const ids = (id: string) => formationById[id].players.map((p) => p.id);
      const [offense, defense] = [ids(v.offense), ids(v.defense)];
      expect(offense).toEqual(
        expect.arrayContaining([...Object.keys(v.paths.offense), ...(v.key.offense ?? [])]),
      );
      expect(defense).toEqual(
        expect.arrayContaining([...Object.keys(v.paths.defense ?? {}), ...(v.key.defense ?? [])]),
      );
      for (const { to } of v.ball) if (typeof to === "string") expect(offense).toContain(to);
      const times = v.ball.map((b) => b.at);
      expect(times).toEqual([...times].sort((a, b) => a - b));
    }
  });
});

/* A new fan meets these names here first, whatever page he starts on. */
const PAGES: [string, string[]][] = [
  ...LESSONS.map((l): [string, string[]] => [
    `${l.topic}/${l.id}`,
    [...l.versions.flatMap((v) => [v.name, v.text]), l.sum, ...l.facts.map((f) => f.text)],
  ]),
  ...FORMATIONS.map((f): [string, string[]] => [
    `formations/${f.id}`,
    [f.sum, f.spot, f.when, f.why, f.risk, f.answer ?? ""],
  ]),
];
it.each(PAGES)("%s says who Mike, Will, Sam, and the slot corner are", (_, texts) => {
  const text = texts.join(" ").replaceAll("Mike Zimmer", "");
  for (const name of ["Mike", "Will", "Sam"]) {
    const first = text.search(new RegExp(`\\b${name}\\b`));
    if (first >= 0) expect(text.slice(0, first), name).toMatch(/linebackers? \([^)]*$/);
  }
  expect(text.replaceAll("slot corner (nickel back)", "")).not.toMatch(/nickel back/);
  if (text.includes("slot corner")) expect(text).toMatch(/^((?!slot corner).)*slot corner \(nickel back\)/s);
});
