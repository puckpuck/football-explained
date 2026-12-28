import type { FieldFigure } from "./wholeField";

export interface GuideSection {
  heading: string;
  text: string[];
  points?: string[];
  figure?: FieldFigure;
  /** Rule numbers in the 2026 rulebook. A section without any is general football knowledge. */
  rules?: string[];
}

/** One short page inside a topic. */
export interface Guide {
  /** Permanent, and unique across topics. */
  id: string;
  topicId: string;
  name: string;
  /** One or two words, for the row of tabs at the top of the screen. */
  tab: string;
  summary: string;
  sections: GuideSection[];
}

/** The overtime rule. Every page that needs it uses this text. */
export const OVERTIME: GuideSection = {
  heading: "Overtime",
  text: [
    "In the regular season, a tied game gets one extra 10-minute period. Both teams get a chance with the ball, unless the team that kicked off first scores a safety.",
    "If one team is ahead after both have had a chance, it wins. If they are tied, the next score wins. The game can still end in a tie.",
    "In the playoffs, teams play 15-minute periods until one wins.",
  ],
  rules: ["16-1-3", "16-1-4"],
};

export const BASICS_GUIDES: Guide[] = [
  {
    id: "field",
    topicId: "basics",
    name: "The field",
    tab: "Field",
    summary: "What the lines and numbers mean, and how to say where the ball is.",
    sections: [
      {
        heading: "100 yards between two goal lines",
        text: [
          "Two teams of 11 players try to move one ball toward the other team's end zone. The field is 100 yards from goal line to goal line. Each end zone adds 10 yards.",
          "Yard lines cross the field every 5 yards. The numbers mark every 10. They count up from each goal line to 50 in the middle, then back down.",
        ],
        figure: {
          alt: "The whole field. Blue defends the left end zone and attacks to the right. The numbers rise to 50 at midfield and fall again.",
          marks: [
            { type: "line", yard: 50, as: "plain", label: "Midfield" },
            { type: "path", from: 36, to: 64, how: "run" },
            { type: "label", yard: 25, row: 0.36, text: "Blue's half" },
            { type: "label", yard: 75, row: 0.36, text: "Gold's half" },
          ],
        },
        rules: ["1-1-1", "1-2-1", "1-2-4"],
      },
      {
        heading: "“Own 30” and “their 30”",
        text: [
          "Each number appears twice, so announcers say whose side the ball is on. A team's own 30 is 30 yards from the goal line it defends. The other team's 30 is 30 yards from the goal line it attacks.",
        ],
        figure: {
          alt: "Two balls. One is on Blue's own 30, with 70 yards to go. The other is on Gold's 30, with 30 yards to go.",
          marks: [
            { type: "spot", yard: 30, label: "Own 30: 70 to go" },
            { type: "spot", yard: 70, label: "Gold's 30: 30 to go" },
          ],
        },
      },
      {
        heading: "Hash marks",
        text: [
          "The two rows of short marks along the middle are the hash marks. Every play starts on or between them. If a play ends near a sideline, the ball comes back in to the nearest row.",
          "That is why one side of the field often has more room than the other.",
        ],
        rules: ["1-2-2"],
      },
      {
        heading: "Goal posts",
        text: [
          "The posts stand at the back of each end zone, 10 yards behind the goal line. The crossbar is 10 feet high. A kick must go over the bar and between the two uprights.",
        ],
        rules: ["1-3", "11-4-1"],
      },
    ],
  },
  {
    id: "downs",
    topicId: "basics",
    name: "Downs and distance",
    tab: "Downs",
    summary: "Four tries to gain 10 yards, and how to read “3rd & 3”.",
    sections: [
      {
        heading: "Four tries for 10 yards",
        text: [
          "Each play is a down. The team with the ball gets four downs to gain 10 yards. If it does, it gets four new ones. If it does not, the other team gets the ball.",
          "“1st & 10” means first down, 10 yards to go. Here Blue starts at its own 25. It must reach its own 35, which is the line to gain. In these pictures the blue line is where the play starts, and the yellow line is the line to gain.",
        ],
        figure: {
          alt: "First and 10 at Blue's own 25. The line to gain is the own 35. A run gains 4 yards.",
          crop: [15, 45],
          marks: [
            { type: "line", yard: 25, as: "scrimmage" },
            { type: "line", yard: 35, as: "gain" },
            { type: "band", from: 25, to: 29, as: "gain", label: "+4" },
            { type: "spot", yard: 29 },
          ],
        },
        rules: ["3-8-2", "3-8-3"],
      },
      {
        heading: "The distance shrinks",
        text: [
          "The run gained 4, so it is 2nd & 6. The line to gain stays where it was. Another run gains 3, so it is 3rd & 3.",
        ],
        figure: {
          alt: "Second and 6 at the own 29. A run gains 3 yards to the own 32. The line to gain is still the own 35.",
          crop: [15, 45],
          marks: [
            { type: "line", yard: 29, as: "scrimmage" },
            { type: "line", yard: 35, as: "gain" },
            { type: "band", from: 29, to: 32, as: "gain", label: "+3" },
            { type: "spot", yard: 32 },
          ],
        },
      },
      {
        heading: "Past the line: start again",
        text: [
          "A 5-yard gain on 3rd & 3 passes the line to gain. Now it is 1st & 10 at the own 37, and the new line to gain is the own 47.",
        ],
        figure: {
          alt: "Third and 3 at the own 32. A gain of 5 passes the old line at the own 35. The new line to gain is the own 47.",
          crop: [22, 52],
          marks: [
            { type: "line", yard: 32, as: "scrimmage" },
            { type: "line", yard: 35, as: "plain", label: "Old line" },
            { type: "line", yard: 47, as: "gain", label: "New line" },
            { type: "band", from: 32, to: 37, as: "gain", label: "+5" },
            { type: "spot", yard: 37 },
          ],
        },
      },
      {
        heading: "Why third down matters",
        text: [
          "Third down is usually the last safe try. A team that fails often has to kick. The distance tells you what to expect: short favors a run, and long forces a pass.",
        ],
      },
      {
        heading: "Good to know",
        text: [],
        points: [
          "The yellow line on TV marks the line to gain. The TV company adds it. It is not on the field.",
          "If the goal line is closer than 10 yards, it is the line to gain. That is “1st & goal”.",
          "An incomplete pass costs a down, and the ball goes back to where the play started.",
          "A penalty can cancel a down, so the team plays it again.",
        ],
        rules: ["3-8-3", "3-8-4", "8-1-4"],
      },
    ],
  },
  {
    id: "scoring",
    topicId: "basics",
    name: "Every way to score",
    tab: "Scoring",
    summary: "Touchdowns, field goals, tries, and the rare safety.",
    sections: [
      {
        heading: "Touchdown: 6 points",
        text: ["Carry the ball to the other team's goal line, or catch it in the end zone."],
        figure: {
          alt: "Blue runs from Gold's 8 over the goal line.",
          crop: [75, 110],
          marks: [
            { type: "line", yard: 92, as: "scrimmage" },
            { type: "path", from: 92, to: 103, how: "run" },
            { type: "spot", yard: 104 },
          ],
        },
        rules: ["11-1-2", "11-2-1"],
      },
      {
        heading: "Extra point: 1 point",
        text: [
          "After a touchdown, the team gets one try for more. The usual choice is a kick. The play starts at the 15-yard line, and the ball is kicked 7 or 8 yards behind that.",
        ],
        figure: {
          alt: "A play from Gold's 15. The kick, from Gold's 23, goes between the goal posts.",
          crop: [75, 110],
          marks: [
            { type: "line", yard: 85, as: "scrimmage" },
            { type: "path", from: 77, to: 110, how: "kick" },
          ],
        },
        rules: ["11-3-1", "11-3-2"],
      },
      {
        heading: "Two-point try: 2 points",
        text: [
          "Instead of the kick, the team can run or pass from the 2-yard line. It is worth more, but it fails more often. Teams try it when the score makes 2 points far more useful than 1.",
        ],
        figure: {
          alt: "Blue runs from Gold's 2 into the end zone.",
          crop: [75, 110],
          marks: [
            { type: "line", yard: 98, as: "scrimmage" },
            { type: "path", from: 98, to: 104, how: "run" },
          ],
        },
        rules: ["11-3-1", "11-3-2"],
      },
      {
        heading: "Field goal: 3 points",
        text: [
          "Kick the ball over the bar and between the posts on a normal down. Teams do this when they are close enough but a touchdown looks unlikely.",
          "To estimate the length of the kick, add 17 or 18 to the yard line. The end zone is 10 yards, and the kick is made 7 or 8 yards behind the line. A teammate called the holder kneels there and holds the ball upright. From the 25, that is 42 or 43 yards.",
        ],
        figure: {
          alt: "A field goal try from Gold's 25. The kick goes between the posts at the back of the end zone.",
          crop: [60, 110],
          marks: [
            { type: "line", yard: 75, as: "scrimmage" },
            { type: "path", from: 67, to: 110, how: "kick" },
          ],
        },
        rules: ["11-4-1"],
      },
      {
        heading: "Safety: 2 points",
        text: [
          "The defense scores a safety when it stops the team with the ball in that team's own end zone. It is rare.",
          "It is worth more than it looks. The team that gave it up must also kick the ball away from its own 20, so the other team gets 2 points and the ball.",
        ],
        figure: {
          alt: "Blue starts at its own 3 and is tackled in its own end zone. Gold scores two points.",
          crop: [-10, 25],
          marks: [
            { type: "line", yard: 3, as: "scrimmage" },
            { type: "path", from: 3, to: -5, how: "run" },
            { type: "spot", yard: -6 },
          ],
        },
        rules: ["11-5-1", "11-5-2"],
      },
    ],
  },
  {
    id: "fourth-down",
    topicId: "basics",
    name: "The fourth-down choice",
    tab: "Fourth down",
    summary: "Go for it, kick a field goal, or punt. Where the ball is decides most of it.",
    sections: [
      {
        heading: "One down left, three choices",
        text: [
          "If a team fails on fourth down, the other team gets the ball right there. That makes fourth down a choice between risk and safety.",
          "This picture shows the usual choice at three spots. It is common practice, not a rule. The score, the time left, and the distance can change it.",
        ],
        figure: {
          alt: "Three spots. At Blue's own 30, teams usually punt. At midfield, it depends. At Gold's 25, teams usually kick a field goal.",
          marks: [
            { type: "spot", yard: 30, label: "Punt" },
            { type: "spot", yard: 50, label: "It depends" },
            { type: "spot", yard: 75, label: "Field goal" },
          ],
        },
        rules: ["3-35-3"],
      },
      {
        heading: "Punt: give up the ball, but far away",
        text: [
          "A punt is a kick from the hands. The other team gets the ball, but it has much farther to go to score. That is called winning field position.",
          "A failed try at your own 30 would leave the other team only 30 yards from a touchdown.",
        ],
        figure: {
          alt: "Blue punts from its own 30. The ball comes down at Gold's 25, so Gold has 75 yards to go.",
          marks: [
            { type: "line", yard: 30, as: "scrimmage" },
            { type: "path", from: 16, to: 73, how: "kick" },
            { type: "spot", yard: 75 },
          ],
        },
      },
      {
        heading: "Field goal: take the 3 points",
        text: [
          "Inside about the 35, most kickers have a chance. Closer is safer. The team gives up its shot at 7 points for a good chance at 3.",
        ],
      },
      {
        heading: "Go for it: keep the drive alive",
        text: [
          "One or two yards to go makes this tempting. So does a spot near midfield, where a field goal is too long and a punt gains little. A team that is behind late in the game might have no other choice.",
        ],
      },
    ],
  },
  {
    id: "possession",
    topicId: "basics",
    name: "How the ball changes sides",
    tab: "Possession",
    summary: "Turnovers, punts, missed kicks, and what a drive is.",
    sections: [
      {
        heading: "A drive is one team's turn",
        text: ["A drive is all the plays in one team's turn with the ball. It ends in one of these ways:"],
        points: [
          "Score. The scoring team then usually kicks off to the other team.",
          "Punt. The other team gets the ball farther down the field.",
          "Interception. A defender catches a pass.",
          "Lost fumble. A player drops the ball, and the other team recovers it.",
          "Turnover on downs. The team fails on fourth down, and the other team takes over right there.",
          "Missed field goal.",
          "The half or the game ends.",
        ],
        rules: ["3-35-3"],
      },
      {
        heading: "Why a long missed kick hurts",
        text: [
          "After a miss, the other team gets the ball where the kick was made, not where the play started. That spot is 7 or 8 yards farther back. If the kick was made inside the 20, the ball comes out to the 20.",
        ],
        figure: {
          alt: "Blue lines up at Gold's 35 and kicks from Gold's 43. The kick misses, so Gold starts at its own 43.",
          marks: [
            { type: "line", yard: 65, as: "scrimmage" },
            { type: "path", from: 57, to: 110, how: "kick" },
            { type: "spot", yard: 57, label: "Gold starts here" },
          ],
        },
        rules: ["11-4-2"],
      },
    ],
  },
  {
    id: "kickoffs",
    topicId: "basics",
    name: "Kickoffs and touchbacks",
    tab: "Kickoffs",
    summary: "Why players stand so close together, and where the ball goes next.",
    sections: [
      {
        heading: "Why it looks strange",
        text: [
          "The kicker stands at his own 35. His ten teammates line up far ahead of him, at the other team's 40. Most of the receiving team waits a few yards away, between its 35 and 30.",
          "This way nobody gets a long running start, which cuts high-speed collisions. These players can't move until the ball lands or is touched.",
        ],
        figure: {
          alt: "Gold kicks from its own 35 on the right. Its other players line up at Blue's 40. Blue's setup zone is between its 35 and 30. The landing zone is between Blue's 20 and the goal line.",
          marks: [
            { type: "band", from: 0, to: 20, as: "zone", label: "Landing zone" },
            { type: "band", from: 30, to: 35, as: "gain" },
            { type: "line", yard: 40, as: "plain" },
            { type: "label", yard: 31, row: 0.36, text: "Blue" },
            { type: "label", yard: 47, row: 0.36, text: "Gold" },
            { type: "path", from: 65, to: 11, how: "kick" },
            { type: "spot", yard: 65, label: "Kicker" },
          ],
        },
        rules: ["6-1-2"],
      },
      {
        heading: "Where the ball goes next",
        text: [
          "The kicking team wants the ball to land in the landing zone, from the 20 to the goal line. If the receiver catches it in the end zone and does not run it out, he “downs” it: the play is over there. That is a touchback, and the ball comes out to a set spot.",
        ],
        points: [
          "The receiver runs it back: the drive starts where he is tackled.",
          "The kick lands in the landing zone and is then downed in the end zone: the drive starts at the 20.",
          "The kick reaches the end zone in the air and is downed there: the drive starts at the 35.",
        ],
        rules: ["6-1-5", "11-6"],
      },
      {
        heading: "Onside kick",
        text: [
          "This is a short kick that the kicking team tries to recover itself. The team must declare it first, so there is no surprise. Teams use it when they are behind and running out of time.",
        ],
        rules: ["6-1-6"],
      },
    ],
  },
  {
    id: "quarters",
    topicId: "basics",
    name: "Quarters, halves, and overtime",
    tab: "Quarters",
    summary: "How long a game lasts, and what happens in a tie.",
    sections: [
      {
        heading: "Four quarters",
        text: [
          "A game has four 15-minute quarters. The clock stops often, so a game takes much longer than an hour. Halftime is 13 minutes.",
          "Teams swap ends after the first and third quarters, but the drive continues. After halftime, a new kickoff starts the second half.",
        ],
        rules: ["4-1-1", "4-1-3", "4-2-3"],
      },
      {
        heading: "Who gets the ball first",
        text: [
          "The winner of a coin toss chooses. He can take the ball, kick, pick an end to defend, or leave his choice for the second half.",
        ],
        rules: ["4-2-2"],
      },
      {
        heading: "Breaks in play",
        text: [],
        points: [
          "Each team gets three timeouts in each half.",
          "The clock stops by itself with two minutes left in each half. This is the two-minute warning.",
          "Between plays, the team with the ball has 40 seconds to start the next one. After many stoppages it has 25.",
        ],
        rules: ["3-41", "4-5-1", "4-6-1", "4-6-2"],
      },
      OVERTIME,
    ],
  },
];

export const GUIDES: Guide[] = [...BASICS_GUIDES];
export const guideById: Record<string, Guide> = Object.fromEntries(GUIDES.map((l) => [l.id, l]));
