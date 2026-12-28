# Review: The run game, Coverages and blitzes, and two sets of fixes

Reviewed 28 December 2026: `d62ec2c` (runs, coverages, Routes fixes) and `63a06dd` (Basics fixes). Nothing was fixed.

**Verdict: fix the run game drawings and four coverage pictures before a pull request.** The schemes and texts are mostly right. In
several pictures the players don't do what the text says. All ten Basics items and all Routes items are
fixed, with one new phone problem.

## Fix first, by harm to the reader

1. **The RPO handoff gains 9 yards past two linebackers nobody blocks** (1.1).
2. **On power and draw, the runner goes through a linebacker** (1.2).
3. **The trap page never shows the trap** (1.3).
4. **2-man: the pass rushers run downfield ahead of the quarterback** (2.1).
5. **"What it takes away" often shows a completed pass** (2.2).
6. **Simulated pressure claims too much and doesn't say it has no source** (2.3).
7. **The Cover 2 weakness is exaggerated** (2.4).
8. **On a small phone, the tab bar covers part of Play** on pass plays (3).

## How this was checked

- I viewed all 20 run versions and all 25 coverage versions, and compared the text with the research files.
- A script measured the distance between players at every moment, with the site's own movement code. Player markers are about
  two yards wide, so a gap under one yard looks like a collision.
- `pnpm verify` passes on both commits: 64 passed and 12 skipped, then 62 passed and 12 skipped.
- Coaching claims here are my football judgment, not sourced.

## 1. The run game

The assignments match the research, and the schemes are real. These pictures are wrong:

1. **RPO, "Will stays back"** (`runs.ts:412`). Will is read, but nobody blocks Mike or Sam. The runner passes half a yard
   from Mike and gains 9. A coach would not call this run. Let the center climb to Mike on this version. The one-yard limit
   applies only when a pass is thrown beyond the line, but the linemen can't know, so keep him close until the handoff. Or end the
   run at Mike after 4 yards.
2. **Runners go through defenders.** Power passes 0.5 yards from Sam, whom Y is blocking. Draw passes 0.5 yards from Mike
   and from the center blocking him. Inside zone (0.9) and the read option handoff (1.0) touch Mike. Move the runner or the block.
3. **Trap, "How it works"** (`runs.ts:160`). The text says the tackle "comes through." On screen he is pushed backward
   from the start, as if already blocked. Give him a path across the line, then let the guard hit him from the side.
4. **Blockers who could not get there:**
   - **Toss sweep:** the fullback runs outside, then back in through the right tackle to reach Mike. The left guard goes through the
     end whom Y is sealing. Send the fullback straight to Mike, and the guard around Y.
   - **Power and counter:** the blocker for Will (right tackle, then right guard) runs through the nose tackle and across the
     whole line, while Will stands still. A real Will runs toward the play. Let him move, and shorten the block.
5. **RPO, "Will steps up"** (`motion.ts`, `onRun`). Mike, Sam, and the strong safety run at H before the throw, because free
   defenders chase the place where the ball will end. Only Will should be reacting to the read. Send the others toward the run.
6. **"How the defense stops it."** The ideas are sound on all ten plays. Three details are not:
   - **Outside zone:** "The others run him down from behind," but the runner stops with nobody within two yards. Bring a
     tackler to him.
   - **Inside zone:** Mike arrives "before a blocker reaches him," but the right tackle passes half a yard from him.
   - **Counter:** the left end chases the runner down, and the text doesn't mention him. Add him.
7. **Words:** "fronts" (inside zone) is not explained. The start page says each play "goes to the right," but the
   quarterback keeps to the left on the read option.

The outside zone, counter, sneak, and read option reads teach well. The rule on linemen downfield (8-3-1) is stated correctly. Pushing
the runner on a sneak is legal; the 2026 rule bans only pulling him (12-1-4).

## 2. Coverages and blitzes

| Lesson             | Is the weakness real, and would the defense leave him?               |
| ------------------ | -------------------------------------------------------------------- |
| Cover 0            | Yes. The slant wins and nobody is behind                             |
| Cover 1            | Yes. The nickel back is caught in traffic                            |
| Cover 2            | The hole is real, but the picture is exaggerated (2.4)               |
| Tampa 2            | Yes. Y sits between Will and the cornerback                          |
| Cover 3            | Yes. One safety, two seams                                           |
| Cover 4            | Yes. The nickel back can't reach the flat                            |
| Cover 6            | Yes, and the sides are right                                         |
| 2-man              | Yes, but see 2.1                                                     |
| Man blitz          | Yes. The slant beats it                                              |
| Zone blitz         | Yes. Three short defenders can't fill the space the nickel back left |
| Simulated pressure | No weakness is shown (2.3)                                           |

