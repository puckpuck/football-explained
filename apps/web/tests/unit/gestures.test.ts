import { expect, it } from "vitest";
import { swipeDirection } from "../../src/lib/gestures";

const swipe = (x: number, y: number, time = 200) =>
  swipeDirection({ x: 200, y: 200, time: 0 }, { x: 200 + x, y: 200 + y, time });

it("tells swipes from taps, scrolls, and slow drags", () => {
  expect(swipe(-80, 10)).toBe("left");
  expect(swipe(80, -10)).toBe("right");
  expect(swipe(5, 90)).toBe("down");
  expect(swipe(3, 2)).toBeNull();
  expect(swipe(0, -120)).toBeNull();
  expect(swipe(60, 55)).toBeNull();
  expect(swipe(-80, 10, 900)).toBeNull();
});
