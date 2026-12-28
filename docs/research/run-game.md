# The run game

Research for the run game topic. Season: 2026. Sources checked 28 December 2026. These are strategy terms, not
rules, apart from the rule numbers quoted. Teams block the same play in different ways.

A tag such as [Zone] points to the source list at the end. Text with no tag is **general football knowledge**.

## What the reader must understand, in order

1. A run works when the blockers make a hole and the back finds it.
2. The spaces between linemen are **gaps**. Each defender has one to fill.
3. **Zone** runs block areas. **Gap** runs (power, counter, trap) block chosen men and often move a lineman.
4. A **pulling** lineman leaves his spot and runs behind the line to block somewhere else.
5. Some runs win by looking like something else: draw, counter, play-action's opposite.
6. A running quarterback adds a blocker, because one defender can be left alone and watched.

## How to read the paths

- Coordinates match `src/data/formations.ts`. x is sideways, positive to the right. y is depth, and the line is 0.
- Each path is a list of **offsets from the player's starting spot**, visited in order.
- The zone runs use `singleback`, which has 11 personnel, against `nickel-4-2-5`, because that is the matchup that
  fans see most. For the other plays, the defense is the `4-3-over` diagram. Under-center plays use `i-formation`. Shotgun plays use these starts:
  QB (0, -5.4), RB (2.3, -5.4), H (-10, -2.9), and the line, Y, X, and Z as in `11-personnel`.
- Defender names: LDE and RDE are the ends, NT the tackle left of the ball, RDT the other tackle, then Will,
  Mike, and Sam from left to right.
- All plays go right. Mirror x for the left.
- The assignments and paths are **teaching drawings built for this site**. They follow the ideas in the sources,
  but no source gives these coordinates.

## The plays

### Inside zone (`inside-zone`)

- **Idea:** Linemen step the same way and block whoever is in that area. Two can double one defender, then one moves up to a linebacker [Zone]. The back aims inside the tackles and picks the open crease [Zone].
- **Defense stops it by:** Linemen hold their gaps, linebackers fill, and the backside end chases from behind.
- **Ball carrier:** RB. **Not blocked:** FS, SS.

| Player | Start (x, y)  | Job                                                        | Path offsets (dx, dy)                              |
| ------ | ------------- | ---------------------------------------------------------- | -------------------------------------------------- |
| LT     | (-3.9, -1.7)  | Block the left end                                         | (-1.1, 2.1)                                        |
| LG     | (-1.95, -1.5) | Help on the left tackle of the defense, then climb to Will | (-0.15, 1.7) → (-1.05, 4.9)                        |
| C      | (0, -1.1)     | Take over the left tackle                                  | (-1, 1.5)                                          |
| RG     | (1.95, -1.5)  | Block the right tackle of the defense                      | (0.95, 1.9)                                        |
| RT     | (3.9, -1.7)   | Help the right guard, then climb to Mike                   | (0.5, 1.9) → (0, 5.2)                              |
| Y      | (5.85, -1.7)  | Block the right end                                        | (1, 2.1)                                           |
| QB     | (0, -3)       | Hand off, then fake a pass                                 | (0.8, -1.8) → (-2, -3)                             |
| RB     | (0, -7.4)     | Run at the right guard, then one cut                       | (0.9, 2.4) → (0.95, 5.9) → (1, 10.4) → (0.8, 15.4) |
| X      | (-16.5, -1.7) | Block the left cornerback                                  | (0, 7)                                             |
| H      | (-10, -2.9)   | Block the slot corner                                      | (0, 5.9)                                           |
| Z      | (16.5, -2.9)  | Block the right cornerback                                 | (0, 8.2)                                           |

### Outside zone (`outside-zone`)

- **Idea:** Everyone steps wide to get outside their man. The back starts toward the right edge, then cuts up where a crease opens [Zone].
- **Defense stops it by:** The end stays wide to set the edge, linemen keep their gaps, and pursuit closes the cutback.
- **Ball carrier:** RB. **Not blocked:** FS, SS.

