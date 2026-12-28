# Team and player pages

Research for the open questions in `docs/data.md`. Sources and files checked **28 December 2026**. Numbers below
come from a one-off test on downloaded nflverse CSV files. **Recompute them in the data job** before publishing.

2025 means the full 2025 regular season. 2026 means the 2026 regular season **through week 16**.

## What the reader must understand, in order

1. A team or player description should come from something counted.
2. "A lot" only means something next to the league average.
3. Every number needs a season.
4. Some data arrives a year late.
5. A position label from a depth chart says where a player is listed, not what he does on each play.

## License and credit

| File                                                                       | License                            | Credit line                     | Source |
| -------------------------------------------------------------------------- | ---------------------------------- | ------------------------------- | ------ |
| `pbp_participation`, 2023 and later                                        | **CC BY-SA 4.0**                   | "FTN Data via nflverse"         | [Part] |
| `pbp_participation`, 2022 and earlier                                      | CC BY-SA 4.0                       | "NFL NextGenStats via nflverse" | [Part] |
| `ftn_charting`                                                             | CC BY-SA 4.0                       | "FTN Data via nflverse"         | [FTN]  |
| `pbp`, `players`, `rosters`, `depth_charts`, `snap_counts`, `stats_player` | CC BY 4.0 (the repository license) | "Data from nflverse, CC BY 4.0" | [Lic]  |

- **Share alike:** a table or text built by adapting the CC BY-SA files may have to be shared under the same
  license. Keep those numbers in their own data file with the license marked. This is not legal advice.
- CC BY also asks you to say when you changed the data, so write "calculated by Football Explained".
- I did not check whether `snap_counts` or `depth_charts` carry extra terms from where nflverse collects them.

## Free or strong safety, slot or outside corner

**Use `depth_charts`.** It is current for 2026: the newest load is 27 December 2026, and all 32 teams list FS,
SS, NB, LCB, and RCB. It is timestamped (`dt`), not marked by week [Sched].

| Depth chart code | Say                           |
| ---------------- | ----------------------------- |
| `FS`             | free safety                   |
| `SS`             | strong safety                 |
| `NB`             | slot (nickel) corner          |
| `LCB`, `RCB`     | outside corner, left or right |

Rules for the data job:

- Take rows with the newest `dt`. Show "listed as" and the date.
- A player can appear twice (Brian Branch is NB 1 and SS 2). Use the best `pos_rank`, and keep both.
- A listing is not an alignment. No free file I checked says where a player lined up on a play.
  `defense_positions` in participation showed FS for every one of Joseph's 337 plays, so it looks like a fixed
  label (my inference).
- `rosters` also has `depth_chart_position`, which is a good second check.
- nflverse says the depth chart source changed after 2024. The page I opened does not name the new one. The file
  has ESPN player ids.

## Measures that can support a description

A simple rule for all of them: **use a phrase only when the team is at least one standard deviation from that
season's league average** (about 4 to 7 teams on each side). Compute it per season, because the average moves.
Require at least 8 games. Always show the number, the average, and the rank.

| Phrase                             | Measure                                           | File          | 2025 average / spread | 2026 average / spread | Say it when                      |
| ---------------------------------- | ------------------------------------------------- | ------------- | --------------------- | --------------------- | -------------------------------- |
| pass heavy / run heavy             | Mean pass rate over expected (`pass_oe`)          | `pbp`         | -1.2 / 3.7            | -1.6 / 3.8            | 4 points above / below average   |
| under center a lot / shotgun heavy | Share of plays with `qb_location` U               | `ftn`         | 33.7 / 11.2           | 37.5 / 8.6            | 10 above / below                 |
| uses motion a lot                  | `is_motion`                                       | `ftn`         | 55.1 / 7.5            | 58.4 / 6.9            | 7 above                          |
| leans on play action               | `is_play_action`, share of dropbacks              | `ftn`         | 23.2 / 4.1            | 22.8 / 4.6            | 4.5 above                        |
| blitzes often / rarely             | Five or more rushers, share of opponent dropbacks | `ftn`         | 26.7 / 5.7            | 31.2 / 8.5            | 6 (2025), 8 (2026) above / below |
| uses a lot of 12 and 13 personnel  | 1 back with 2 or 3 tight ends                     | participation | 29.5 / 11.7           | not available         | 11 above                         |
| plays a lot of man                 | `defense_man_zone_type`                           | participation | 30.8 / 7.5            | not available         | 8 above                          |
| stays in base often                | Fewer than 5 defensive backs                      | participation | 31.0 / 12.3           | not available         | 12 above                         |

- **Blitz:** use `n_pass_rushers >= 5`, which matches the site's definition. Do not use `n_blitzers`: it seems to
  count differently in 2025 and 2026 (my reading of the two files).
- **Include** pass and run plays in the regular season, without two-point tries.
- These thresholds are **my suggestion**, not a standard.

## Style labels

| Label                         | Meaning                                                 | Traits our data can show                                              | Cannot show                                                 |
| ----------------------------- | ------------------------------------------------------- | --------------------------------------------------------------------- | ----------------------------------------------------------- |
| West Coast                    | Bill Walsh's timing-based, short and wide passing [WCO] | Short air yards (`pbp`); time to throw (participation, one year late) | Timing and route rules. The name is also used loosely [WCO] |
| Air Coryell                   | Deep, vertical passing [Coryell]                        | Deep throw rate (`air_yards`)                                         | The system's numbering and calls                            |
| Spread                        | Receivers spread wide, often shotgun (general)          | Shotgun rate; personnel (late)                                        | Receiver width                                              |
| Wide zone ("Shanahan" family) | Outside zone runs plus play action (general)            | Play action, under center                                             | **Run blocking scheme: no file has it**                     |

