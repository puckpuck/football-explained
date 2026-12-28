# Routes and passing concepts

Research for the routes topic. Season: 2026. Sources checked 28 December 2026. These are strategy terms, not
rules, and every team draws them a little differently.

A tag such as [Smash] points to the source list at the end. Text with no tag is **general football knowledge**.

## What the reader must understand, in order

1. A **route** is the path a receiver runs to get open.
2. Routes are short, middle, or deep, and they break toward the middle (inside) or the sideline (outside).
3. The **route tree** gives the basic routes numbers [Tree].
4. The quarterback throws on timing: the ball often leaves before the receiver turns.
5. A **concept** is two or more routes that work together to put one defender in a bind.
6. A **high-low** puts one route in front of a defender and one behind him.
7. Some concepts beat man coverage with traffic. Others beat zone by attacking space.
8. **Play action** and **screens** use the defense's own effort against it.

## The route tree

This is the numbering in [Tree]. Other systems number routes differently [Wiki], so show the names first and the
numbers second. Depths are typical, not fixed.

| No. | Route          | Path                                                     | Depth                     |
| --- | -------------- | -------------------------------------------------------- | ------------------------- |
| 1   | Flat           | Quickly out to the sideline [Tree]                       | 1 to 3 yards              |
| 2   | Slant          | A few steps up, then a 45 degree cut inside [Tree][Wiki] | Short                     |
| 3   | Comeback       | Up, then back down toward the sideline [Tree]            | Breaks at 12 to 15 [Tree] |
| 4   | Curl (hook)    | Up, then back toward the quarterback [Tree]              | Breaks at 12 to 15 [Tree] |
| 5   | Out            | Up, then a square cut to the sideline [Tree]             | Breaks at 12 to 15 [Tree] |
| 6   | Dig (in)       | Up, then a square cut to the middle [Tree]               | Breaks at 12 to 15 [Tree] |
| 7   | Corner         | Up, then angled to the deep sideline [Tree][Wiki]        | Breaks at 10 or deeper    |
| 8   | Post           | Up, then angled toward the goal posts [Tree][Wiki]       | Breaks at 10 to 20 [Wiki] |
| 9   | Go (fly, fade) | Straight up the field [Tree]                             | Deep                      |

**Other names used on TV:** **hitch** (a short curl), **drag** or **shallow cross** (short, across the middle),
**seam** (straight up between defenders [Wiki]), **wheel** (out, then up the sideline [Wiki]), **swing** (a back
arcing out of the backfield [Wiki]), **stick** (about 5 yards, then settle or break out [Stick]).

For the tree page, draw all nine from one receiver at x = -16.5. Mirror them for a receiver on the right.

## How to read the paths

- Coordinates match `src/data/formations.ts`: x is sideways from the ball, positive to the right. y is depth,
  and the line of scrimmage is y = 0. One unit is about one yard of depth.
- Each path is a list of **offsets from the player's starting spot**, visited in order. Add each offset to the start.
- Starting spots come from `11-personnel` (shotgun). The boot uses `singleback` (quarterback under center).
- Run all players at the same speed from the snap. A shorter path simply ends sooner.
- The drawn field is narrower than a real one, so sideline routes are squeezed. Keep the shapes, not the widths.
- The paths are **teaching drawings built for this site** from the route depths above. No source gives these
  coordinates.

## The concepts

### Slant-flat (`slant-flat`)

- **How it works:** Read the flat defender. If he runs to the flat, throw the slant. If he sits inside, throw the flat.
- **Meant to beat:** One deep safety: Cover 1 or Cover 3 [SF][Combos]. The flat defender cannot cover both.

| Player | Starts at (x, y) | Route                 | Path: offsets from the start (dx, dy) |
| ------ | ---------------- | --------------------- | ------------------------------------- |
| X      | (-16.5, -1.7)    | Slant                 | (0, 4.2) → (5, 9.2)                   |
| H      | (-10, -2.9)      | Flat                  | (-2, 3.9) → (-8.5, 4.9)               |
| Z      | (16.5, -2.9)     | Slant                 | (0, 5.4) → (-5, 10.4)                 |
| Y      | (5.85, -1.7)     | Flat                  | (3.15, 2.7) → (12.65, 4.2)            |
| RB     | (2.3, -5.4)      | Check over the middle | (-1.3, 4.4) → (-2.3, 9.4)             |

