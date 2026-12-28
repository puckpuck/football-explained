import { expect, it } from "vitest";
import { CONTENT_FILES, FORMATIONS, OFFENSE_PERSONNEL, formationById } from "../src";

/** The names of the fields at each level, without the values. */
const fields = (rows: object[]) => [...new Set(rows.flatMap((r) => Object.keys(r)))].sort();

it("survives JSON without losing anything", () => {
  for (const file of Object.values(CONTENT_FILES)) {
    const copy = JSON.parse(JSON.stringify(file));
    expect(copy).toEqual(file);
  }
});

it("keeps the version 1 shape", () => {
  // Adding a field is fine: add it here. Removing or renaming one needs a content/v2 folder.
  expect(Object.keys(CONTENT_FILES)).toEqual([
    "topics",
    "formations",
    "positions",
    "lessons",
    "guides",
    "penalties",
    "personnel",
    "terms",
    "sources",
  ]);
  expect(fields(FORMATIONS)).toEqual(
    // prettier-ignore
    ["adjust", "aka", "answer", "cites", "drawing", "group", "id", "lines", "man", "name", "players", "risk", "rush", "side", "spot", "sum", "vs", "when", "why", "zones"],
  );
});

it("links each personnel group to a formation with the same players", () => {
  for (const p of OFFENSE_PERSONNEL) {
    const count = (kind: string) =>
      formationById[p.formationId].players.filter((x) => x.kind === kind).length;
    expect([count("RB"), count("TE"), count("WR")], p.code).toEqual([p.backs, p.ends, p.receivers]);
  }
});
