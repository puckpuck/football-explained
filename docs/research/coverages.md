# Coverages and blitzes

Research for the coverages topic. Season: 2026. Sources checked 28 December 2026. These are strategy terms, not
rules, and teams use them in different ways.

A tag such as [Zone] points to the source list at the end. Text with no tag is **general football knowledge**.

## What the reader must understand, in order

1. **Coverage** is how the defense guards against the pass.
2. In **man coverage** a defender follows one receiver. In **zone coverage** he guards an area.
3. Most coverage names are "Cover" plus the number of deep defenders [Zone].
4. Every extra rusher is one fewer defender in coverage.
5. Every coverage leaves something open.
6. The number and depth of the safeties is the first clue before the snap.
7. Defenses often show one look and switch at the snap (**disguise**) [C3].
8. A **blitz** sends five or more rushers [Blitz].

## The coverages

"CB" is cornerback, "NB" the nickel back, "FS" free safety, "SS" strong safety. All assume four rushers unless
noted.

| Coverage | Deep                                                                                | Short                                                           | How to spot it before the snap                                            | Weak where                                                                 |
| -------- | ----------------------------------------------------------------------------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Cover 0  | Nobody                                                                              | Every receiver has a man; the rest rush [Zone]                  | No safety deep; extra players near the line                               | Any lost matchup can score                                                 |
| Cover 1  | FS in the middle [Zone]                                                             | Man on each receiver, plus one free helper                      | One safety in the deep middle, cornerbacks close                          | Two deep routes at once; crossing routes [Zone]                            |
| Cover 2  | Each safety has half [Zone]                                                         | Five zones: two CBs in the flats, NB and two linebackers inside | Two safeties deep and wide, cornerbacks close                             | Deep middle; the sideline hole between CB and safety [Zone]                |
| Tampa 2  | Two safeties plus the middle linebacker in the deep middle [Tampa]                  | Four zones                                                      | Looks like Cover 2; the middle linebacker runs back after the snap        | Between the outside linebackers and CBs; runs up the middle [Tampa]        |
| Cover 3  | Both CBs and the FS take thirds [C3]                                                | Four zones: two curl-flat, two hook [C3]                        | One deep safety, CBs 7 to 8 yards off, or close and then backing out [C3] | Flats and seams; four verticals [Zone][C3]                                 |
| Cover 4  | Both CBs and both safeties take quarters [C4]                                       | Three zones [C4]                                                | CBs 7 to 8 yards off, safeties 10 to 12 [C4]                              | Flats; play action; three short routes [C4]                                |
| Cover 6  | Quarters toward the offense's strength, half the field on the other side [FDPB][MQ] | Four zones                                                      | One CB close (half side), one off (quarters side)                         | Short outside on the quarters side; between CB and safety on the half side |
| 2-man    | Each safety has half                                                                | Man under [Zone]                                                | Two deep safeties, cornerbacks tight and watching the receiver            | Quarterback runs; deep middle                                              |

**Cover 6 side.** The usual version puts quarters on the passing strength (often the tight end or three-receiver
side, or the wide side in college) and Cover 2 on the other [FDPB][MQ]. A reversed version exists, often called
**Cover 8** [MQ]. So say "usually", not "always". This settles the open question for `cover-6`: the diagram, with
quarters on the Y and Z side, is correct.

**Cover 3 is often disguised.** Teams start with two deep safeties and roll one down at the snap [C3].

**Pattern matching.** Many modern zones turn into man once receivers declare their routes [C3][C4]. Tell the reader
that the line between man and zone is blurry.

**Man or zone clues (general, none certain).** A defender who runs across with a man in motion suggests man.
Defenders facing their receiver suggest man. Defenders looking at the quarterback suggest zone.

## Blitzes

| Kind               | What it is                                                                       |
| ------------------ | -------------------------------------------------------------------------------- |
| Blitz              | Five or more rushers [Blitz]                                                     |
| Man blitz          | A blitz with man coverage behind it, most often with one deep safety [Blitz]     |
| Zone blitz         | Five or more rush while a lineman may drop into coverage, with zones behind [ZB] |
| Cover 0 blitz      | Six or more rush and nobody is deep                                              |
| Simulated pressure | Looks like a blitz, but only four rush, and they are not the expected four       |