### Stick (`stick`)

- **How it works:** Read the flat defender on the right. Flat covered: throw the stick. Stick covered: throw the flat.
- **Meant to beat:** Underneath zones [Stick]. Against man, Y breaks outside instead of sitting [Stick].

| Player | Starts at (x, y) | Route          | Path: offsets from the start (dx, dy)  |
| ------ | ---------------- | -------------- | -------------------------------------- |
| Z      | (16.5, -2.9)     | Go (clear-out) | (1, 8.9) → (1, 22.9)                   |
| Y      | (5.85, -1.7)     | Stick          | (0, 7.7) → (1.65, 6.7)                 |
| RB     | (2.3, -5.4)      | Flat           | (4.7, 2.4) → (10.7, 5.9) → (16.2, 7.4) |
| X      | (-16.5, -1.7)    | Slant          | (0, 4.2) → (5, 9.2)                    |
| H      | (-10, -2.9)      | Hitch          | (0, 8.9) → (0, 7.9)                    |

### Curl-flat (`curl-flat`)

- **How it works:** Read the flat defender. He widens: throw the curl behind him. He drops: throw the flat.
- **Meant to beat:** Cover 3 (the flats are its weak spot [Klatt]). General for the read itself.

| Player | Starts at (x, y) | Route                 | Path: offsets from the start (dx, dy) |
| ------ | ---------------- | --------------------- | ------------------------------------- |
| X      | (-16.5, -1.7)    | Curl                  | (0, 14.7) → (1.5, 12.7)               |
| H      | (-10, -2.9)      | Flat                  | (-2, 4.4) → (-8.5, 5.9)               |
| Z      | (16.5, -2.9)     | Curl                  | (0, 15.9) → (-1.5, 13.9)              |
| Y      | (5.85, -1.7)     | Flat                  | (3.15, 3.2) → (12.65, 4.7)            |
| RB     | (2.3, -5.4)      | Check over the middle | (-1.3, 4.4) → (-2.3, 9.4)             |

### Smash (`smash`)

- **How it works:** Read the cornerback. He sinks: throw the hitch. He jumps the hitch: throw the corner behind him [Smash].
- **Meant to beat:** Cover 2 and Cover 4 [Smash].

| Player | Starts at (x, y) | Route                 | Path: offsets from the start (dx, dy) |
| ------ | ---------------- | --------------------- | ------------------------------------- |
| X      | (-16.5, -1.7)    | Hitch                 | (0, 7.7) → (0.5, 6.7)                 |
| H      | (-10, -2.9)      | Corner                | (0, 12.9) → (-7.5, 19.9)              |
| Z      | (16.5, -2.9)     | Hitch                 | (0, 8.9) → (-0.5, 7.9)                |
| Y      | (5.85, -1.7)     | Corner                | (0.15, 11.7) → (9.15, 19.7)           |
| RB     | (2.3, -5.4)      | Check over the middle | (-1.3, 4.4) → (-2.3, 9.4)             |

### Mesh (`mesh`)

- **How it works:** The two crossers pass close to each other. Throw to the one whose defender gets caught in the traffic.
- **Meant to beat:** Man coverage first. Also stresses zone [Mesh].

| Player | Starts at (x, y) | Route                                            | Path: offsets from the start (dx, dy)                       |
| ------ | ---------------- | ------------------------------------------------ | ----------------------------------------------------------- |
| H      | (-10, -2.9)      | Shallow cross, left to right (the upper crosser) | (4, 6.9) → (10, 8.4) → (18, 8.4) → (27, 8.9)                |
| Y      | (5.85, -1.7)     | Shallow cross, right to left (the lower crosser) | (-2.85, 4.7) → (-5.85, 5.7) → (-13.85, 6.2) → (-22.85, 6.7) |
| Z      | (16.5, -2.9)     | Sit over the middle                              | (0, 8.9) → (-6.5, 12.9) → (-13.5, 12.4)                     |
| X      | (-16.5, -1.7)    | Corner                                           | (0, 12.7) → (-2, 19.7)                                      |
| RB     | (2.3, -5.4)      | Check, then flat right                           | (1.7, 1.4) → (7.7, 4.4) → (13.7, 6.4)                       |