| Player | Start (x, y)  | Job                                    | Path offsets (dx, dy)                           |
| ------ | ------------- | -------------------------------------- | ----------------------------------------------- |
| LT     | (-3.9, -1.7)  | Cut off the left end                   | (-0.5, 2)                                       |
| LG     | (-1.95, -1.5) | Climb to Will                          | (1.05, 1.2) → (0.35, 4.9)                       |
| C      | (0, -1.1)     | Reach the left tackle of the defense   | (-0.4, 1.5)                                     |
| RG     | (1.95, -1.5)  | Reach the right tackle of the defense  | (1.05, 0.9) → (1.55, 1.9)                       |
| RT     | (3.9, -1.7)   | Step wide, then climb to Mike          | (1.3, 1.1) → (0.7, 5.1)                         |
| Y      | (5.85, -1.7)  | Reach the right end                    | (1.35, 1) → (2.05, 2)                           |
| QB     | (0, -3)       | Reach the ball back, then fake a pass  | (0.8, -1.8) → (-2, -3)                          |
| RB     | (0, -7.4)     | Aim outside the right end, then cut up | (3, 1.4) → (9.4, 4.6) → (10, 8.8) → (9.6, 15.4) |
| X      | (-16.5, -1.7) | Block the left cornerback              | (0, 7)                                          |
| H      | (-10, -2.9)   | Block the slot corner                  | (0, 5.9)                                        |
| Z      | (16.5, -2.9)  | Block the right cornerback             | (0, 8.2)                                        |

### Power (`power`)

- **Idea:** Linemen block down (inward). The fullback kicks out the end, and the backside guard pulls to lead through the hole [Power].
- **Defense stops it by:** The end squeezes the hole, linebackers fill it downhill, and a tackle chases the pulling guard.
- **Ball carrier:** RB. **Not blocked:** FS, SS.

| Player | Start (x, y)  | Job                                             | Path offsets (dx, dy)                               |
| ------ | ------------- | ----------------------------------------------- | --------------------------------------------------- |
| LT     | (-3.9, -1.7)  | Block the left end                              | (-1.1, 2.1)                                         |
| LG     | (-1.9, -1.5)  | Pull behind the line and lead up to Mike        | (0.9, -1.5) → (4.5, -1.3) → (6.5, 0.7) → (2.5, 5.4) |
| C      | (0, -1.1)     | Block the nose tackle                           | (-1, 1.5)                                           |
| RG     | (1.9, -1.5)   | Double the defensive tackle                     | (0.9, 1.9)                                          |
| RT     | (3.9, -1.7)   | Double the defensive tackle, then climb to Will | (-0.7, 2.2) → (-3.9, 3.7) → (-8.4, 5.6)             |
| Y      | (5.8, -1.7)   | Block Sam                                       | (0.2, 5.6)                                          |
| QB     | (0, -3)       | Hand off                                        | (1, -1.6)                                           |
| FB     | (0, -5.2)     | Kick out the right end                          | (3, 1.7) → (6.8, 5.6)                               |
| RB     | (0, -7.6)     | Follow the pulling guard inside the kick-out    | (1, 2.1) → (4.6, 5.6) → (4.8, 10.6) → (5, 15.6)     |
| X      | (-16.5, -1.7) | Block the left cornerback                       | (0, 7)                                              |
| Z      | (16.5, -2.9)  | Block the right cornerback                      | (0, 8.2)                                            |

### Counter (guard and tackle) (`counter`)

- **Idea:** The back steps left, then goes right. The backside guard and tackle pull across while the rest block the other way [Counter].
- **Defense stops it by:** Linebackers stay patient and read the pullers. The far end chases from behind.
- **Ball carrier:** RB. **Not blocked:** FS, SS.

| Player | Start (x, y)  | Job                                       | Path offsets (dx, dy)                                         |
| ------ | ------------- | ----------------------------------------- | ------------------------------------------------------------- |
| LT     | (-3.9, -1.7)  | Pull second and lead up to Mike           | (0.4, -1.9) → (5.9, -1.5) → (8.3, 1.2) → (4.4, 5.6)           |
| LG     | (-1.9, -1.5)  | Pull first and kick out the right end     | (0.9, -1.5) → (6, -1.1) → (8.8, 1.9)                          |
| C      | (0, -1.1)     | Block the nose tackle                     | (-1, 1.5)                                                     |
| RG     | (1.9, -1.5)   | Climb across to Will                      | (-0.9, 2.5) → (-6.5, 5.4)                                     |
| RT     | (3.9, -1.7)   | Block down on the defensive tackle        | (-1, 2.1)                                                     |
| Y      | (5.8, -1.7)   | Block Sam                                 | (0.2, 5.6)                                                    |
| QB     | (0, -3)       | Open left, then hand off going right      | (-0.5, -1.5)                                                  |
| FB     | (0, -5.2)     | Go left and block the end the tackle left | (-2.5, 2.2) → (-5, 5.6)                                       |
| RB     | (0, -7.6)     | Step left, then cut back right            | (-1.5, 0.6) → (1, 2.6) → (4, 5.6) → (4.2, 10.6) → (4.5, 15.6) |
| X      | (-16.5, -1.7) | Block the left cornerback                 | (0, 7)                                                        |
| Z      | (16.5, -2.9)  | Block the right cornerback                | (0, 8.2)                                                      |

