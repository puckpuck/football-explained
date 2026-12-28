# Final check before the pull request

Reviewed 28 December 2026: commit `6f07e84`. Nothing was fixed.

**Verdict: ready after two small fixes.** All 18 earlier items are fixed. `pnpm verify` passes: 185 browser tests passed, and 57 were skipped.

## Must fix before the pull request

1. **The definition of a fumble is wrong** (`terms.ts`). It says "Losing hold of the ball while running with it." A quarterback who is
   hit while standing in the pocket fumbles too. The rulebook counts any loss of possession except a pass, a handoff, or a kick
   (3-2-5, 8-7-3). Use: "Losing hold of the ball after having control of it. Either team can recover it."
2. **In both pass interference drawings, the tight end seems to throw the ball** (`foulScenes.ts`). The dashed line starts beside Y at the
   bottom edge, and the quarterback is outside the picture. The line also doesn't point back to him. Start it at the bottom edge, on
   a line from the quarterback, and away from Y.

## Can wait

1. **Cover 1 on the Routes start page:** the line from M leaves the picture, because the running back is cut off. The text says that each line
   joins a defender to his receiver. Show the back, or remove that line.
2. **The Learn tab needs two taps** on a lesson that is scrolled down. The first tap only scrolls to the top. That is a common phone pattern,
   but a new reader can think that the tab is broken.
3. **Clock, at Gold's 4 with 0:07 left:** the only choice is a spike that takes 15 seconds, so the game is lost. Say so, or end the
   example there.
4. **Outside zone, stopped:** Mike passes through the right tackle on his way to the runner (0.4 yards apart).
5. **Eight of the ten runs** still use a 4-3 defense, and five use a fullback. The two most common ones are now right.

## 1. Earlier findings

| Finding                                                  | Status                                                             |
| -------------------------------------------------------- | ------------------------------------------------------------------ |
| App 1: coverages before Routes                           | Fixed: a part with three drawings on the Routes start page         |
| App 2: all sections from any page                        | Fixed: the Learn tab lists all eight                               |
| App 3: where the yards start                             | Fixed: a new part, and the four examples start with a run          |
| App 4: Mike, Will, and Sam                               | Fixed, with a test                                                 |
| App 5: one meaning for each color                        | Fixed: offense yellow, defense white, rushers orange in Formations |
| App 6: long Formations pages                             | Fixed: about 1.5 screens, from 5                                   |
| App 7: common runs                                       | Fixed for inside and outside zone                                  |
| App 8: blitz                                             | Fixed                                                              |
| App 9: missing terms                                     | Fixed, except the wording of fumble                                |
| App 10: Home                                             | Fixed: a moving play, and a link to Positions                      |
| Slot corner or nickel back                               | Fixed: "slot corner (nickel back)"                                 |
| First downs in the Penalties list                        | Fixed                                                              |
| Direction of the field                                   | Fixed: explained in Basics and Positions                           |
| Penalties: runs, search, illegal pass, block in the back | Fixed. The search finds all four fouls                             |
| Clock: "1st & goal"                                      | Fixed                                                              |

## 2. New drawings

- **Inside zone and outside zone:** right. Each blocker has a defender, no defender crosses the runner on the plays that work, and Mike
  makes the tackle on the plays that don't.
- **Cover 1, 2, and 3:** the deep defenders and the zones are right. See "Can wait" 1.
- **False start, offside, offensive holding, illegal contact, roughing the passer, and block in the back:** right. The ring is on the player who
  fouls, and the moment matches the rule.
- **Both kinds of pass interference:** the players are right. The ball's path is not. See "Must fix" 2.

## 3. Accept or decline

All eight results are right, and the advice is sound.

| Play                                  | Accept           | Decline             | Advice  |
| ------------------------------------- | ---------------- | ------------------- | ------- |
| 3rd & 8, own 40, offside, gain of 12  | 3rd & 3, own 45  | 1st & 10, Gold's 48 | Decline |
| 3rd & 10, own 45, holding, incomplete | 3rd & 20, own 35 | 4th & 10, own 45    | Decline |
| 2nd & 7, own 45, holding, gain of 15  | 2nd & 17, own 35 | 1st & 10, Gold's 40 | Accept  |
| 3rd & 10, own 48, holding, gain of 7  | 3rd & 20, own 38 | 4th & 3, Gold's 45  | Close   |

## 4. Added fouls and terms

- **Clipping (12-2-1), blindside block (12-2-7), block below the waist (12-2-4), and tripping (12-2-14):** the yards, the signals, and
  the return examples match the rulebook.
- **Terms:** ten of the eleven are right. Fumble is not.

## 5. Phone walk

Home, Learn, Routes, two route pages, the last route, Run game, and back, at 390px. The marked tab, the title, and the "Next" button always said
where I was and what comes next. The last page of Routes says "Next section: The run game." Four pages also fit at 360px. No errors.

Not checked: real phones, Safari, and screen readers.