### Four verticals (`four-verticals`)

- **How it works:** Read the safeties. One deep safety: he cannot cover both seams, so throw away from him.
- **Meant to beat:** Cover 3, Cover 1, and two-deep coverage such as Cover 2 [Verts][Zone].

| Player | Starts at (x, y) | Route                                                    | Path: offsets from the start (dx, dy) |
| ------ | ---------------- | -------------------------------------------------------- | ------------------------------------- |
| X      | (-16.5, -1.7)    | Go                                                       | (-1, 7.7) → (-1, 23.7)                |
| H      | (-10, -2.9)      | Seam                                                     | (3, 8.9) → (4, 24.9)                  |
| Y      | (5.85, -1.7)     | Seam (bends to a post against two deep safeties [Verts]) | (0.65, 7.7) → (0.15, 23.7)            |
| Z      | (16.5, -2.9)     | Go                                                       | (1, 8.9) → (1, 24.9)                  |
| RB     | (2.3, -5.4)      | Check down                                               | (0.7, 4.4) → (-1.3, 9.4)              |

### Flood (sail) (`flood`)

- **How it works:** Three routes to the right at three depths. Read the flat defender: low, middle, or deep.
- **Meant to beat:** Zone, especially with three deep defenders: a high-low on the flat defender [Flood]. General for Cover 3.

| Player | Starts at (x, y) | Route           | Path: offsets from the start (dx, dy)       |
| ------ | ---------------- | --------------- | ------------------------------------------- |
| Z      | (16.5, -2.9)     | Go (clear-out)  | (1.5, 8.9) → (1.5, 24.9)                    |
| Y      | (5.85, -1.7)     | Sail (deep out) | (1.15, 10.7) → (4.15, 13.7) → (12.15, 13.7) |
| RB     | (2.3, -5.4)      | Flat            | (5.7, 2.4) → (10.7, 5.9) → (16.2, 8.4)      |
| X      | (-16.5, -1.7)    | Post            | (0, 12.7) → (6.5, 19.7)                     |
| H      | (-10, -2.9)      | Hitch           | (0, 8.9) → (0, 7.9)                         |

### Dagger (`dagger`)

- **How it works:** H runs up the middle to pull the safety. X comes in behind him.
- **Meant to beat:** Cover 2, Cover 1, and Cover 3 [Combos].

| Player | Starts at (x, y) | Route                  | Path: offsets from the start (dx, dy) |
| ------ | ---------------- | ---------------------- | ------------------------------------- |
| H      | (-10, -2.9)      | Seam (clear-out)       | (2, 10.9) → (4, 24.9)                 |
| X      | (-16.5, -1.7)    | Dig                    | (0, 15.7) → (13.5, 15.7)              |
| Y      | (5.85, -1.7)     | Shallow drag           | (-1.85, 3.7) → (-13.85, 4.7)          |
| Z      | (16.5, -2.9)     | Comeback               | (0, 17.9) → (1.5, 14.9)               |
| RB     | (2.3, -5.4)      | Check, then flat right | (1.7, 1.4) → (7.7, 4.4) → (13.7, 6.4) |

### Play action: boot (`play-action-boot`)

- **How it works:** Fake a run to the left, then the quarterback rolls right. Read short to deep: flat, deep cross, comeback.
- **Meant to beat:** Defenses that rush up to stop the run [PA]. The fake holds linebackers while routes get behind them.

| Player | Starts at (x, y) | Route                  | Path: offsets from the start (dx, dy)     |
| ------ | ---------------- | ---------------------- | ----------------------------------------- |
| QB     | (0, -3)          | Fake left, roll right  | (-0.8, -2.5) → (3, -5) → (9, -4)          |
| RB     | (0, -7.4)        | Run fake left          | (-1.5, 2.4) → (-4, 5.9) → (-6, 8.4)       |
| Y      | (5.85, -1.7)     | Delay, then flat right | (-0.85, 1.2) → (3.15, 3.2) → (12.15, 4.7) |
| X      | (-16.5, -1.7)    | Deep cross             | (0, 6.7) → (10.5, 14.7) → (26.5, 17.7)    |
| Z      | (16.5, -2.9)     | Comeback               | (0.5, 17.9) → (2, 14.9)                   |
| H      | (-10, -2.9)      | Post                   | (0, 12.9) → (6, 20.9)                     |

