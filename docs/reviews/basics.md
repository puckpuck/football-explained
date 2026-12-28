# Review: How the game works

Reviewed 28 December 2026 at commit `4711bf0`. Nothing was fixed. The Positions section was skipped, as asked.

**Verdict: good structure, and the drive's arithmetic is right. Fix the items below before a pull request.** Every down,
distance, ball position, and score follows from the play before it. The main problems are the overtime rule, unexplained
words and lines in the first section a new fan opens, and a phone button that covers the "Why?".

## Fix first, by harm to the reader

1. **On a small phone, the Next play button covers the lesson** (3.1).
2. **The blue and yellow lines are never explained in the drive** (2.1).
3. **The scoreboard shows the start of the play, but the ball and score show the end** (2.2).
4. **The overtime rule leaves out the most common way to win** (1.1).
5. **The kickoff lesson promises a reason and never gives it** (2.3).
6. **Words are used before they are explained** (2.4).
7. **The touchdown is labeled "+9" on a play from the 5** (1.2).
8. **Three "Why?" answers don't hold up** (1.4).

## How this was checked

- **Drive:** I followed all 15 steps by hand and on screen.
- **Lessons:** all seven against `docs/research/basics.md`. Overtime, touchbacks, missed field goals, tries, safeties, halftime, and
  kickoff alignment were also checked in the
  [2026 rulebook](https://static.www.nfl.com/image/upload/fl_attachment/league/tqivdkzt9mu6wdgsh1ku.pdf).
- **Pictures:** all 15 drive steps and all 14 lesson figures.
- **Behavior:** `pnpm verify` passes: 49 browser tests passed and 11 were skipped. I tested an emulated phone at 360 x 640.
- Items marked _(judgment)_ rest on general coaching knowledge.

## 1. Facts and football

1. **Overtime** (`lessons.ts:413`). "After both have had a chance, the next score wins" is true only if they are tied. If one
   team has more points after both have had the ball, it wins at once (16-1-3-b). Say: "If one team is ahead after both have had a
   chance, it wins. If they are tied, the next score wins."
2. **The touchdown gain** (`drive.ts:168`, 261). The band counts four yards of end zone, so a play from the 5 says "+9." The gain
   is 5. Stop the band and the number at the goal line.
3. **The extra point is kicked from the wrong place** (`drive.ts:179`, `lessons.ts:178-186`). The ball is **snapped** at the 15 and
   kicked seven or eight yards behind it. The field goal picture on the same page gets this right. Start the path there, and say
   that the ball is snapped from the 15.
4. **The "Why?" answers** _(judgment)_. Most are what a coach would think, including the fourth-down one. These three are not:
   - **First and goal** (147): a packed defense is a reason **not** to run, but the text uses it as the reason to run. Say that a
     run gains a few yards with little risk and leaves three more downs.
   - **Run to the outside** (93): one 17-yard catch doesn't explain why the run goes **outside**. Say that the last run went up
     the middle, so this one goes around the defenders gathered there.
   - **Second and 6** (59): "two more downs before a hard choice" counts the down being played. Say "If this misses, Blue still
     has third down."
5. **"That is why third down is the one to watch"** (72) doesn't follow from getting new downs. The reason is that a miss here would bring up
   fourth down.
6. **The drive names no source and doesn't say it is made up.** It states kickoff and try rules, but only a code comment says
   that the game isn't real. Add one line with both, including the 2026 season.

## 2. Reading it as the newest fan

1. **The lines have no key.** The blue line is where the play starts, and no page in this section says so. The drive calls the other one
   "the yellow line" in step 4 and "the line to gain" in the same step, without saying they are the same. Explain both at
   step 2, where they first appear.
2. **The scoreboard and picture disagree.** Step 2 says "Ball on Own 30" while the ball sits on the 34. At the touchdown it says
   "3rd & goal" with 6 points already on the board. Label the scoreboard "Before this play" and hold the points back, or show the play in two
   moments.
3. **"Why it looks strange" doesn't say why** (`lessons.ts:339-341`). The summary also promises "Why players stand so close together."
   The Formations page has the answer: nobody gets a long running start, which cuts high-speed collisions. Also say that those
   players can't move until the ball lands or is touched.
4. **Words used too early:**

   | Word                     | First used      | Explained                          |
   | ------------------------ | --------------- | ---------------------------------- |
   | First down (as a reward) | Drive, step 4   | Same step, but only as "new downs" |
   | Field goal               | Drive, step 9   | Scoring lesson                     |
   | Interception             | Drive, step 12  | Possession lesson                  |
   | "Respect the run"        | Drive, step 5   | Never                              |
   | "Everyone is covered"    | Drive, step 12  | Never                              |
   | Holder                   | Scoring lesson  | Never in this section              |
   | Downed, dead ball        | Kickoffs lesson | Never                              |

   A few extra words in place fix each one, such as "An interception, a pass caught by Gold."

5. **Midfield is drawn in yellow** (`lessons.ts:41`), the color of the line to gain. Use the plain line.
6. **The third downs picture hides its point** (`lessons.ts:127`). The text says the new line to gain is the 47, but the
   crop ends at 45 and shows only the old line.
7. **The home page skips this section.** It says the guide "goes past the basic rules," and its button is **Explore formations**.
   Point new fans here.
8. **Passes "to the sideline" and "to the corner" are drawn down the middle.** Move their ends, or add "drawn down the middle" to the note.

## 3. Phone and behavior

1. **Next play covers the text.** At 360 x 640 the button floats over the second line of the result and hides the "Why?" heading. A reader can
   tap through all 15 plays without seeing one reason. Shrink what sits above the text, or let the button follow it.
2. **Captions collide with lines.** "+17", "+19", "+3", and "Midfield" sit on top of the yellow or blue line. On a phone, the
   kickoff labels "Blue" and "Gold" nearly touch.
3. **What works:** swipes, arrow keys, and Next all step the drive. Steps don't fill up the Back button. Without
   JavaScript, every play shows its result and reason. No sideways scroll and no page errors.

## Not checked

- Real phones, Safari, and screen readers.