### Trap (`trap`)

- **Idea:** The offense lets a defensive tackle come forward, then a guard from the other side blocks him from the side [Trap].
- **Defense stops it by:** The tackle stops when nobody blocks him and closes the hole, or takes on the puller head on.
- **Ball carrier:** RB. **Not blocked:** FS, SS.

| Player | Start (x, y)  | Job                                | Path offsets (dx, dy)                             |
| ------ | ------------- | ---------------------------------- | ------------------------------------------------- |
| LT     | (-3.9, -1.7)  | Climb to Will                      | (-0.1, 2.7) → (-0.6, 5.6)                         |
| LG     | (-1.9, -1.5)  | Pull and trap the defensive tackle | (1.4, -1.1) → (4.8, 1.9)                          |
| C      | (0, -1.1)     | Block the nose tackle              | (-1, 1.5)                                         |
| RG     | (1.9, -1.5)   | Skip the tackle and climb to Mike  | (0.1, 2.5) → (-1.4, 5.4)                          |
| RT     | (3.9, -1.7)   | Skip the tackle and climb to Sam   | (0.7, 2.7) → (2.1, 5.6)                           |
| Y      | (5.8, -1.7)   | Block the right end outward        | (1, 2.1)                                          |
| QB     | (0, -3)       | Quick handoff                      | (-0.5, -1.6)                                      |
| FB     | (0, -5.2)     | Block the left end                 | (-2.5, 2.2) → (-5, 5.6)                           |
| RB     | (0, -7.6)     | Hit the hole fast, inside the trap | (0.4, 2.6) → (1.6, 6.6) → (2, 11.6) → (2.2, 16.6) |
| X      | (-16.5, -1.7) | Block the left cornerback          | (0, 7)                                            |
| Z      | (16.5, -2.9)  | Block the right cornerback         | (0, 8.2)                                          |

### Toss sweep (`toss-sweep`)

- **Idea:** The quarterback tosses the ball wide. Guards pull to lead the back around the edge [Sweep].
- **Defense stops it by:** The cornerback or safety forces the runner back inside, and linebackers run to the edge.
- **Ball carrier:** RB. **Not blocked:** LDE, FS.

| Player | Start (x, y)  | Job                                    | Path offsets (dx, dy)                              |
| ------ | ------------- | -------------------------------------- | -------------------------------------------------- |
| LT     | (-3.9, -1.7)  | Cut off Will                           | (1.4, 1.7) → (-0.6, 5.6)                           |
| LG     | (-1.9, -1.5)  | Pull and turn up on Sam                | (0.9, -1.5) → (6, -1.5) → (8.9, 0.5) → (8, 5.4)    |
| C      | (0, -1.1)     | Block the nose tackle                  | (-1, 1.5)                                          |
| RG     | (1.9, -1.5)   | Pull wide and block the safety         | (1.1, -1.5) → (6.5, -0.5) → (8.1, 4.5) → (6, 10.8) |
| RT     | (3.9, -1.7)   | Block down on the defensive tackle     | (-1, 2.1)                                          |
| Y      | (5.8, -1.7)   | Seal the right end inside              | (1, 2.1)                                           |
| QB     | (0, -3)       | Turn and toss to the back              | (0, -1)                                            |
| FB     | (0, -5.2)     | Lead and block Mike                    | (3, 1.7) → (6, 5.2) → (0.5, 9.1)                   |
| RB     | (0, -7.6)     | Catch the toss and get around the edge | (4, 1.1) → (9, 3.6) → (11.5, 7.6) → (12, 15.6)     |
| X      | (-16.5, -1.7) | Block the left cornerback              | (0, 7)                                             |
| Z      | (16.5, -2.9)  | Block the right cornerback             | (0, 8.2)                                           |

### Draw (`draw`)

- **Idea:** It looks like a pass. Linemen step back and push the rushers wide, then the back runs up the middle [Draw].
- **Defense stops it by:** Rushers keep their lanes, and linebackers wait instead of dropping deep.
- **Ball carrier:** RB. **Not blocked:** FS, SS.