### Running back screen (`rb-screen`)

- **How it works:** Let the rush come, then throw short to the back behind three linemen.
- **Meant to beat:** Hard pass rushes and blitzes [Screen].

| Player | Starts at (x, y) | Route                     | Path: offsets from the start (dx, dy) |
| ------ | ---------------- | ------------------------- | ------------------------------------- |
| QB     | (0, -5.4)        | Drop deep, throw late     | (0, -3.6)                             |
| RB     | (2.3, -5.4)      | Wait, then slip out right | (1.7, 0.9) → (7.7, 2.4)               |
| Z      | (16.5, -2.9)     | Go (clear-out)            | (1, 8.9) → (1, 20.9)                  |
| Y      | (5.85, -1.7)     | Go (clear-out)            | (2.15, 7.7) → (3.15, 19.7)            |
| X      | (-16.5, -1.7)    | Go (clear-out)            | (-1, 7.7) → (-1, 19.7)                |
| H      | (-10, -2.9)      | Hitch                     | (0, 8.9) → (0, 7.9)                   |

## Same data as JSON

```json
[
  {
    "id": "slant-flat",
    "start": {
      "X": [-16.5, -1.7],
      "H": [-10, -2.9],
      "Z": [16.5, -2.9],
      "Y": [5.85, -1.7],
      "RB": [2.3, -5.4]
    },
    "paths": {
      "X": [
        [0, 4.2],
        [5, 9.2]
      ],
      "H": [
        [-2, 3.9],
        [-8.5, 4.9]
      ],
      "Z": [
        [0, 5.4],
        [-5, 10.4]
      ],
      "Y": [
        [3.15, 2.7],
        [12.65, 4.2]
      ],
      "RB": [
        [-1.3, 4.4],
        [-2.3, 9.4]
      ]
    }
  },
  {
    "id": "stick",
    "start": {
      "Z": [16.5, -2.9],
      "Y": [5.85, -1.7],
      "RB": [2.3, -5.4],
      "X": [-16.5, -1.7],
      "H": [-10, -2.9]
    },
    "paths": {
      "Z": [
        [1, 8.9],
        [1, 22.9]
      ],
      "Y": [
        [0, 7.7],
        [1.65, 6.7]
      ],
      "RB": [
        [4.7, 2.4],
        [10.7, 5.9],
        [16.2, 7.4]
      ],
      "X": [
        [0, 4.2],
        [5, 9.2]
      ],
      "H": [
        [0, 8.9],
        [0, 7.9]
      ]
    }
  },
  {
    "id": "curl-flat",
    "start": {
      "X": [-16.5, -1.7],
      "H": [-10, -2.9],
      "Z": [16.5, -2.9],
      "Y": [5.85, -1.7],
      "RB": [2.3, -5.4]
    },
    "paths": {
      "X": [
        [0, 14.7],
        [1.5, 12.7]
      ],
      "H": [
        [-2, 4.4],
        [-8.5, 5.9]
      ],
      "Z": [
        [0, 15.9],
        [-1.5, 13.9]
      ],
      "Y": [
        [3.15, 3.2],
        [12.65, 4.7]
      ],
      "RB": [
        [-1.3, 4.4],
        [-2.3, 9.4]
      ]
    }
  },
  {
    "id": "smash",
    "start": {
      "X": [-16.5, -1.7],
      "H": [-10, -2.9],
      "Z": [16.5, -2.9],
      "Y": [5.85, -1.7],
      "RB": [2.3, -5.4]
    },
    "paths": {
      "X": [
        [0, 7.7],
        [0.5, 6.7]
      ],
      "H": [
        [0, 12.9],
        [-7.5, 19.9]
      ],
      "Z": [
        [0, 8.9],
        [-0.5, 7.9]
      ],
      "Y": [
        [0.15, 11.7],
        [9.15, 19.7]
      ],
      "RB": [
        [-1.3, 4.4],
        [-2.3, 9.4]
      ]
    }
  },
  {
    "id": "mesh",
    "start": {
      "H": [-10, -2.9],
      "Y": [5.85, -1.7],
      "Z": [16.5, -2.9],
      "X": [-16.5, -1.7],
      "RB": [2.3, -5.4]
    },
    "paths": {
      "H": [
        [4, 6.9],
        [10, 8.4],
        [18, 8.4],
        [27, 8.9]
      ],
      "Y": [
        [-2.85, 4.7],
        [-5.85, 5.7],
        [-13.85, 6.2],
        [-22.85, 6.7]
      ],
      "Z": [
        [0, 8.9],
        [-6.5, 12.9],
        [-13.5, 12.4]
      ],
      "X": [
        [0, 12.7],
        [-2, 19.7]
      ],
      "RB": [
        [1.7, 1.4],
        [7.7, 4.4],
        [13.7, 6.4]
      ]
    }
  },
  {
    "id": "four-verticals",
    "start": {
      "X": [-16.5, -1.7],
      "H": [-10, -2.9],
      "Y": [5.85, -1.7],
      "Z": [16.5, -2.9],
      "RB": [2.3, -5.4]
    },
    "paths": {
      "X": [
        [-1, 7.7],
        [-1, 23.7]
      ],
      "H": [
        [3, 8.9],
        [4, 24.9]
      ],
      "Y": [
        [0.65, 7.7],
        [0.15, 23.7]
      ],
      "Z": [
        [1, 8.9],
        [1, 24.9]
      ],
      "RB": [
        [0.7, 4.4],
        [-1.3, 9.4]
      ]
    }
  },
  {
    "id": "flood",
    "start": {
      "Z": [16.5, -2.9],
      "Y": [5.85, -1.7],
      "RB": [2.3, -5.4],
      "X": [-16.5, -1.7],
      "H": [-10, -2.9]
    },
    "paths": {
      "Z": [
        [1.5, 8.9],
        [1.5, 24.9]
      ],
      "Y": [
        [1.15, 10.7],
        [4.15, 13.7],
        [12.15, 13.7]
      ],
      "RB": [
        [5.7, 2.4],
        [10.7, 5.9],
        [16.2, 8.4]
      ],
      "X": [
        [0, 12.7],
        [6.5, 19.7]
      ],
      "H": [
        [0, 8.9],
        [0, 7.9]
      ]
    }
  },
  {
    "id": "dagger",
    "start": {
      "H": [-10, -2.9],
      "X": [-16.5, -1.7],
      "Y": [5.85, -1.7],
      "Z": [16.5, -2.9],
      "RB": [2.3, -5.4]
    },
    "paths": {
      "H": [
        [2, 10.9],
        [4, 24.9]
      ],
      "X": [
        [0, 15.7],
        [13.5, 15.7]
      ],
      "Y": [
        [-1.85, 3.7],
        [-13.85, 4.7]
      ],
      "Z": [
        [0, 17.9],
        [1.5, 14.9]
      ],
      "RB": [
        [1.7, 1.4],
        [7.7, 4.4],
        [13.7, 6.4]
      ]
    }
  },
  {
    "id": "play-action-boot",
    "start": {
      "QB": [0, -3],
      "RB": [0, -7.4],
      "Y": [5.85, -1.7],
      "X": [-16.5, -1.7],
      "Z": [16.5, -2.9],
      "H": [-10, -2.9]
    },
    "paths": {
      "QB": [
        [-0.8, -2.5],
        [3, -5],
        [9, -4]
      ],
      "RB": [
        [-1.5, 2.4],
        [-4, 5.9],
        [-6, 8.4]
      ],
      "Y": [
        [-0.85, 1.2],
        [3.15, 3.2],
        [12.15, 4.7]
      ],
      "X": [
        [0, 6.7],
        [10.5, 14.7],
        [26.5, 17.7]
      ],
      "Z": [
        [0.5, 17.9],
        [2, 14.9]
      ],
      "H": [
        [0, 12.9],
        [6, 20.9]
      ]
    }
  },
  {
    "id": "rb-screen",
    "start": {
      "QB": [0, -5.4],
      "RB": [2.3, -5.4],
      "Z": [16.5, -2.9],
      "Y": [5.85, -1.7],
      "X": [-16.5, -1.7],
      "H": [-10, -2.9]
    },
    "paths": {
      "QB": [[0, -3.6]],
      "RB": [
        [1.7, 0.9],
        [7.7, 2.4]
      ],
      "Z": [
        [1, 8.9],
        [1, 20.9]
      ],
      "Y": [
        [2.15, 7.7],
        [3.15, 19.7]
      ],
      "X": [
        [-1, 7.7],
        [-1, 19.7]
      ],
      "H": [
        [0, 8.9],
        [0, 7.9]
      ]
    }
  }
]
```

