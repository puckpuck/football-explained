# Review: Routes and passing concepts, and the Positions fixes

Reviewed 28 December 2026 at commit `a7a17de`. Nothing was fixed.

**Verdict: the ten concepts are sound football, and nine of them show why the receiver comes open. Fix the boot, the
screen, and the nine single-route pages before a pull request.** Almost all Positions findings are fixed.

## Fix first, by harm to the reader

1. **Several single-route pages show a covered receiver** while the text says why the route works (1.1).
2. **The boot throws to a receiver who is not behind the defender it names** (1.2).
3. **The defensive tackles freeze in the backfield** on the screen and the boot (1.3).
4. **The concept pages never name the defense, and the letters X, H, and NB are not explained** (2.1, 2.2).
5. **The two routes that matter look the same as the other three** (2.3).
6. **On a phone, the choices are below the picture and the Play button** (3.1).

## How this was checked

- **Drawings:** I viewed all 9 routes and all 20 concept versions at the moment of the catch. A script measured the distance from
  the target to the nearest defender, using the site's own movement code.
- **Text:** against `docs/research/routes.md`. The paths and depths match it. Items marked _(judgment)_ rest on general
  coaching knowledge.
- **Behavior:** `pnpm verify` passes: 53 browser tests passed and 11 were skipped. I tested an emulated phone at 360 x 640
  and 740 x 360.

## 1. Football

1. **Single routes show tight coverage** (`routes.ts:178-208`). Distance to the nickel back at the catch:

   | Route | Yards | What the page says                               |
   | ----- | ----- | ------------------------------------------------ |
   | Slant | 0.3   | He catches the ball "between defenders"          |
   | Post  | 0.3   | "It works best when no safety is there" (one is) |
   | Go    | 1.2   | "It can score at once"                           |
   | Dig   | 1.7   | It attacks "the space behind the linebackers"    |

   The nickel back hides the receiver on the slant and the post. The test that checks for an open receiver skips these
   pages. Let the defender trail each break by two or three yards. The other four receivers also stand still
   for the whole play, and Mike runs into the right guard to cover a back who never moves. Give everyone a simple path, or draw
   only the receiver and his defender.

2. **The boot's first version** (`routes.ts:717`, 730). The text says that X is open "behind" the strong safety. At the catch X is
   in the middle of the field, 18 yards from him. The quarterback also throws back across his body, and the ball
   passes half a yard from Mike. Throw later, when X has crossed to the right and is above the strong safety. Then let Z's deep
   route hold the right cornerback.
3. **The screen and the boot, checked by eye.**
   - **Screen:** the end, the back, and the three linemen are right. But both defensive tackles stop two yards into the
     backfield with nobody blocking them, because `motion.ts:137` assumes a blocker. The page tells readers that the
     rush "gets to the quarterback too easily." Let them run on toward him.
   - **Boot:** the line blocks left, but both tackles go straight through it and stop. They should move left with the
     fake and stay in front of their blockers. The right end holding his ground is correct.

4. **Second reads** _(judgment)_. All ten pairs make sense, apart from the boot throw above. Throwing at the back's feet on a covered
   screen is what a quarterback is taught.
5. **"How the defense answers"** _(judgment)_. All ten hold up. One wording fix for stick: in the Cover 3 shown, the deep receiver goes
   to a cornerback, not "to a safety."

## 2. Does a beginner see why he comes open?

| Concept        | Verdict | Why                                                                |
| -------------- | ------- | ------------------------------------------------------------------ |
| Slant-flat     | Yes     | One defender, two routes, and he picks one                         |
| Stick          | Yes     | Same idea on the other side                                        |
| Curl-flat      | Yes     | The curl opens when he widens                                      |
| Smash          | Yes     | The clearest one: the cornerback goes up or back                   |
| Mesh           | Yes     | The detour is visible                                              |
| Four verticals | Mostly  | Add the count: Cover 3 has three deep defenders for four receivers |
| Flood          | Yes     | Three depths, and he can take only one                             |
| Dagger         | Yes     | The safety leaves, and X arrives                                   |
| Boot           | No      | See 1.2                                                            |
| Screen         | Mostly  | The blockers are clear, but the rush is not (1.3)                  |

1. **The page doesn't name the defense in the picture.** "Meant to beat: Cover 2 and Cover 4" doesn't say which one is shown. Add
   "Shown against Cover 2" with a link to that page.
2. **The letters are not explained.** The summary says "the outside receiver" and the choice says "Throw it to X." Players can't
   be selected here, though they can in Positions. Use the same popup, or write "X, the outside receiver."
3. **All five routes are bold yellow.** Draw the two that conflict the defender in bold, and the rest thin.
4. **The caption conflicts with the picture.** It says yellow is the offense, but the defender to watch has a yellow ring.

## 3. Phone and behavior

1. **The choices sit under the player.** At 360 x 640, **Play** is at 488px and the choices start at 600px, under the tab bar. A reader must scroll
   down to choose, then up to watch. Put short choice buttons above the field.
2. **"3 Comeback" is cut off** at the left edge of the route tree on a phone, so its number is missing. The word
   "Scrimmage" is also crossed by the flat route.
3. **Routes has no tab** on a phone, and no tab is highlighted while you are there.
4. **What works:** the slider, both versions in the address, the reduced-motion ending, and the page without JavaScript.

## 4. Positions findings

| Finding                                      | Status                                                                                              |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 1.1 Pass protection                          | Fixed                                                                                               |
| 1.2 Quarterback through the back             | Fixed                                                                                               |
| 1.3 Labels                                   | Fixed                                                                                               |
| 1.4 Edge rusher through U                    | Fixed on the run. On the pass, his line still clips U, because U's route is not drawn               |
| 1.5 to 1.11 Other drawings                   | Fixed                                                                                               |
| 2.1 to 2.6 Text                              | Fixed                                                                                               |
| 3 Judgment calls and plan order              | Fixed                                                                                               |
| 4.1 Line play on a phone, 4.2 taps, 4.5 Back | Fixed                                                                                               |
| 4.3 Cover 3 summary, 4.4 Terms, 4.6 cards    | Open: the Cover 3 summary starts at 720px, Terms has no page, and the guard summary starts at 723px |
| 4.7 Sideways                                 | Open: at 740 x 360 the field starts at 154px and ends at 384px, below the screen                    |

## 5. Merging

**This commit conflicts with How the game works (`4711bf0`).** Both add a different `packages/content/src/lessons.ts`. `export.ts`, `view.ts`,
`view.test.ts`, and `phone.spec.ts` conflict too. I tried the merge, then undid it, and reviewed this commit alone.

## Not checked

- Real phones, Safari, and screen readers.
- The line rules text without JavaScript, which was open in the last review.
- I compared the text with the research file and did not open its sources again.
