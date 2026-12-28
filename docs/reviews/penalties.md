# Review: Penalties, and the Clock and Plays fixes

Reviewed 28 December 2026: commit `44c6da3`, against the 2026 rulebook. Nothing was fixed.

**Verdict: fix one teaching gap before a pull request.** The yards, downs, and signals are right for all 34 fouls. What is
missing is where the yards are measured from. All nine Plays findings and all the Clock findings are fixed. One Clock fix caused a
small new error.

## Fix first, by harm to the reader

1. **On a run, a foul by the defense is added to the end of the run.** The pages show every foul from where the play started (1.1).
2. **Four fouls that fans hear on TV find nothing** in the search: tripping, clipping, a blindside block, and a low block (1.3).
3. **"1st & 10" at Gold's 4** in the Clock example. It must be "1st & goal" (3).
4. **Illegal forward pass** is measured from the wrong place for its most common case, and lacks its second signal (1.2, 2).
5. **Block in the back** shows an example that doesn't match its text (1.4).

## How this was checked

- I read the penalty line of each foul in the rulebook and compared the yards, the first down, and the lost down.
- I compared the 21 drawings with the rulebook's signal pages (73 to 78), side by side.
- I measured all run and coverage versions again with the site's own movement code, and viewed the pictures.
- A script listed all 53 paths through the Clock example.
- `pnpm verify` passes: 106 passed, 32 skipped.

## 1. Yards, downs, and enforcement

**The cost is right on all 34**, and so are the list of fouls without a first down (14-1-2), half the distance (14-2-1),
declining (14-1-1), offsetting (14-5-1), and 5 against 15.

1. **Where the yards start.** Face mask, horse-collar, hip-drop, and unnecessary roughness usually happen at the end of a run. On a run
   that ends past the line, the 15 yards are added where the run ended (14-3-5, 14-3-6, 14-4-2). So an 8-yard run with a face mask gains 23
   yards. The pages show 15 from the start, and nothing on the site explains it. A fan will see the ball in the "wrong" place on TV.
   Start those four examples with a run, and add a short part to "How penalties work": before the snap or on a pass, usually from
   where the play started; on a run, usually from where it ended.
   For the offense, holding past the line on a run is measured from the foul or the end of the run, whichever is worse for it.
2. **Illegal forward pass.** From past the line, the 5 yards count from where he threw (8-1-2, penalty a). The example counts from the
   start of the play, which is right only for a second pass. Add this to "Good to know."
3. **Missing fouls.** Tripping (12-2-14), clipping (12-2-1), a blindside block (12-2-7), and a block below the waist (12-2-4) cost 15 yards each.
   The search says "Nothing matches," so a fan can think that he misheard. Add them, or say that the list isn't complete.
   "Pick play" also finds nothing.
4. **Block in the back.** The page says that blockers on kick returns do it, but the example is 2nd & 7. On a return, the
   returning team then starts with 1st & 10 (14-1-2, Item 6). Change the example, or drop it.
5. **Smaller:** a horse-collar tackle is legal on a runner in the pocket (12-2-16). A lineman who
   keeps blocking a defender can legally go more than 1 yard downfield (8-3-1).

## 2. The 21 signals

**All 21 match the rulebook's descriptions.** Your two questions:

- **Running into the kicker:** the rulebook gives no signal of its own. Its signal 10 names only roughing the kicker. Showing none is right.
- **Block in the back:** the rulebook names no signal for it either. Showing none is right.

On both pages, say "The rulebook shows no signal for this foul," so that the gap doesn't look like a mistake.

To fix:

- **Illegal forward pass:** the rulebook adds the loss of down signal, both hands behind the head, "when appropriate" (signal 15).
  The page shows only the first. The research file left it out too.
- **Face mask:** the rulebook also shows it as the personal foul signal, then the grasp (signals 10 and 33). Optional.
- **The two wrist signals** (closed fist and open hand) look alike on a phone, because the open fingers are drawn over his face.
  Move that hand lower, in front of the chest, as the rulebook does.

## 3. Clock findings

| Finding                              | Status                                                        |
| ------------------------------------ | ------------------------------------------------------------- |
| Forced kick after two passes         | Fixed: three passes, and the page says why it stops           |
| A touchdown wins                     | Fixed                                                         |
| "One good way"                       | Fixed: a 34-yard try with 0:03 left                           |
| "Every pass is caught"               | Fixed: it is in the opening                                   |
| Results don't compare                | Fixed: waiting after one pass says there was time for another |
| Time after the kick                  | Fixed                                                         |
| Going for it, kneeling, and overtime | Fixed                                                         |
| Scoreboard off screen                | Fixed in the code: each choice scrolls to the top             |

**New:** the third pass can reach Gold's 4. The scoreboard then says "1st & 10," and the yellow line is drawn inside the end zone
(`downText` and `lineToGain` in `endgame.ts`). To see it: middle, timeout, middle, hurry, middle.
Every sum on the 53 paths is still right.

## 4. Plays findings

| Finding                         | Status                                                                     |
| ------------------------------- | -------------------------------------------------------------------------- |
| 1 RPO handoff                   | Fixed: the center blocks Mike, and nobody is within 1.9 yards but blockers |
| 2 Runner through a linebacker   | Fixed: at least 1.3 yards from any defender on every run that works        |
| 3 Trap                          | Fixed: the tackle comes across the line and the guard hits him             |
| 4 2-man rushers                 | Fixed: the ends stay in the backfield                                      |
| 5 Completed "takes away" passes | Fixed: broken up, or not thrown                                            |
| 6 Simulated pressure            | Fixed: new wording, a weak version, and a "general knowledge" label        |
| 7 Cover 2 weakness              | Fixed: the safeties stay 9.5 yards wide, and only Y is open                |
| 8 Impossible paths              | Fixed for the sweep, power, and counter                                    |
| 9 Play under the tab bar        | Fixed: Play ends at 583px, and the tab bar starts at 600px                 |

## Not checked

- Real phones, Safari, and screen readers.
- Tappable terms and next-lesson links, as you asked.