## Terms

| Term        | One-sentence definition                                                               |
| ----------- | ------------------------------------------------------------------------------------- |
| Route       | The path a receiver runs to get open.                                                 |
| Break       | The point where a route changes direction.                                            |
| Stem        | The part of a route before the break.                                                 |
| Concept     | Routes designed to work together.                                                     |
| Read        | The defender or area the quarterback watches to choose where to throw.                |
| Flat        | The short area near the sideline.                                                     |
| Seam        | The lane between two zone defenders.                                                  |
| High-low    | Two routes above and below one defender.                                              |
| Clear-out   | A deep route run to pull defenders away.                                              |
| Rub         | Crossing paths that make a man defender detour; blocking him on purpose is a penalty. |
| Play action | A fake handoff followed by a pass.                                                    |
| Boot        | The quarterback rolls out the opposite way from a run fake.                           |
| Screen      | A short pass behind blockers.                                                         |
| Checkdown   | A short, safe last choice.                                                            |

## What to draw

1. One route tree with tap targets for each route.
2. One animation per concept, with the key defender highlighted and the open receiver shown in two versions
   (he does this, so throw there).
3. A still of the defense each concept beats, using the coverage diagrams from Formations.
4. For the screen, also animate the linemen: LG steps back and stays, C, RG, and RT release to the right toward
   (6, 0), (12, -1), and (16, -1).