**How to spot one:** defenders walk up into gaps, safeties creep forward, a cornerback looks in. All can be a bluff.

**How the offense answers:** a fast throw (slant), a screen, extra blockers, or an empty spot behind the blitzer.

## Check of the coverage entries in `src/data/formations.ts`

**Wrong**

1. `cover-0`, `why`: "Six rushers against five linemen and a back put the quarterback under pressure at once." Five
   linemen and a back are six blockers, so six rushers are not automatically free. In the diagram, M also has the
   RB. Suggested: "Six rush. If the back leaves to catch a pass, or one blocker misses, a rusher comes free."

**Too definite**

2. `cover-1`, `spot`: "cornerbacks follow receivers who move before the snap." Teams differ. Suggested: "One safety
   is in the deep middle. A defender who runs across with a man in motion is a clue for man coverage."
3. `cover-6`, `aka` or `sum`: say quarters is **usually** toward the offense's strength [FDPB][MQ].

**Could add**

4. `tampa-2`, `risk`: runs up the middle and the space between outside linebacker and cornerback [Tampa].

**No source found**

5. `2-man`, `aka`: "Also called Cover 5". This is common usage, but no page I opened says it. Keep it as general
   knowledge, or drop it.

**No problems found:** the deep and short assignments in all eight diagrams match the table above.

## Terms

| Term                        | One-sentence definition                                      |
| --------------------------- | ------------------------------------------------------------ |
| Man coverage                | Each defender follows one receiver.                          |
| Zone coverage               | Each defender guards an area.                                |
| Deep third / quarter / half | The share of the deep field one defender guards.             |
| Flat                        | The short area near the sideline.                            |
| Hook or curl zone           | A short area where receivers like to stop and turn around.   |
| Press                       | A cornerback lines up right in front of the receiver.        |
| Off coverage                | A cornerback lines up several yards back.                    |
| Disguise                    | Showing one coverage and playing another.                    |
| Blitz                       | A rush by five or more.                                      |
| Zone blitz                  | A blitz with zones behind it, often with a lineman dropping. |

## What to draw

1. A man versus zone pair with the same offense running one receiver in motion.
2. Each coverage with its deep shares shaded, then its weak spot highlighted with the route that attacks it. The
   paths are in `routes.md`.
3. Cover 3 starting from a two-safety look and rotating at the snap.
4. One man blitz and one zone blitz with the dropping lineman marked.

## Open questions

- **"Cover 5"** has no source here.
- **Weak spots** come from a mix of Wikipedia and one analyst's articles from 2014. They describe the basic versions.
- **Current usage rates** by coverage were not researched.

## Sources

| Tag   | Source                                                                                                                                                       |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Zone  | [Wikipedia: Zone defense](https://en.wikipedia.org/wiki/Cover_3)                                                                                             |
| C3    | [Bleacher Report: Cover 3, by Matt Bowen (2014)](https://bleacherreport.com/articles/2047445-nfl-101-introducing-the-basics-of-cover-3)                      |
| C4    | [Bleacher Report: Cover 4, by Matt Bowen (2014)](https://bleacherreport.com/articles/2094989-nfl-101-introducing-the-basics-of-cover-4)                      |
| Tampa | [Wikipedia: Tampa 2](https://en.wikipedia.org/wiki/Tampa_2)                                                                                                  |
| Blitz | [Wikipedia: Blitz](<https://en.wikipedia.org/wiki/Blitz_(gridiron_football)>)                                                                                |
| ZB    | [Wikipedia: Zone blitz](https://en.wikipedia.org/wiki/Zone_blitz)                                                                                            |
| FDPB  | [FirstDown PlayBook: quarters and quarter-quarter-half](https://firstdown.playbooktech.com/coaches-community/fdpb-quarters-coverage-vs-quarter-quarter-half) |
| MQ    | [MatchQuarters: Cover 6 and Cover 8](https://www.matchquarters.com/p/what-is-cover-6-vs-cover-8-nfl-defense-explained-vic-fangio)                            |
