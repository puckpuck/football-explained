# Review: Clock and game management

Reviewed 28 December 2026: commit `b6190e6`, against `docs/research/clock.md` and the 2026 rulebook. Nothing was fixed.

**Verdict: nearly ready.** The arithmetic and the rules are right. Fix the coaching advice in the example (section 1) before a
pull request.

## Fix first, by harm to the reader

1. **The page forces a kick with up to 34 seconds left and doesn't say why** (1.1).
2. **It never says that a touchdown wins** (1.2).
3. **"One good way" is not the best way, even in this example** (1.3).
4. **"Every pass is caught" is in small print, below the choices** (1.4).
5. **"A team that is behind late must go for it"** contradicts the example (2.1).

## How this was checked

- A script listed all 19 paths through the example, and I checked every sum, down, distance, and kick length.
- I compared the guides with rules 4-3 to 4-8, 15-1 to 15-4, 16-1, and the replay rules in the rulebook text.
- I viewed the example and two guides at 360 x 640, and the example on a desktop and with JavaScript off.
- `pnpm verify` passes: 71 passed, 13 skipped.
- Coaching claims here are my football judgment, not sourced.

## 1. The 40-second example

**Every sum is right on all 19 paths.** 17 end in a kick, from 34 to 58 yards. Two end in lost time, both after a spike with
0:13 left, and both are correct. Downs and distances are right too. Waiting is legal: the longest wait is 31 seconds, inside
the 40-second play clock.

1. **The forced kick.** After two passes, the only choice is a kick (`endgame.ts:13`, `MAX_PASSES`). With 2nd and 4 at the
   22 and 0:28 left, a real coach throws again. The reader learns that the drive ends there. Say why the example stops, for example: "This
   example allows two passes. A real team would keep going." Or allow a third pass.
2. **No mention of a touchdown.** Down 3, a touchdown wins, and a field goal only ties. From the 16 or 22 with time left,
   most coaches take a shot at the end zone first. Add one sentence to the start or the result.
3. **"One good way"** (`EndgameExplorer.tsx`, `EXAMPLE`) kicks from 40 yards and leaves Gold 0:28. Middle, hurry, middle, wait,
   kick gives a 34-yard try with 0:03 left: shorter, and with no time to answer. Show that path, or call this one "One way to
   play it."
4. **Is "every pass is caught" clear enough? Not yet.** The words are clear, but they come last, in small gray text. On
   a phone they are below the first screen. A beginner can conclude that the middle throw is free. Put it in the opening: "In this example,
   every pass is caught. In a real game, one could fall incomplete or be intercepted."
5. **The results don't compare.** A 46-yard kick after waiting and a 34-yard kick after waiting get the same praise. When
   the reader waits after one pass, say that there was time for another throw.
6. **"Gold then gets the ball with almost 28 seconds."** The kick itself uses several seconds. Say "a little over 20 seconds," or "less than 28."

The other advice is sound: call timeout at once or save it, spike only with time to line up, and let the clock run before the last kick.

## 2. The guides

1. **Going for it:** "A team that is behind late must go for it." Down 3 on fourth down in range, a team kicks, as the example
   teaches. Say "often has to."
2. **Kneeling:** "nobody can force a fumble." The snap can still be dropped. Say "a fumble is very unlikely."
3. **Overtime:** "Both teams get a chance with the ball" leaves out one limit. In the regular season, the 10 minutes can run
   out before the second team gets the ball or finishes (16-1-3-d). Add it.

These are right: when the clock stops and restarts, the out of bounds rule, the play clock, timeouts, the kneel table, the
spike, the runoff and the 0:08 example, the untimed down, challenges, what replay can review, and overtime. The
2025 fourth-down share is computed correctly (882 of 3,793 is 23.3%).

## 3. Behavior

- The page works without JavaScript, and the address keeps the choices.
- On a 360 x 640 phone, scrolling to a lower choice moves the scoreboard off screen, so the clock is hidden when the result
  appears. The sum still shows the time. Minor.

## 4. Merging

`b6190e6` conflicts with `d62ec2c` in `packages/content/src/sources.ts`.

## Not checked

- Real phones, Safari, and screen readers.
- The Vertize page: I compared the numbers only with the research file.
- The pictures of the other four guides.