| Player | Start (x, y)  | Job                                    | Path offsets (dx, dy)                                   |
| ------ | ------------- | -------------------------------------- | ------------------------------------------------------- |
| LT     | (-3.9, -1.7)  | Set to pass, push the end wide         | (-1.1, -1.3) → (-2.3, 0.2)                              |
| LG     | (-1.9, -1.5)  | Set, then push the nose left           | (-0.1, -1) → (0.1, 1.5)                                 |
| C      | (0, -1.1)     | Set, then climb to Mike                | (0, -0.9) → (0.5, 5)                                    |
| RG     | (1.9, -1.5)   | Set, then push the tackle right        | (0.3, -1) → (1.4, 1.5)                                  |
| RT     | (3.9, -1.7)   | Set to pass, push the end wide         | (1.5, -1.3) → (3.7, 0.2)                                |
| Y      | (5.8, -1.7)   | Run a route to take Sam away           | (1.2, 6.7) → (2.2, 15.7)                                |
| QB     | (0, -5.4)     | Drop back, then hand off late          | (0, -1.4)                                               |
| RB     | (2.3, -5.4)   | Wait, take the ball, run up the middle | (-1.1, -0.6) → (-1.5, 2.4) → (-1.3, 8.4) → (-1.3, 14.4) |
| X      | (-16.5, -1.7) | Run deep                               | (0, 19.7)                                               |
| H      | (-10, -2.9)   | Run a route to take Will away          | (2, 7.9) → (2, 17.9)                                    |
| Z      | (16.5, -2.9)  | Run deep                               | (0, 20.9)                                               |

### Read option (zone read) (`read-option`)

- **Idea:** The line blocks zone to the right and leaves the left end alone. The quarterback watches him. End chases the back: keep. End stays home: hand off [Option].
- **Defense stops it by:** The end waits and makes the quarterback decide early, or a linebacker or safety takes the quarterback.
- **Ball carrier:** RB or QB. **Not blocked:** LDE (the player being read), FS, SS.

| Player | Start (x, y)  | Job                                                   | Path offsets (dx, dy)                                  |
| ------ | ------------- | ----------------------------------------------------- | ------------------------------------------------------ |
| LT     | (-3.9, -1.7)  | Ignore the end and climb to Will                      | (-0.1, 2.7) → (-0.6, 5.6)                              |
| LG     | (-1.9, -1.5)  | Block the nose tackle                                 | (0.9, 1.9)                                             |
| C      | (0, -1.1)     | Climb to Mike                                         | (0.5, 5)                                               |
| RG     | (1.9, -1.5)   | Block the defensive tackle                            | (0.9, 1.9)                                             |
| RT     | (3.9, -1.7)   | Climb to Sam                                          | (0.9, 2.2) → (2.1, 5.6)                                |
| Y      | (5.8, -1.7)   | Block the right end                                   | (1, 2.1)                                               |
| QB     | (0, -5.4)     | Read the left end. Keep path shown                    | (0.3, 0.4) → (-4, 2.4) → (-7, 7.4) → (-8, 13.4)        |
| RB     | (2.3, -5.4)   | Cross in front of the quarterback. Handoff path shown | (-2.3, 0.4) → (-1.7, 3.4) → (-0.9, 8.4) → (-0.7, 14.4) |
| X      | (-16.5, -1.7) | Block the left cornerback                             | (0, 7)                                                 |
| H      | (-10, -2.9)   | Block the area outside Will                           | (0, 5.9)                                               |
| Z      | (16.5, -2.9)  | Block the right cornerback                            | (0, 8.2)                                               |

### Run-pass option (RPO) (`rpo`)

- **Idea:** A run and a quick pass are called together. The quarterback watches one defender, here Will. Will steps up for the run: throw the slant behind him. Will stays back: hand off [Option].
- **Defense stops it by:** The read defender fakes a step forward and drops back, or a safety takes the slant.
- **Ball carrier:** RB, or H by a throw. **Not blocked:** Will (the player being read), Mike, Sam, FS, SS.

