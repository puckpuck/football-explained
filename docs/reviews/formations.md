# Review: Formations section

Reviewed 28 December 2026 at commit `42abba3`. Nothing was fixed.

**Verdict: do not treat this section as finished.** Most of the text holds up, including the 2026 kickoff changes and
every PFF number. The problems to fix first are three special teams diagrams that show illegal alignments, a few
wrong rule claims, and default matchups that leave a receiver uncovered.

Line numbers without a file name refer to `src/data/formations.ts`.

## How this was checked

- **Rules:** against the [2026 NFL rulebook](https://static.www.nfl.com/image/upload/fl_attachment/league/tqivdkzt9mu6wdgsh1ku.pdf).
  It can be downloaded, so add it to `sources.ts`. Rule numbers below, such as 7-5-1, come from it.
- **Diagrams:** I viewed all 50 with their default opponent. A script checked every offense and defense pairing for
  receivers with no defender near them.
- **Football judgment:** items marked _(judgment)_ rest on general coaching knowledge, not on a source.

## 1. Wrong facts and illegal diagrams

1. **The hands team is lined up illegally** (1018-1020). The rules allow eight or nine players in the 15 yards behind
   the receiving team's restraining line (6-1-6-h). By the diagram's own yard lines, ten are clearly inside it.
   The returner stands on its back edge.
2. **Punt rushers line up over the snapper** (1064, 1083). A defender within a yard of the line must have his whole body
   outside the snapper's shoulder pads (9-1-3, Item 1). The inside rushers at ±1.2 and ±1.1 overlap the snapper's
   marker. The field goal block diagram gets this right at ±1.9.
3. **"Running into the kicker ... can give the ball back" names the wrong foul** (1091). Running into the kicker costs
   five yards, with no automatic first down. Roughing the kicker costs 15 yards and gives an automatic first down
   (12-2-12). The five-yard foul keeps the drive alive only when five yards are enough.
4. **The eligible receiver definition is wrong for a quarterback under center** (`src/data/terms.ts:17`). It says
   everyone behind the line can catch a pass. A quarterback under center can't, unless he first moves to a legal spot
   and sets (8-1-6-d). Players also need an eligible number or must report (8-1-5).
5. **The line popup gives the wrong reason for the sixth lineman** (`src/lib/lineRules.ts:32`). It says "X and J are the
   ends, so they are eligible." J is eligible because he is on the end **and** reported (8-1-5-b). The field goal and
   punt popups skip the number rule too (`lineRules.ts:31`).
6. **The hands team's stated weakness is misleading** (1026). It warns of a longer kick over the front row. If an onside
   kick goes untouched past the 15-yard zone, the receiving team gets the ball and the kicking team is penalized 15
   yards (6-1-6-k). Only a kick that lands behind the front row but inside the zone is a threat.
7. **The punt protector is in the wrong place in the text** (1050). He is not "a few yards in front of the punter." He
   stands [about five yards behind the line](https://scoutingacademy.com/itp-glossary-spread-punt-formation/), and the
   punter is 14 or 15 yards back, so they are about ten yards apart.
8. **"Hitting the snapper while his head is down is a penalty" is too broad** (1139). The snapper is a defenseless player
   until he can defend himself. That bans hits to the head or neck, leading with the helmet, and launching (12-2-9). It
   does not ban all contact.
9. **"All five eligible players line up as receivers" is wrong for Empty** (550). The shotgun quarterback is also
   eligible. Say "all five backs, tight ends, and receivers."
10. **The defensive end note is wrong for three-man fronts** (1172). It says he keeps runs from getting outside. On the
    3-4, 3-3-5, and Penny pages the ends stand inside, and the 3-4 text gives the edge to the outside linebackers.
    _(judgment)_

## 2. Diagrams a coach would reject

The main cause: each defense is one fixed drawing, and it does not adjust to the offense across from it.

| Page                       | Opponent shown                 | Problem                                                                                     |
| -------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------- |
| Trips                      | Nickel 4-2-5 (default)         | Slot receiver H is uncovered. The nickel back is alone on the far side.                     |
| Bunch                      | Nickel 4-2-5 (default)         | Same problem. The right cornerback also stands five yards outside the bunch.                |
| 13 personnel, 22 personnel | 4-3 under (default), Bear, 3-4 | The right cornerback covers nobody. There is no receiver on his side.                       |
| Bear                       | 22 personnel (default)         | Same idle cornerback.                                                                       |
| Wildcat                    | 4-3 under (default), Bear      | A cornerback covers the quarterback and X is open. The text says to ignore the quarterback. |
| Stack                      | Dime (default)                 | Both cornerbacks stand four yards outside the stacks.                                       |
| 22 personnel               | Goal line                      | X is split wide with nobody near him.                                                       |
| Singleback                 | 4-3 over                       | The slot receiver is uncovered.                                                             |
| Big nickel                 | 11 personnel                   | The third safety is by the tight end, and the slot receiver is uncovered.                   |
| Empty, Mug                 | Nickel 4-2-5, Empty            | Slot receiver H is uncovered.                                                               |

Trips is the worst case. Its own text (485) says the slot corner moves toward the three receivers, and the picture shows
the opposite. Suggested approach: let a matchup override defender positions, and add a test that each split receiver has a
defender near him.

Other diagram problems:

- **Rush arrows are mostly hidden.** Field draws them under the players and ends them inside the line
  (`src/components/Field.tsx:83-86`, 270). The hint promises that arrows show where defenders go.
- **4-3 over does not show its own clue** (643). The text says one tackle has more space beside him. In the drawing the
  gaps are 4.0, 3.9, and 3.9. The real clue is that one tackle is next to the center and the other is between the guard
  and tackle on the tight end's side.
- **Tampa 2 crosses the linebackers** (110-118). Will runs behind Mike to the far hook zone. Start him on that side, or
  have Mike start left of him. _(judgment)_
- **Nickel 2-4-5 leaves both gaps beside the center open** (772-777), with the inside linebackers directly behind the
  tackles. Move one tackle next to the center. _(judgment)_
- **Onside kick players stand behind the 35** (1000). Their front foot must be on it (6-1-6-c).
- **Depth is not to scale on kicks.** The punter is drawn eight yards back beside a line that marks five, but the text
  says 15. The kickoff squeezes 25 yards into less space than the 20-yard landing zone. Say so on those pages.

## 3. Smaller fact and wording problems

- **Kickoff return** (975, 985): nine blockers and five on the 35 is one legal setup, not the only one. At least nine
  must be in the zone, and with more than nine, six must be on the 35 (6-1-3-b).
- **Kickoff touchbacks** (968, 990): add that a kick that lands in the landing zone, then is downed in the end zone, comes
  out to the 20 (6-1-5). That is why kickers aim there.
- **Kickoff timing** (965): overtime also starts with a kickoff.
- **Field goal block** (1136): the limit of six per side covers players **on the line** (9-1-3, Item 2).
- **Nickel 2-4-5** (784): "the nose tackle leaves" is too definite. One lineman leaves, and teams differ on which.
- **Goal line** (745): "each gap is filled right away" oversells it. Six linemen face eight gaps against two tight ends.
- **22 personnel** (326): it reaches "four blockers" by counting the split receiver.
- **Free safety** (1184): "the deepest defender" does not match the two-deep pages, where both safeties are level.
- **Repeated names:** "Ace" is an alias for both 12 personnel (247) and Singleback (377). "Pro" is an alias for both 21
  personnel (308) and Split backs (453). Explain the overlap or drop one.

## 4. Sources

- **There is no research file for this section.** `docs/research/` holds only its README, but `CLAUDE.md` requires one.
- Wikipedia is the source for the seven-player rule. Use the rulebook (7-5-1).
- These claims need a source or softer wording: the tush push converts "at a high rate" (599), onside kicks "rarely" work
  (1005), and 11 personnel is what defenses practice against most (239).
- "Nickel is used on more plays than base" (758) is true for 2025, but does not name the season.
- The PFF percentages sit in `src/components/FormationReference.astro:6-14`. Project rules put data in `src/data/`.

## 5. Teaching

- **Never defined:** jam (528), seam (187), set the edge (694, 1178), run fits (385), red zone (261, 506), down linemen
  (811), and "respect the run" (275). The Terms list is at the bottom of the page, and nothing in the text links to it.
- **Same letter, different job:** S is a slot receiver, a strongside linebacker, or a safety. H is a slot receiver or a
  holder. Spell these out in the legend.
- **Stack never explains its key rule.** The line popup says nothing about H and S, because `lineRules.ts:36-37` skips
  players at the same width as the end. They are off the line so that X and Z stay the ends.
- **Cover 0** (64) credits six rushers against "five linemen and a back." That is six against six. Say that one missed
  block, or a back who leaves on a route, frees a rusher.

## 6. Behavior

`pnpm verify` passes: 15 browser tests passed and one was skipped by design. At 360px and 1440px, in both themes, the 11
personnel page had no sideways scroll and no console errors.

- **Players are hard to tap on a phone.** At 360px a marker is 18px wide and its label is about 9px. The target in
  `architecture.md` is 44px. Neighboring linemen are also about 18px apart, so larger hit areas alone won't fix it.
- **The popup is hard to use by keyboard.** Focus stays on the player when it opens, and the next Tab goes to another
  player. **Close** comes after every remaining player. Escape works.
- **Arrow keys change the formation while a player has focus**, which drops the reader's place.
- **Without JavaScript, position notes and line rules are missing** from the page, but the hint still says to select a player.

## 7. Architecture: search, AI answers, and React Native

Nothing here forces a rewrite if it is settled during the foundation work. The first three block later features.

1. **Terms and positions have no permanent ids. Blocks search and AI.** Terms are plain pairs with no id, and `View` has
   no kind for them, so "What is play-action?" has nowhere to go. Position notes are keyed by label and side, such as
   `LB:S`. Give both ids, and add a `term` view when search needs it.
2. **Players have no ids. Blocks reliable highlighting.** `highlight?: string[]` does not say what the strings are. Labels
   repeat (two DTs, two CBs, two RBs in Wildcat), and array positions break when someone reorders a list.
3. **Facts carry no source or season. Blocks trustworthy AI answers.** "Since 2026" lives inside sentences, so an AI
   answer can't cite a source or tell that a rule is out of date. Add sources and season to the content schema.
4. **The shape list is underspecified for React Native.** Today's drawing depends on CSS variables, CSS classes, CSS
   transitions, and an SVG marker for arrowheads. State that shapes carry a color role, text size, stable id, spoken
   label, and tap area. Each app supplies its own colors and motion.
5. **Football rules depend on drawing sizes.** `onLine` works out who is on the line from the marker radius
   (`lineRules.ts:11`), so a new marker size could change the rule result. Store "on the line" as content, and let `field`
   place the marker.
6. **URLs depend on Astro.** `src/lib/url.ts` reads `import.meta.env`, which `packages/content` can't use. The shared
   function should return a path without the site prefix, and `apps/web` should add it.
7. **The opponent is not in the address.** `View` includes `opponentId`, but the site drops it on reload. Decide its URL
   form before ids become permanent.

Also, the plan and the site disagree on topic order. `docs/plan.md` puts Positions first, and `src/data/topics.ts` puts
How the game works first.

## Not checked

- The Cover 6 side (quarters toward the tight end) and the "Penny" name. My searches found no source for either.
- Historical claims, such as Miami 2008, Seattle's 4-3 under, and Mike Zimmer's Mug. They match general knowledge, but I
  did not look for sources.
- Real phones, Safari, and screen readers.
