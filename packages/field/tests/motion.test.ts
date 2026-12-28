import { LESSONS, type Version } from "@football/content";
import { describe, expect, it } from "vitest";
import { PLAY_VIEW, buildMotion } from "../src";

const ALL = LESSONS.flatMap((l) =>
  l.versions.map((v): [string, Version] => [`${l.topic}/${l.id} ${v.id}`, v]),
);
const gap = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1]);

describe.each(ALL)("%s", (_, version) => {
  const motion = buildMotion(version);
  const times = Array.from({ length: 61 }, (_, i) => (i * motion.duration) / 60);

  it("starts in formation and keeps everyone in the picture", () => {
    const start = motion.places(0);
    expect(Object.keys(start)).toHaveLength(22);
    for (const [team, f] of [motion.teams.offense, motion.teams.defense].entries())
      for (const p of f.players) expect(gap(start[`${team}:${p.id}`], [p.x, p.y]), p.id).toBeLessThan(0.01);
    const { left, top, width, height } = PLAY_VIEW;
    for (const time of times)
      for (const [id, [x, y]] of Object.entries(motion.places(time))) {
        expect(Math.abs(x), `${id} at ${time}`).toBeLessThan(-left);
        expect(y, `${id} at ${time}`).toBeLessThan(-top);
        expect(y, `${id} at ${time}`).toBeGreaterThan(-(top + height));
      }
    expect(width).toBe(-left * 2);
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
    it("throws to someone who is open", () => {
      const { to, at } = version.ball[version.ball.length - 1];
      if (typeof to !== "string" || version.key.offense) return;
      const places = motion.places(at);
      const near = Math.min(
        ...Object.entries(places)
          .filter(([id]) => id.startsWith("1:"))
          .map(([, place]) => gap(place, places[`0:${to}`])),
      );
      expect(near).toBeGreaterThan(2);
    });
});