| Player | Start (x, y)  | Job                                    | Path offsets (dx, dy)                                  |
| ------ | ------------- | -------------------------------------- | ------------------------------------------------------ |
| LT     | (-3.9, -1.7)  | Block the left end                     | (-1.1, 2.1)                                            |
| LG     | (-1.9, -1.5)  | Block the nose with the center         | (0.9, 1.9)                                             |
| C      | (0, -1.1)     | Help on the nose, stay near the line   | (-0.5, 1.3)                                            |
| RG     | (1.9, -1.5)   | Block the defensive tackle             | (0.9, 1.9)                                             |
| RT     | (3.9, -1.7)   | Help on the tackle, stay near the line | (-0.5, 1.9)                                            |
| Y      | (5.8, -1.7)   | Block the right end                    | (1, 2.1)                                               |
| QB     | (0, -5.4)     | Ride the handoff, then give or throw   | (0.3, 0.4)                                             |
| RB     | (2.3, -5.4)   | Take the inside zone path              | (-2.3, 0.4) → (-1.7, 3.4) → (-0.9, 8.4) → (-0.7, 14.4) |
| X      | (-16.5, -1.7) | Block the left cornerback              | (0, 7)                                                 |
| H      | (-10, -2.9)   | Slant behind Will                      | (0, 4.9) → (4.5, 9.4)                                  |
| Z      | (16.5, -2.9)  | Block the right cornerback             | (0, 8.2)                                               |

### Quarterback sneak (`qb-sneak`)

- **Idea:** The quarterback takes the snap and pushes straight ahead behind the center. Used for about a yard [Sneak].
- **Defense stops it by:** Big linemen get low to stop the push, and linebackers leap over the top.
- **Ball carrier:** QB. **Not blocked:** Will, Sam, FS, SS.

| Player | Start (x, y)  | Job                        | Path offsets (dx, dy)   |
| ------ | ------------- | -------------------------- | ----------------------- |
| LT     | (-3.9, -1.7)  | Fire low straight ahead    | (0, 1.7)                |
| LG     | (-1.9, -1.5)  | Drive the nose back        | (0.9, 1.9)              |
| C      | (0, -1.1)     | Fire low and drive forward | (0, 1.9)                |
| RG     | (1.9, -1.5)   | Fire low straight ahead    | (-0.3, 2.3)             |
| RT     | (3.9, -1.7)   | Drive the defensive tackle | (-1, 2.1)               |
| Y      | (5.8, -1.7)   | Block the right end        | (1, 2.1)                |
| QB     | (0, -3)       | Snap and go                | (0.5, 3.5) → (0.7, 4.2) |
| FB     | (0, -5.2)     | Push from behind           | (0, 3.2)                |
| RB     | (0, -7.6)     | Stay back                  | (0, 1.6)                |
| X      | (-16.5, -1.7) | Block the left cornerback  | (0, 7)                  |
| Z      | (16.5, -2.9)  | Block the right cornerback | (0, 8.2)                |

## Same data as JSON

