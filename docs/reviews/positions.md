# Review: Positions section, Formations fixes, and the phone version

Reviewed 28 December 2026 at commit `56d55f5`. Nothing was fixed.

**Verdict: the text is close, but the drawings are not ready.** The position text matches the research file, with a few
corrections below. Several example plays contradict their own text, and the pass play shows it most. All but one of the
Formations fact and rule fixes hold. The three judgment calls are acceptable.

## Fix first, by harm to the reader

1. **The pass play shows blockers missing the rushers they are meant to stop** (1.1).
2. **The quarterback drops back through the running back** on nine pages and the start screen (1.2).
3. **Position pages don't say that the paths are examples, or what yellow and white mean** (1.3).
4. **The line rules popup no longer says that covering the end is illegal** (2.1).
5. **Line play can't be read on a phone** (4.1).
6. **The 3-4, fullback, and linebacker plays have players running through each other** (1.4 to 1.6).
7. **The receiver text disagrees with its own picture** (2.2, 2.3).

## How this was checked

- **Text:** every position page against `docs/research/positions.md`. I checked the rule claims in question against the
  [2026 rulebook](https://static.www.nfl.com/image/upload/fl_attachment/league/tqivdkzt9mu6wdgsh1ku.pdf).
- **Drawings:** I viewed every look on all 25 position pages, both plays on the start screen, and 24 formation pages or
  matchups. Items marked _(judgment)_ rest on general coaching knowledge, not on a source.
- **Behavior:** `pnpm verify` passes: 41 browser tests passed and 11 were skipped. I also tested an emulated phone at
  360 x 640 and 390 x 844.

## 1. Drawings a coach would reject

Line numbers refer to `packages/content/src/plays.ts`.

1. **Pass protection leaves both tackles free** (81-85, 111-112). The guards step outward, and the center steps right. The
   left defensive tackle runs between the left guard and the center. The right one passes inside the right guard. Both
   go toward the quarterback unblocked. The guard page says he "stops the defensive tackles." End each block in the
   rusher's path: the left guard and center on the left tackle, and the right guard on the right tackle.
2. **The quarterback drops through the running back** (90, 160, 200). He starts under center and ends at 8.2 yards or
   deeper, but the back stands at 7.4. This affects the pass look for quarterback, running back, tight end, wide
   receiver, both tackle and end pages on defense, edge rusher, nose tackle, and fullback. On the fullback page he
   passes through two players. Use a shotgun formation for the pass plays.
3. **No label on the position pages.** The only caveat ("The plays are examples, and the distances are not exact") is at
   the bottom of the start screen. The 25 pages have none, and most readers from search land there. They also don't
   explain the arrows. On the start screen yellow means offense, but on a position page it means this player, and white
   can be a teammate or an opponent. Put one line under each diagram. For example: "One example play. Yellow is this
   player, and white is someone he works with or against. Distances are not exact." The kickoff looks also need the "not to scale"
   note that the kickoff formation has.
4. **The left edge rusher runs through the second tight end** in both 3-4 plays (185-188, 207-210). U stands still and
   doesn't block him. Use an offense with one tight end, or give U a block. The run text also says "He sets the edge",
   but the left arrow chases from behind. The defensive end page explains this difference, so copy that sentence.
5. **The fullback blocks nobody** (135-143). His path ends short of Sam, and the runner then goes straight through Sam.
   The text says he "blocks the first defender he meets." End his path at Sam.
6. **Sam runs into his own defensive end** (230). The text says he takes on a block, but no blocker is there. Send him
   outside the end or show who blocks him.
7. **The nose tackle doesn't hold his ground** (180). His arrow ends in the backfield, between two blockers. Stop it at
   the line.
8. **The center and his man pass each other** (39, 58). On the run, the center blocks left while that tackle slides right
   across his face. The page says this block frees the left guard. End both paths together.
9. **The guard's pull is too deep and crosses the quarterback** (33-38, 43). He runs behind the quarterback, through the
   handoff. A pulling guard stays tight to the line. A shotgun formation also makes room for this. _(judgment)_
10. **The slot corner backs away from the slot receiver** (120), while the text says "He covers the slot." The drop is
    sound in this zone coverage, but the page has to say so: "Here he guards a short area." _(judgment)_
11. **The jammer page doesn't show the gunners' paths** (`positions.ts:680`), so the jammers appear to run at nobody. They
    also stop while the gunner runs on, but the text says he stays between the gunner and the returner.

**What holds up:** the run is a recognizable power play. The right guard and tackle double-team, the tight end blocks the
end, and the guard leads onto Mike. The pass coverage is sound quarters. The gunner and returner paths make sense, as
do the linebacker drops with Sam on the tight end.

## 2. Text corrections

1. **A covered end is an illegal formation** (`lineRules.ts:49`). The popup now says only that he "couldn't catch a pass."
   Eligible receivers must be on both ends, and everyone between them must be ineligible (7-5-1-b). The penalty is five
   yards. The first version had this right, so this is a step back. Say both.
2. **"X is usually alone on one side"** (`positions.ts:272`), but the diagram puts the slot receiver on his side and
   leaves Z as the only wide receiver on the other. Add "In this diagram, the slot receiver is on his side."
3. **"Three different depths"** (`positions.ts:265`). X stops at 9.8 yards, Z at 11, and the slot at 2.8. That is two
   depths. Change the text, or run X deeper.
4. **The contact rule reads backwards** (`positions.ts:275`). It can mean that contact is allowed only while the passer is
   in the pocket. Say: "While the passer is in the pocket, a defender can't start contact more than five yards past the
   line" (8-4-3).
5. **The snapper reason has no source** (`positions.ts:614`). Rule 9-1-3 does not say "because his head is down." Drop it.
6. **The kicker rule is incomplete** (`positions.ts:549`). The ball must touch the ground or a player **in the landing zone
   or the end zone** (6-1-3-a-4).

The helmet speaker claims are fine. Rule 5-3-3 allows one player per side, and the research file supports Mike "usually"
wearing it.

## 3. Formations fixes

**Confirmed fixed:** the ten fact and rule findings, apart from the step back in 2.1. Every matchup in the old table now has a
defender near each split receiver, and a test guards it. Also fixed: hands team count, punt rushers, onside line,
rush arrows, 4-3 over clue, 2-4-5 front, kick scale notes, seasons, term definitions, ids, sources, popup keyboard
order, and arrow keys on a focused player.

**Still open:** without JavaScript, the page has no line rules text. The letter meanings are there now. Also, `docs/plan.md` still puts
Positions first, while `topics.ts` puts How the game works first.

**The three judgment calls** _(judgment)_:

| Call                       | Verdict    | Reason                                                                                                                                                                                                                                                          |
| -------------------------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tampa 2, Mike left of Will | Acceptable | With the nickel back over the slot, Will takes the other short middle area. But Will is then on the tight end's side, and the linebacker page says he plays away from it. Add one sentence: in nickel, the two linebackers divide the field, not the tight end. |
| Trips against Cover 3      | Acceptable | Four defenders are on the three-receiver side, and Will takes the short area on the lone receiver's side. His nine-yard run is long but normal.                                                                                                                 |
| Bunch against Cover 4      | Acceptable | Three defenders sit over the bunch. The strong safety's arrow leads away from it, because the zones are fixed spots. Say in the text that defenders move toward receivers in their area.                                                                        |

## 4. Phone version

It feels like an app in Formations: the tab bar, sticky title, bottom sheet, and swipes work. There was no sideways
scroll and there were no page errors at either size. These things get in the way of learning, worst first:

1. **The middle of the line can't be read.** At 360px a player is 18px wide and his label is under 8px. The arrows for the nose
   tackle, center, guard, and defensive tackle on a run are a few pixels long and overlap. Crop the field to the area
   around the ball for those pages. That needs a view box per play in `packages/field`, which now has one (`SNAP_VIEW`).
2. **The same tap does different things.** In Formations a player opens a sheet. In Positions he opens another page at
   once, so a missed 18px target loses the reader's place. No position page says that players can be tapped. Use the
   same sheet, with its "More about this position" link.
3. **The lesson starts below the screen.** At 360 x 640, a formation has 273px of controls above the field, and its summary
   starts at 680px. On Cover 3 the legend and a 134px hint come first. Put the summary directly under the field, and
   shorten the hint.
4. **Terms are a long way from the words they explain.** The Terms tab leaves Positions, opens Formations far down the page,
   and highlights the Formations tab. Give Terms its own page, or open a definition in the sheet.
5. **Positions loads a new page for each swipe or arrow.** Four taps on Next add four steps to Back. Formations switches in
   place.
6. **Run and pass cards push the lesson down.** On the guard page the summary starts at 649px. A two-button switch above the
   field, like the one on the start screen, would keep the choice and the picture together.
7. **Sideways, the field doesn't fit.** At 740 x 360 the headers and tab bar hide the offense.

## Not checked

- Real phones, Safari, and screen readers. Phone results come from an emulated Pixel 7 in Chromium.
- I did not open the Wikipedia pages behind the job descriptions again. I compared the text with the research file.