1. **2-man, the quarterback run.** Both ends finish seven yards downfield, on each side of him. `motion.ts` aims rushers at the
   quarterback's last position. Aim them at the pocket.
2. **Strong versions end in a catch.** On Cover 1, 2, 3, 4, 6, Tampa 2, and 2-man, the ball reaches the covered receiver. On Cover 2 and 6 the
   cornerback who "takes away" the flat is 4.6 yards from H at the catch. Bring him to H, and end these plays with the ball knocked down or not
   thrown.
3. **Simulated pressure,** the page without a source:
   - **Right:** four rush, seven cover, and the definition is standard.
   - **Too strong:** "the defense doesn't give up any coverage" contradicts its own weakness text. The end is
     covering in place of a better pass defender. Say "it still has seven in coverage."
   - **Picture:** Will reaches the quarterback's area at 1.3 seconds, then stands still for two more. The end is 9.5 yards from Y,
     who is alone in the flat. Show that throw as the weakness.
   - **No label:** `Cites` prints nothing when a page has no source, so this page never says "general football knowledge."
4. **Cover 2 weak.** Each safety runs 13 yards wide, so H is open as well as Y. Real safeties would stay between their two
   receivers. Stop them near 9 yards wide. Y stays open, and the picture becomes believable.
5. **Man blitz, "Nobody blocks him."** Five linemen face five rushers, so a beginner will ask why one is free. Say that two
   linemen double one tackle, because they expected four rushers.
6. **Cover 0 pressure is slow.** Its six rushers are still more than two yards away at 3.2 seconds, while the five-man blitz arrives at 2.3.
   Speed it up.
7. **Disguise:** "the easy throw is gone" is true on the right only. H is still open in the left flat, the known weak spot of
   Cover 3. Say "that throw is gone."

## 3. Routes findings

| Finding                                                    | Status                                                                            |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------- |
| 1.1 Single routes                                          | Fixed: the nickel back is 2.5 to 3.6 yards away                                   |
| 1.2 Boot throw                                             | Fixed: H is behind the strong safety, 8.6 yards from anyone                       |
| 1.3 Screen and boot tackles                                | Fixed                                                                             |
| 1.5 Stick wording                                          | Fixed                                                                             |
| 2.1 to 2.4 Defense named, letters, bold routes, ring color | Fixed                                                                             |
| 3.1 Choices above the field                                | Fixed, but **Play** now ends at 599px on a 640px screen, partly under the tab bar |
| 3.2 Route tree labels                                      | Fixed                                                                             |
| 3.3 No tab for Routes                                      | Changed: the Home tab stays marked. Acceptable                                    |
| Edge rusher through U (Positions)                          | Fixed                                                                             |

## 4. Basics findings (`63a06dd`)

| Item                              | Status                                                          |
| --------------------------------- | --------------------------------------------------------------- |
| 1 Next play covers the text       | Fixed: the "Why?" starts on screen at 360 x 640 on all 15 plays |
| 2 Blue and yellow lines           | Fixed                                                           |
| 3 Scoreboard and picture          | Fixed: it shows the snap, then the result labeled "Next"        |
| 4 Overtime                        | Fixed                                                           |
| 5 Why kickoff players stand close | Fixed                                                           |
| 6 Early words                     | Fixed                                                           |
| 7 Touchdown gain                  | Fixed: "+5"                                                     |
| 8 Three "Why?" answers            | Fixed                                                           |
| 9 Extra point spot                | Fixed                                                           |
| 10 Source, season, made-up label  | Fixed                                                           |

The home page now leads here too. One small new issue: on a 360px screen, "Extra point" touches the edge of its scoreboard box.

## 5. Merging

A trial merge of `63a06dd` into `d62ec2c` has no conflicts. The Clock commit (`b6190e6`) conflicts with `d62ec2c` in `sources.ts`.

## Not checked

- Real phones, Safari, and screen readers.
- I did not open the research sources again.