```json
[
  {
    "id": "inside-zone",
    "start": {
      "LT": [-3.9, -1.7],
      "LG": [-1.95, -1.5],
      "C": [0, -1.1],
      "RG": [1.95, -1.5],
      "RT": [3.9, -1.7],
      "Y": [5.85, -1.7],
      "QB": [0, -3],
      "FB": [0, -5.2],
      "RB": [0, -7.6],
      "X": [-16.5, -1.7],
      "Z": [16.5, -2.9]
    },
    "paths": {
      "LT": [[-1.1, 2.1]],
      "LG": [
        [0.8, 1.9],
        [-2.5, 5.4]
      ],
      "C": [[-1, 1.5]],
      "RG": [[0.9, 1.9]],
      "RT": [
        [-0.5, 2.1],
        [-3.4, 5.6]
      ],
      "Y": [[1, 2.1]],
      "QB": [
        [0.8, -1.8],
        [-2, -3]
      ],
      "FB": [
        [2, 3.2],
        [4.6, 6.2],
        [6, 9.1]
      ],
      "RB": [
        [1.2, 2.6],
        [1.6, 6.1],
        [1.4, 10.6],
        [1.4, 15.6]
      ],
      "X": [[0, 7]],
      "Z": [[0, 8.2]]
    }
  },
  {
    "id": "outside-zone",
    "start": {
      "LT": [-3.9, -1.7],
      "LG": [-1.95, -1.5],
      "C": [0, -1.1],
      "RG": [1.95, -1.5],
      "RT": [3.9, -1.7],
      "Y": [5.85, -1.7],
      "QB": [0, -3],
      "FB": [0, -5.2],
      "RB": [0, -7.6],
      "X": [-16.5, -1.7],
      "Z": [16.5, -2.9]
    },
    "paths": {
      "LT": [
        [1.4, 1.7],
        [-0.6, 5.6]
      ],
      "LG": [
        [1.9, 1.5],
        [2.5, 5.4]
      ],
      "C": [[-1, 1.5]],
      "RG": [
        [1.1, 0.9],
        [0.9, 1.9]
      ],
      "RT": [
        [1.5, 1.1],
        [2.1, 5.6]
      ],
      "Y": [[1, 2.1]],
      "QB": [
        [0.8, -1.8],
        [-2, -3]
      ],
      "FB": [
        [4, 2.2],
        [8.5, 5.2],
        [9, 11.2]
      ],
      "RB": [
        [3, 1.6],
        [6, 4.6],
        [7.2, 8.6],
        [7.4, 15.6]
      ],
      "X": [[0, 7]],
      "Z": [[0, 8.2]]
    }
  },
  {
    "id": "power",
    "start": {
      "LT": [-3.9, -1.7],
      "LG": [-1.95, -1.5],
      "C": [0, -1.1],
      "RG": [1.95, -1.5],
      "RT": [3.9, -1.7],
      "Y": [5.85, -1.7],
      "QB": [0, -3],
      "FB": [0, -5.2],
      "RB": [0, -7.6],
      "X": [-16.5, -1.7],
      "Z": [16.5, -2.9]
    },
    "paths": {
      "LT": [[-1.1, 2.1]],
      "LG": [
        [0.9, -1.5],
        [4.5, -1.3],
        [6.5, 0.7],
        [2.5, 5.4]
      ],
      "C": [[-1, 1.5]],
      "RG": [[0.9, 1.9]],
      "RT": [
        [-0.7, 2.2],
        [-3.9, 3.7],
        [-8.4, 5.6]
      ],
      "Y": [[0.2, 5.6]],
      "QB": [[1, -1.6]],
      "FB": [
        [3, 1.7],
        [6.8, 5.6]
      ],
      "RB": [
        [1, 2.1],
        [4.6, 5.6],
        [4.8, 10.6],
        [5, 15.6]
      ],
      "X": [[0, 7]],
      "Z": [[0, 8.2]]
    }
  },
  {
    "id": "counter",
    "start": {
      "LT": [-3.9, -1.7],
      "LG": [-1.95, -1.5],
      "C": [0, -1.1],
      "RG": [1.95, -1.5],
      "RT": [3.9, -1.7],
      "Y": [5.85, -1.7],
      "QB": [0, -3],
      "FB": [0, -5.2],
      "RB": [0, -7.6],
      "X": [-16.5, -1.7],
      "Z": [16.5, -2.9]
    },
    "paths": {
      "LT": [
        [0.4, -1.9],
        [5.9, -1.5],
        [8.3, 1.2],
        [4.4, 5.6]
      ],
      "LG": [
        [0.9, -1.5],
        [6, -1.1],
        [8.8, 1.9]
      ],
      "C": [[-1, 1.5]],
      "RG": [
        [-0.9, 2.5],
        [-6.5, 5.4]
      ],
      "RT": [[-1, 2.1]],
      "Y": [[0.2, 5.6]],
      "QB": [[-0.5, -1.5]],
      "FB": [
        [-2.5, 2.2],
        [-5, 5.6]
      ],
      "RB": [
        [-1.5, 0.6],
        [1, 2.6],
        [4, 5.6],
        [4.2, 10.6],
        [4.5, 15.6]
      ],
      "X": [[0, 7]],
      "Z": [[0, 8.2]]
    }
  },
  {
    "id": "trap",
    "start": {
      "LT": [-3.9, -1.7],
      "LG": [-1.95, -1.5],
      "C": [0, -1.1],
      "RG": [1.95, -1.5],
      "RT": [3.9, -1.7],
      "Y": [5.85, -1.7],
      "QB": [0, -3],
      "FB": [0, -5.2],
      "RB": [0, -7.6],
      "X": [-16.5, -1.7],
      "Z": [16.5, -2.9]
    },
    "paths": {
      "LT": [
        [-0.1, 2.7],
        [-0.6, 5.6]
      ],
      "LG": [
        [1.4, -1.1],
        [4.8, 1.9]
      ],
      "C": [[-1, 1.5]],
      "RG": [
        [0.1, 2.5],
        [-1.4, 5.4]
      ],
      "RT": [
        [0.7, 2.7],
        [2.1, 5.6]
      ],
      "Y": [[1, 2.1]],
      "QB": [[-0.5, -1.6]],
      "FB": [
        [-2.5, 2.2],
        [-5, 5.6]
      ],
      "RB": [
        [0.4, 2.6],
        [1.6, 6.6],
        [2, 11.6],
        [2.2, 16.6]
      ],
      "X": [[0, 7]],
      "Z": [[0, 8.2]]
    }
  },
  {
    "id": "toss-sweep",
    "start": {
      "LT": [-3.9, -1.7],
      "LG": [-1.95, -1.5],
      "C": [0, -1.1],
      "RG": [1.95, -1.5],
      "RT": [3.9, -1.7],
      "Y": [5.85, -1.7],
      "QB": [0, -3],
      "FB": [0, -5.2],
      "RB": [0, -7.6],
      "X": [-16.5, -1.7],
      "Z": [16.5, -2.9]
    },
    "paths": {
      "LT": [
        [1.4, 1.7],
        [-0.6, 5.6]
      ],
      "LG": [
        [0.9, -1.5],
        [6, -1.5],
        [8.9, 0.5],
        [8, 5.4]
      ],
      "C": [[-1, 1.5]],
      "RG": [
        [1.1, -1.5],
        [6.5, -0.5],
        [8.1, 4.5],
        [6, 10.8]
      ],
      "RT": [[-1, 2.1]],
      "Y": [[1, 2.1]],
      "QB": [[0, -1]],
      "FB": [
        [3, 1.7],
        [6, 5.2],
        [0.5, 9.1]
      ],
      "RB": [
        [4, 1.1],
        [9, 3.6],
        [11.5, 7.6],
        [12, 15.6]
      ],
      "X": [[0, 7]],
      "Z": [[0, 8.2]]
    }
  },
  {
    "id": "draw",
    "start": {
      "LT": [-3.9, -1.7],
      "LG": [-1.95, -1.5],
      "C": [0, -1.1],
      "RG": [1.95, -1.5],
      "RT": [3.9, -1.7],
      "Y": [5.85, -1.7],
      "QB": [0, -5.4],
      "RB": [2.3, -5.4],
      "X": [-16.5, -1.7],
      "H": [-10, -2.9],
      "Z": [16.5, -2.9]
    },
    "paths": {
      "LT": [
        [-1.1, -1.3],
        [-2.3, 0.2]
      ],
      "LG": [
        [-0.1, -1],
        [0.1, 1.5]
      ],
      "C": [
        [0, -0.9],
        [0.5, 5]
      ],
      "RG": [
        [0.3, -1],
        [1.4, 1.5]
      ],
      "RT": [
        [1.5, -1.3],
        [3.7, 0.2]
      ],
      "Y": [
        [1.2, 6.7],
        [2.2, 15.7]
      ],
      "QB": [[0, -1.4]],
      "RB": [
        [-1.1, -0.6],
        [-1.5, 2.4],
        [-1.3, 8.4],
        [-1.3, 14.4]
      ],
      "X": [[0, 19.7]],
      "H": [
        [2, 7.9],
        [2, 17.9]
      ],
      "Z": [[0, 20.9]]
    }
  },
  {
    "id": "read-option",
    "start": {
      "LT": [-3.9, -1.7],
      "LG": [-1.95, -1.5],
      "C": [0, -1.1],
      "RG": [1.95, -1.5],
      "RT": [3.9, -1.7],
      "Y": [5.85, -1.7],
      "QB": [0, -5.4],
      "RB": [2.3, -5.4],
      "X": [-16.5, -1.7],
      "H": [-10, -2.9],
      "Z": [16.5, -2.9]
    },
    "paths": {
      "LT": [
        [-0.1, 2.7],
        [-0.6, 5.6]
      ],
      "LG": [[0.9, 1.9]],
      "C": [[0.5, 5]],
      "RG": [[0.9, 1.9]],
      "RT": [
        [0.9, 2.2],
        [2.1, 5.6]
      ],
      "Y": [[1, 2.1]],
      "QB": [
        [0.3, 0.4],
        [-4, 2.4],
        [-7, 7.4],
        [-8, 13.4]
      ],
      "RB": [
        [-2.3, 0.4],
        [-1.7, 3.4],
        [-0.9, 8.4],
        [-0.7, 14.4]
      ],
      "X": [[0, 7]],
      "H": [[0, 5.9]],
      "Z": [[0, 8.2]]
    }
  },
  {
    "id": "rpo",
    "start": {
      "LT": [-3.9, -1.7],
      "LG": [-1.95, -1.5],
      "C": [0, -1.1],
      "RG": [1.95, -1.5],
      "RT": [3.9, -1.7],
      "Y": [5.85, -1.7],
      "QB": [0, -5.4],
      "RB": [2.3, -5.4],
      "X": [-16.5, -1.7],
      "H": [-10, -2.9],
      "Z": [16.5, -2.9]
    },
    "paths": {
      "LT": [[-1.1, 2.1]],
      "LG": [[0.9, 1.9]],
      "C": [[-0.5, 1.3]],
      "RG": [[0.9, 1.9]],
      "RT": [[-0.5, 1.9]],
      "Y": [[1, 2.1]],
      "QB": [[0.3, 0.4]],
      "RB": [
        [-2.3, 0.4],
        [-1.7, 3.4],
        [-0.9, 8.4],
        [-0.7, 14.4]
      ],
      "X": [[0, 7]],
      "H": [
        [0, 4.9],
        [4.5, 9.4]
      ],
      "Z": [[0, 8.2]]
    }
  },
  {
    "id": "qb-sneak",
    "start": {
      "LT": [-3.9, -1.7],
      "LG": [-1.95, -1.5],
      "C": [0, -1.1],
      "RG": [1.95, -1.5],
      "RT": [3.9, -1.7],
      "Y": [5.85, -1.7],
      "QB": [0, -3],
      "FB": [0, -5.2],
      "RB": [0, -7.6],
      "X": [-16.5, -1.7],
      "Z": [16.5, -2.9]
    },
    "paths": {
      "LT": [[0, 1.7]],
      "LG": [[0.9, 1.9]],
      "C": [[0, 1.9]],
      "RG": [[-0.3, 2.3]],
      "RT": [[-1, 2.1]],
      "Y": [[1, 2.1]],
      "QB": [
        [0.5, 3.5],
        [0.7, 4.2]
      ],
      "FB": [[0, 3.2]],
      "RB": [[0, 1.6]],
      "X": [[0, 7]],
      "Z": [[0, 8.2]]
    }
  }
]
```