**Who can be cited:** the head coach or coordinator in his own words, on the team site or in a named news report,
with a date. Next best is a named reporter who says it about this season. Never give a team a label from our
numbers alone, and never carry a label over a coordinator change. A coach's "tree" is history, not proof of what
he calls now.

## Test case: Detroit and Kerby Joseph

### Kerby Joseph

| We could state                                                                                                                                        | File                          | Season               |
| ----------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- | -------------------- |
| Safety for the Lions, number 31, from Illinois                                                                                                        | `rosters`, `players`          | 2026                 |
| Listed as the starting free safety                                                                                                                    | `depth_charts` (FS, rank 1)   | 27 Dec 2026          |
| Drafted 2022, round 3, pick 97                                                                                                                        | `players`                     | 2022                 |
| 21 interceptions in the regular season: 4, 4, 9, 3, 1                                                                                                 | `stats_player`                | 2022 to 2026         |
| 1 interception, 2 passes defended, 15 solo tackles in 5 games; 279 defensive snaps                                                                    | `stats_player`, `snap_counts` | 2026 through week 16 |
| 3 interceptions in 6 games                                                                                                                            | `stats_player`                | 2025                 |
| While he was on the field, the most common listed coverages were Cover 1 (57 plays) and Cover 3 (53), of 197 pass or run plays with a coverage listed | participation                 | 2025                 |

**Don't state:** why he missed games (I did not research it); that he "plays center field" or any job from
coverage counts; a league ranking for interceptions (not computed). His playoff games show no interceptions, so
"21" is the same with or without them.

### Detroit Lions

| We could state                                  | Value                        | Average, rank of 32 | File          | Season   |
| ----------------------------------------------- | ---------------------------- | ------------------- | ------------- | -------- |
| Under center more than any other team           | 55.2%                        | 37.5%, 1st          | `ftn`         | 2026     |
| Leans on play action                            | 30.2% of dropbacks           | 22.8%, 3rd          | `ftn`         | 2026     |
| Rarely uses run-pass options                    | 1.6%                         | 5.6%, 31st          | `ftn`         | 2026     |
| Balanced between pass and run                   | -0.4 pass rate over expected | -1.6, 13th          | `pbp`         | 2026     |
| Average amount of five-man rushes               | 27.6%                        | 31.2%, 22nd         | `ftn`         | 2026     |
| Stayed in base defense more than any other team | 65.8%                        | 31.0%, 1st          | participation | **2025** |
| Played a lot of man coverage                    | 40.6% of dropbacks           | 30.8%, 4th          | participation | **2025** |
| Used 12 personnel about as much as average      | 25.2%                        | 24.4%, 16th         | participation | **2025** |

- **Coordinator change:** Drew Petzing became the offensive coordinator for 2026 [Petzing]. Say nothing about
  the 2026 offense from 2025 numbers. He has said personnel choices are not set by what he did before, so don't
  call Detroit a 13 personnel team.
- I did not check for a defensive coordinator change. Check before showing 2025 defense numbers.

## Terms

| Term                    | One-sentence definition                                                        |
| ----------------------- | ------------------------------------------------------------------------------ |
| Pass rate over expected | How much more a team passes than an average team would in the same situations. |
| Standard deviation      | A measure of how far teams usually are from the average.                       |
| Dropback                | A play where the quarterback sets up to pass, including sacks and scrambles.   |
| Depth chart             | A team's ranked list of players at each position.                              |
| Personnel               | The mix of backs, tight ends, and receivers on the field.                      |

## What to draw

1. A bar for each measure: the team, the league average, and the rank.
2. A field with the player's listed spot highlighted, labeled "listed as".
3. A season tag on every block, stronger for numbers that are a year old.

## Open questions

- **Share-alike** reach for our derived tables needs the owner's call.
- **Depth chart origin** and terms after 2024.
- **Thresholds** were tested on two seasons only.
- **2026 personnel and coverage** arrive after the playoffs [Sched].

## Sources

| Tag     | Source                                                                                                                      |
| ------- | --------------------------------------------------------------------------------------------------------------------------- |
| Part    | [nflreadr: load_participation](https://nflreadr.nflverse.com/reference/load_participation.html)                             |
| FTN     | [nflreadr: load_ftn_charting](https://nflreadr.nflverse.com/reference/load_ftn_charting.html)                               |
| Lic     | [nflverse-data license](https://github.com/nflverse/nflverse-data/blob/master/LICENSE.md)                                   |
| Sched   | [nflreadr: data schedule](https://nflreadr.nflverse.com/articles/nflverse_data_schedule.html)                               |
| WCO     | [Wikipedia: West Coast offense](https://en.wikipedia.org/wiki/West_Coast_offense)                                           |
| Coryell | [Wikipedia: Air Coryell](https://en.wikipedia.org/wiki/Air_Coryell)                                                         |
| Petzing | [Yahoo Sports: Petzing details his offense](https://sports.yahoo.com/articles/lions-oc-drew-petzing-details-155823940.html) |

Data files: [nflverse-data releases](https://github.com/nflverse/nflverse-data/releases).
