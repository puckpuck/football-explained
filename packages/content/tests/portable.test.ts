import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

/* These packages must run in a browser, on a server, and in React Native. The typecheck rejects browser and
   Node globals, because tsconfig.portable.json has no types for them. This test checks the imports. */
const ALLOWED: Record<string, string[]> = { content: [], field: ["@football/content"] };

describe.each(Object.entries(ALLOWED))("%s", (name, allowed) => {
  const root = fileURLToPath(new URL(`../../${name}/`, import.meta.url));

  it("imports only its own files and shared packages", () => {
    const files = readdirSync(`${root}src`, { recursive: true, encoding: "utf8" }).filter((f) =>
      /\.[jt]sx?$/.test(f),
    );
    expect(files.length).toBeGreaterThan(0);
    for (const file of files) {
      const code = readFileSync(`${root}src/${file}`, "utf8");
      const imports = [...code.matchAll(/(?:\bfrom|\bimport|\brequire)\s*\(?\s*["']([^"']+)["']/g)].map(
        (m) => m[1],
      );
      expect(
        imports.filter((i) => !i.startsWith("./") && !allowed.includes(i)),
        file,
      ).toEqual([]);
    }
  });

  it("depends only on shared packages", () => {
    const { dependencies = {} } = JSON.parse(readFileSync(`${root}package.json`, "utf8"));
    expect(Object.keys(dependencies)).toEqual(allowed);
  });
});