## Rules that shape the run game

- On an RPO, an ineligible lineman must not be more than one yard past the line before a pass is thrown forward
  beyond the line (rule 8-3-1). That is why the RPO linemen stay close. Loss of 5 yards.

## Terms

| Term        | One-sentence definition                                         |
| ----------- | --------------------------------------------------------------- |
| Gap         | The space between two offensive linemen.                        |
| Double team | Two blockers on one defender.                                   |
| Climb       | Leave a double team to block a linebacker.                      |
| Pull        | A lineman runs behind the line to block elsewhere.              |
| Kick out    | Block a defender toward the sideline to open a lane inside him. |
| Down block  | Block a defender who is to your inside.                         |
| Cutback     | The runner turns back against the flow of the play.             |
| Edge        | The outside of the last blocker.                                |
| Read        | Watching one defender to decide what to do with the ball.       |
| Mesh        | The moment the quarterback and back both hold the ball.         |

## What to draw

1. One animation per play, with the ball, and the key block or read highlighted.
2. A side-by-side of inside and outside zone.
3. A button on the read option and RPO that switches what the read defender does.
4. A "how the defense stops it" still for each.

## Open questions

- **Blocking rules** differ by team. These drawings are one simple version.
- **Power and counter** sources are short Wikipedia pages.
- The RPO slant and read option paths are general knowledge.
- **Rule 8-3-1:** check the exact case of passes caught behind the line before writing more about it.

## Sources

| Tag     | Source                                                                                       |
| ------- | -------------------------------------------------------------------------------------------- |
| Zone    | [Wikipedia: Zone blocking](https://en.wikipedia.org/wiki/Zone_blocking)                      |
| Power   | [Wikipedia: Power run](https://en.wikipedia.org/wiki/Power_run)                              |
| Counter | [Wikipedia: Counter run](https://en.wikipedia.org/wiki/Counter_run)                          |
| Trap    | [Wikipedia: Trap run](https://en.wikipedia.org/wiki/Trap_run)                                |
| Sweep   | [Wikipedia: Sweep](<https://en.wikipedia.org/wiki/Sweep_(American_football)>)                |
| Draw    | [Wikipedia: Draw play](https://en.wikipedia.org/wiki/Draw_play)                              |
| Option  | [Wikipedia: Option offense (read option and RPO)](https://en.wikipedia.org/wiki/Read_option) |
| Sneak   | [Wikipedia: Quarterback sneak](https://en.wikipedia.org/wiki/Quarterback_sneak)              |
