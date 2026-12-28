# Team and player data

Source: [nflverse-data](https://github.com/nflverse/nflverse-data), open NFL data published as CSV files.
Checked on 28 December 2026.

| Release              | Gives us                                                              | 2026 season                 |
| -------------------- | --------------------------------------------------------------------- | --------------------------- |
| `players`, `rosters` | Name, position, team, number, college, draft                          | Yes                         |
| `stats_player`       | Season stats, such as interceptions                                   | Yes                         |
| `snap_counts`        | How much each player plays                                            | Yes                         |
| `pbp`                | Every play, including pass rate over expected                         | Yes                         |
| `ftn_charting`       | Motion, play-action, screens, box count, blitzers                     | Yes                         |
| `pbp_participation`  | Personnel group, formation, coverage, route, and who was on the field | Not yet. 2025 is the newest |

## What a test run showed

- Kerby Joseph is listed as a safety for Detroit, with 21 interceptions from 2022 to 2026, playoffs included.
- In 2025 he was on the field for 337 plays. On plays with a coverage listed, Cover 1 and Cover 3 were the most common.
- Detroit used 12 personnel on 25.1% of plays in 2025. The league used it on 24.0%.

These are checks that the data works, not published facts. Recompute them in the data job.

## Limits to respect

- **Personnel, coverage, and routes lag a season.** Label them with their season. Never show 2025 tendencies
  as current.
- **Coverage is what the team called while the player was on the field.** It does not say what his own job was.
- **Route data covers the targeted receiver only**, so describe routes as "routes he was thrown to on".
- **"Safety" is not split into free and strong** in these files. Say "safety" unless another source confirms it.
- **Style labels, such as "West Coast offense", are judgments.** Show the numbers behind a label, or cite a source.
- PFF's percentages on the Formations page differ from ours because each source charts plays differently.

## License

nflverse data is mostly CC BY 4.0. FTN charting data is CC BY-SA 4.0 and must be credited as
"FTN Data via nflverse". Confirm which license covers `pbp_participation` before publishing from it.