## Open questions

- **Coverage claims** rest mostly on coaching sites, a few of them sales or youth sites. Treat "beats" as "is
  meant to stress". No coverage is beaten every time.
- **Curl-flat and boot** reads are mostly general knowledge.
- **Screen blocking:** linemen may go downfield when the pass is caught behind the line. The builder should check
  the rule text (8-3-1) before saying more.
- **Route numbers** differ by team and source.
- **Diagram height:** the current view in `Field.tsx` shows about 15 yards past the line. These paths reach 22.
  The view has to grow for this topic.

## Sources

| Tag    | Source                                                                                                                                                                          |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tree   | [Bleacher Report: the route tree, by Matt Bowen (2014)](https://bleacherreport.com/articles/2016841-nfl-101-breaking-down-the-basics-of-the-route-tree)                         |
| Combos | [Bleacher Report: basic route combinations, by Matt Bowen (2014)](https://syndication.bleacherreport.com/amp/2024638-nfl-101-introducing-the-basic-route-combinations.amp.html) |
| Wiki   | [Wikipedia: Route](<https://en.wikipedia.org/wiki/Route_(gridiron_football)>)                                                                                                   |
| SF     | [USA Football: slant-flat (2019)](https://blogs.usafootball.com/blog/7512/detailing-slant-flat-and-how-the-quarterback-should-read-it)                                          |
| Smash  | [Glazier Clinics: smash (2021)](https://www.glazierclinics.com/football-coach-resources/basic-passing-concepts-smash-concept)                                                   |
| Mesh   | [Football Play Card: mesh](https://footballplaycard.com/blog/the-complete-guide-to-the-mesh-concept)                                                                            |
| Stick  | [Football Play Card: stick](https://footballplaycard.com/blog/mastering-the-stick-concept-football)                                                                             |
| Flood  | [Youth Football Online: flood](https://youthfootballonline.com/?p=18212)                                                                                                        |
| Verts  | [Smart Football: four verticals (2009)](https://smartfootball.blogspot.com/2009/03/getting-vertical-with-dan-gonzalez.html)                                                     |
| Zone   | [Wikipedia: Zone defense](https://en.wikipedia.org/wiki/Cover_3)                                                                                                                |
| Klatt  | [FOX Sports: Joel Klatt on coverages (2025)](https://www.foxsports.com/stories/college-football/understanding-football-joel-klatt-breaking-down-defensive-coverages)            |
| PA     | [Wikipedia: Play-action pass](https://en.wikipedia.org/wiki/Play-action_pass)                                                                                                   |
| Screen | [Wikipedia: Screen pass](https://en.wikipedia.org/wiki/Screen_pass)                                                                                                             |
