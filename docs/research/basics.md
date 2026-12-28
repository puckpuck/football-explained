# How the game works

Research for the basics topic. Season: **2026** for every rule. Sources checked 28 December 2026.

A tag such as [11-1] is a rule number in the [2026 NFL Official Playing Rules (PDF)](https://static.www.nfl.com/image/upload/fl_attachment/league/tqivdkzt9mu6wdgsh1ku.pdf).
Text with no tag is **general football knowledge**.

## What the reader must understand, in order

1. Two teams of 11 try to move one ball toward the other team's end zone.
2. The field is 100 yards between goal lines, with a 10-yard end zone at each end.
3. The team with the ball gets four tries (downs) to gain 10 yards. Success earns four new ones.
4. There are four ways to score: touchdown, field goal, safety, and the try after a touchdown.
5. On fourth down the offense chooses: go for it, punt, or kick a field goal.
6. The ball changes sides after a score, a punt, a turnover, a missed field goal, or a failed fourth down.
7. A drive is one team's turn with the ball.
8. The clock and timeouts change what teams choose late in each half.

## The field

| Fact                                                                                                                                                                 | Source                |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| The field is 360 feet long (120 yards, with both end zones) and 160 feet (53 1/3 yards) wide. Each end zone is 10 yards deep.                                        | [1-1-1]               |
| Yard lines are marked every 5 yards, with short marks every yard. Numbers mark every 10 yards.                                                                       | [1-2-1, 1-2-2, 1-2-4] |
| **Hash marks** (inbounds lines) are 70 feet 9 inches from each sideline. A play starts on or between them.                                                           | [1-2-2]               |
| The goal posts stand on the end lines. The crossbar is 10 feet high and 18 feet 6 inches wide. The uprights rise 35 feet above it.                                   | [1-3]                 |
| The yard numbers count up from each goal line to 50 at midfield. "Own 30" is 30 yards from the goal a team defends. "Their 30" is 30 yards from the goal it attacks. | General               |

## Downs and possession

| Fact                                                                                                                                     | Source         |
| ---------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| A series is four downs. The offense must reach the **line to gain**, 10 yards ahead of where the series began, to keep the ball.         | [3-8-2, 3-8-3] |
| If the goal line is closer than 10 yards, the goal line is the line to gain ("first and goal").                                          | [3-8-3]        |
| A penalty can cancel a down, so it does not always count.                                                                                | [3-8-4]        |
| The ball changes teams on an interception, a recovered fumble, a caught or recovered kick, a failed fourth down, or a missed field goal. | [3-35-3]       |
| An incomplete forward pass costs a down, and the ball goes back to where the play started.                                               | [8-1-4]        |

**Down and distance.** "3rd and 7" means third down, seven yards to go. The yellow line on TV marks the line to
gain. It is a TV graphic, not on the field.

## Scoring

| Score                                   | Points | How                                                                                             | Source           |
| --------------------------------------- | ------ | ----------------------------------------------------------------------------------------------- | ---------------- |
| Touchdown                               | 6      | Get the ball to the opponent's goal line in possession, or catch or recover it there.           | [11-1-2, 11-2-1] |
| Try: kick (extra point)                 | 1      | Snapped from the 15-yard line.                                                                  | [11-3-1, 11-3-2] |
| Try: run or pass (two-point conversion) | 2      | Snapped from the 2-yard line.                                                                   | [11-3-1, 11-3-2] |
| Field goal                              | 3      | Kick from scrimmage (or after a fair catch) over the crossbar and between the uprights.         | [11-4-1]         |
| Safety                                  | 2      | Usually the offense is stopped with the ball in its own end zone. The points go to the defense. | [11-5-1]         |

After a safety, the team that gave it up kicks the ball away from its own 20 [11-5-2]. The team that scored two
points gets the ball too, so a safety is worth more than it looks (general).

**Missed field goal:** the other team gets the ball where the kick was made, or at its own 20 if the kick was
made closer to the goal than that [11-4-2].

## The phases of a drive

1. **Start: a kickoff.** A game, a second half, and play after most scores start with one.
   - The kicker kicks from his own 35. His ten teammates line up at the receiving team's 40 [6-1-2].
   - The receiving team's **setup zone** is between its 35 and 30. The **landing zone** runs from its 20 to the goal line [6-1-2].
   - A kick that lands in the landing zone, then is downed in the end zone, gives the ball at the 20. A kick that reaches the end zone in the air and is downed there gives it at the 35 [6-1-5].
   - A team may declare an onside kick (a short kick it tries to recover) at any time [6-1-6].
2. **First and 10.** Both teams send in players. The offense usually huddles for the call.
3. **Moving the ball.** The offense has 40 seconds from the end of the last play to snap, or 25 after many stoppages [4-6-1, 4-6-2].
4. **Third down: the key down.** The distance decides what both sides expect. Short favors a run, long forces a pass (general).
5. **Fourth down: the choice.** Go for it, **punt** (kick the ball far to the other team), or try a field goal. Field goal distance is about the yard line plus 17 or 18 yards (general; `formations.ts` already says this).
6. **The red zone:** inside the opponent's 20. The field is short, so routes and gaps get crowded (general).
7. **Goal line.** Heavy players, one or two yards to get.
8. **End of the drive:** score, punt, turnover, failed fourth down, missed kick, or the half ends.

**Field position** is why punting makes sense: the other team must travel farther to score (general).

A **touchback** is when the ball is dead behind a goal line after the other team sent it there. It then comes out
to the 20 in most cases, and to the 20 or 35 after a kickoff [11-6, 6-1-5].

## Game clock

| Fact                                                                                                                                                                                              | Source         |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| Four 15-minute quarters. Halftime is 13 minutes.                                                                                                                                                  | [4-1-1, 4-1-3] |
| Each team gets three timeouts per half.                                                                                                                                                           | [4-5-1]        |
| There is an automatic timeout at two minutes left in each half (the two-minute warning).                                                                                                          | [3-41]         |
| Teams change ends after the first and third quarters. Down, distance, and relative field position stay the same.                                                                                  | [4-2-3]        |
| Coin toss: the winner chooses to receive or kick, or which goal to defend, or defers the choice to the second half.                                                                               | [4-2-2]        |
| Regular season overtime is one 10-minute period. Both teams get a chance with the ball, except when the first kicking team scores a safety. After that, the next score wins. It can end in a tie. | [16-1-3]       |
| Playoff overtime uses 15-minute periods until someone wins, with the same chance for both teams.                                                                                                  | [16-1-4]       |

## Terms

| Term              | One-sentence definition                                                   |
| ----------------- | ------------------------------------------------------------------------- |
| Snap              | The quick backward pass from the center that starts a play.               |
| Line of scrimmage | The line where the ball is spotted before a play.                         |
| Down              | One play, or one of the four tries in a series.                           |
| Line to gain      | The spot the offense must reach for a new first down.                     |
| Drive             | All the plays in one team's turn with the ball.                           |
| End zone          | The 10-yard area past each goal line.                                     |
| Turnover          | Losing the ball by fumble or interception.                                |
| Turnover on downs | Failing on fourth down, which gives the other team the ball there.        |
| Punt              | A kick from the hands that gives the ball to the other team farther away. |
| Field position    | Where on the field a drive starts or stands.                              |
| Red zone          | The area inside the opponent's 20-yard line.                              |
| Touchback         | A dead ball behind the goal line that comes back out to a set yard line.  |
| Fair catch        | A returner's arm signal that he will catch the kick and not run.          |

## What to draw

The `Field.tsx` diagrams show a slice of the field. This topic needs a **whole field** view, so extend it.

1. **Whole field:** goal lines, end zones, 10-yard numbers, hash marks, goal posts. Label "own" and "their".
2. **Downs:** ball at own 25, line to gain at own 35. Three plays: gain 4 (2nd and 6), gain 3 (3rd and 3), gain 5 (1st and 10, both lines move).
3. **Scoring:** one small diagram each for touchdown (runner crosses the goal line), field goal (ball over the bar), safety (runner tackled in his end zone), and the two try spots (2 and 15).
4. **A drive:** a strip from own 30 to a score, with each play as an arrow labeled by down and distance.
5. **Fourth down:** ball at three spots (own 30, midfield, their 25) with the usual choice. Label it as usual practice, not a rule.

## Open questions

- **Penalties** are left for their own topic.
- **Late-half timing** (when the clock stops, the 10-second runoff) is left for the clock topic.
- **Fourth-down choices** vary by coach and have shifted toward going for it in recent seasons (general). No rate is given here. Source one before stating it.
