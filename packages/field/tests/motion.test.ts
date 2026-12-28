import { LESSONS, type Version } from "@football/content";
import { describe, expect, it } from "vitest";
import { buildMotion, teamsOf } from "../src";

const ALL = LESSONS.flatMap((l) =>
  l.versions.map((v): [string, Version] => [`${l.topic}/${l.id} ${v.id}`, v]),
);
const gap = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1]);

describe.each(ALL)("%s", (_, version) => {
  const motion = buildMotion(version, teamsOf(version));
  const times = Array.from({ length: 61 }, (_, i) => (i * motion.duration) / 60);

  it("starts in formation and keeps everyone in the picture", () => {
    const start = motion.places(0);
    expect(Object.keys(start)).toHaveLength(22);
    for (const [team, f] of [motion.teams.offense, motion.teams.defense].entries())
      for (const p of f.players) expect(gap(start[`${team}:${p.id}`], [p.x, p.y]), p.id).toBeLessThan(0.01);
    const { left, top, width, height } = motion.view;
    for (const time of times)
      for (const [id, [x, y]] of Object.entries(motion.places(time))) {
        expect(Math.abs(x), `${id} at ${time}`).toBeLessThan(-left);
        expect(y, `${id} at ${time}`).toBeLessThan(-top);
        expect(y, `${id} at ${time}`).toBeGreaterThan(-(top + height));
      }
    expect(width).toBe(-left * 2);
  });

  it("keeps teammates out of each other's way", () => {
    for (const time of times) {
      const places = motion.places(time);
      const skill = motion.teams.offense.players.filter((p) => p.kind !== "OL");
      for (const [i, a] of skill.entries())
        for (const b of skill.slice(i + 1)) {
          // A handoff brings two players together on purpose.
          if ([a, b].some((p) => p.id === "qb")) continue;
          expect(
            gap(places[`0:${a.id}`], places[`0:${b.id}`]),
            `${a.id} and ${b.id} at ${time}`,
          ).toBeGreaterThan(0.6);
        }
    }
  });

  it("moves without jumps", () => {
    let last = motion.places(0);
    let ball = motion.ball(0);
    for (let time = 0.02; time < motion.duration; time += 0.02) {
      const places = motion.places(time);
      for (const id in places) expect(gap(places[id], last[id]), `${id} at ${time}`).toBeLessThan(0.45);
      expect(gap(motion.ball(time), ball), `ball at ${time}`).toBeLessThan(1);
      [last, ball] = [places, motion.ball(time)];
    }
  });

  it("gets the ball to the right player", () => {
    for (const { to, at } of version.ball) {
      const target = typeof to === "string" ? motion.places(at)[`0:${to}`] : to;
      expect(gap(motion.ball(at), target)).toBeLessThan(0.01);
    }
  });

  if (version.type === "pass")
    it("meets every rushing lineman with a blocker", () => {
      if (version.paths.offense.c) return; // On screens and fakes, linemen leave rushers alone on purpose.
      const blockers = motion.teams.offense.players.filter((p) => p.kind === "OL");
      for (const p of motion.teams.defense.players) {
        const own = version.paths.defense?.[p.id];
        if (own && own[own.length - 1][1] > 0) continue; // He drops into coverage.
        if (p.kind !== "DL" || motion.teams.defense.zones?.some(([id]) => id === p.id)) continue;
        const near = Math.min(
          ...times.flatMap((time) => {
            const places = motion.places(time);
            return blockers.map((b) => gap(places[`0:${b.id}`], places[`1:${p.id}`]));
          }),
        );
        expect(near, p.id).toBeLessThan(2.2);
      }
    });
  if (version.type === "pass")
    it("throws to someone who is open", () => {
      // Some versions show a throw that the defense covers.
      if (!version.ball.length || (version.focus && version.id !== "weak")) return;
      const { to, at } = version.ball[version.ball.length - 1];
      if (typeof to !== "string") return;
      const places = motion.places(at);
      const near = Math.min(
        ...Object.entries(places)
          .filter(([id]) => id.startsWith("1:"))
          .map(([, place]) => gap(place, places[`0:${to}`])),
      );
      expect(near).toBeGreaterThan(2);
    });

  /* The story: the players do what the text says. */
  if (version.type === "run" && version.focus !== "defense")
    it("gives the runner a clear path until the end", () => {
      const runner = motion.carrier!;
      const { offense, defense } = motion.teams;
      const has = version.ball[version.ball.length - 1]?.at ?? 0;
      // A quarterback sneak goes into a pile on purpose.
      if (version.ball.length === 0 && version.offense === "i-formation") return;
      for (const time of times.filter((t) => t > has && t < motion.duration - 0.6)) {
        const places = motion.places(time);
        const at = places[`0:${runner}`];
        for (const d of defense.players) {
          const place = places[`1:${d.id}`];
          const blocked = offense.players.some(
            (o) => o.id !== runner && o.kind !== "QB" && gap(places[`0:${o.id}`], place) < 2.3,
          );
          expect(gap(at, place), `${d.id} at ${time}`).toBeGreaterThan(blocked ? 1.1 : 1.5);
        }
      }
    });
  if (version.type === "run")
    it("keeps blockers at a believable speed, and out of other blocks", () => {
      const line = motion.teams.offense.players.filter((p) => p.kind === "OL");
      const end = motion.places(motion.duration);
      let last = motion.places(0);
      for (const time of times.slice(1)) {
        const places = motion.places(time);
        for (const p of line) {
          const id = `0:${p.id}`;
          expect(gap(places[id], last[id]) / times[1], `${p.id} at ${time}`).toBeLessThan(6);
          if (version.focus === "defense") continue;
          // He may touch the man he blocks, but not run through a man whom someone else is blocking.
          for (const d of motion.teams.defense.players) {
            const other = line.find((o) => o !== p && gap(end[`0:${o.id}`], end[`1:${d.id}`]) < 2.2);
            if (!other || gap(end[id], end[`1:${d.id}`]) < 2.6 || time < 0.4) continue;
            expect(gap(places[id], places[`1:${d.id}`]), `${p.id} and ${d.id} at ${time}`).toBeGreaterThan(
              0.9,
            );
          }
        }
        last = places;
      }
    });
  if (version.type === "run" && version.focus === "defense")
    it("brings a tackler to the runner", () => {
      const end = motion.places(motion.duration);
      const near = motion.teams.defense.players.filter(
        (d) => gap(end[`1:${d.id}`], end[`0:${motion.carrier}`]) < 1.6,
      );
      expect(near.length).toBeGreaterThan(0);
    });
  if (version.id === "strong" || version.denied)
    it("takes the throw away", () => {
      expect(version.ball).toEqual([]);
      if (!version.denied) return;
      const { to, at } = version.denied;
      const places = motion.places(at);
      const near = Math.min(
        ...motion.teams.defense.players.map((d) => gap(places[`1:${d.id}`], places[`0:${to}`])),
      );
      expect(near).toBeLessThan(2);
    });
  if (version.type === "pass" && !version.ball.length && !version.denied && !version.paths.offense.qb)
    it("reaches the quarterback when nobody throws", () => {
      const places = motion.places(motion.duration);
      const near = Math.min(
        ...motion.teams.defense.players.map((d) => gap(places[`1:${d.id}`], places["0:qb"])),
      );
      expect(near).toBeLessThan(1.7);
    });
});
