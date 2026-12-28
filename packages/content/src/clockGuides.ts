import type { Guide } from "./guides";
import { OVERTIME } from "./overtime";

export const CLOCK_GUIDES: Guide[] = [
  {
    id: "clock-stops",
    topicId: "clock",
    name: "When the clock stops",
    tab: "Stops",
    summary:
      "Some plays stop the game clock, and others let it run. That decides which plays teams call late.",
    sections: [
      {
        heading: "Two clocks",
        text: [
          "The game clock counts down the 15 minutes of each quarter. The play clock counts down to the next snap.",
          "The team with the ball gets 40 seconds from the end of a play, or 25 after a stoppage such as a timeout or a penalty. If it is too slow, that is delay of game, and it costs 5 yards.",
        ],
        rules: ["4-6"],
      },
      {
        heading: "The clock stops after",
        text: [],
        points: [
          "An incomplete pass.",
          "A runner or a ball that goes out of bounds.",
          "A score.",
          "A change of possession, such as a punt or an interception.",
          "A play with a penalty.",
          "A timeout, an injury, or the two-minute warning.",
        ],
        rules: ["4-4"],
      },
      {
        heading: "The clock keeps running after",
        text: ["In the NFL, a first down does not stop the clock. College rules differ."],
        points: ["A tackle in bounds.", "A sack, which is a tackle of the quarterback before he throws."],
        rules: ["4-4"],
      },
      {
        heading: "Out of bounds only helps late",
        text: [
          "For most of the game, the clock starts again as soon as the officials reset the ball. So stepping out of bounds saves only a few seconds.",
          "After the two-minute warning of the first half, and in the last five minutes of the game, the clock waits for the next snap. That is when receivers run for the sideline.",
        ],
        rules: ["4-3"],
      },
      {
        heading: "What each team wants",
        text: [
          "The team that is ahead wants the clock to run. It calls runs and stays in bounds. The team that is behind wants the clock to stop. It throws toward the sidelines.",
        ],
      },
    ],
  },
  {
    id: "timeouts",
    topicId: "clock",
    name: "Timeouts and the two-minute warning",
    tab: "Timeouts",
    summary: "Why coaches save timeouts, and why the last two minutes feel different.",
    sections: [
      {
        heading: "Three per half",
        text: [
          "Each team gets three timeouts in each half. Unused ones do not carry over. A team gets two in overtime of a regular season game.",
          "A timeout lasts two minutes, or 30 seconds in some cases. One team can't call two in a row before the same play.",
        ],
        rules: ["4-5-1"],
      },
      {
        heading: "What one timeout is worth",
        text: [
          "A team that is ahead can let up to about 40 seconds run between plays. When the defense calls a timeout, it saves that time. This is why wasting one early can hurt later.",
        ],
      },
      {
        heading: "The two-minute warning",
        text: [
          "The clock stops by itself with two minutes left in each half. For the team that is behind, it works like a free timeout. Some rules also change after it.",
        ],
        rules: ["3-41", "4-4"],
      },
      OVERTIME,
    ],
  },
  {
    id: "kneel-down",
    topicId: "clock",
    name: "Kneeling to win",
    tab: "Kneeling",
    summary: "How a team that is ahead can end the game without a real play.",
    sections: [
      {
        heading: "What you see",
        text: [
          "The team that is ahead stands close together around the quarterback. He takes the snap and drops to one knee. The play is over at once, and the clock keeps running.",
          "Each kneel loses a yard or two. In return, a fumble is very unlikely. This is called the victory formation.",
        ],
        rules: ["7-2-1"],
      },
      {
        heading: "The arithmetic",
        text: [
          "A kneel takes about 2 seconds. Then the team waits for most of the 40-second play clock. With a new first down it can kneel three times and never needs a fourth down.",
          "The defense can stop that waiting only with a timeout. Each timeout it has left takes away one 40-second wait.",
        ],
        points: [
          "Defense has no timeouts: 3 kneels and 3 waits use 126 seconds. The game is over from about 2:00.",
          "One timeout: 86 seconds, so from about 1:26.",
          "Two timeouts: 46 seconds, so from about 0:46.",
          "Three timeouts: 6 seconds, so almost never.",
        ],
      },
      {
        heading: "One more first down ends it",
        text: [
          "This is why a run for a first down with two minutes left can be the biggest play of the game. The other team might never touch the ball again.",
        ],
      },
    ],
  },
  {
    id: "spike-and-runoff",
    topicId: "clock",
    name: "Spikes and the 10-second runoff",
    tab: "Spikes",
    summary: "A legal way to stop the clock, and a rule that punishes the illegal ways.",
    sections: [
      {
        heading: "The spike",
        text: [
          "The quarterback takes the snap and at once throws the ball into the ground. It counts as an incomplete pass, so the clock stops. It also costs a down.",
          "It must be right after the snap. A delayed spike is illegal.",
        ],
        rules: ["8-2-1"],
      },
      {
        heading: "Why teams run to the line",
        text: [
          "After a tackle in bounds, the clock runs until the next snap. With no timeouts left, everyone must get to the line first. That can take 15 seconds or more.",
        ],
      },
      {
        heading: "The 10-second runoff",
        text: [
          "After the two-minute warning, a team could commit a foul on purpose to stop a running clock. To prevent that, officials take 10 seconds off the clock as well.",
          "The offense can spend a timeout to avoid the runoff. The defense can also say no to it.",
        ],
        rules: ["4-7"],
      },
      {
        heading: "A flinch can end the game",
        text: [
          "Picture 0:08 left, the clock running, and no timeouts. A guard moves too early, which is a false start. The runoff takes 10 seconds, and only 8 are left. The game is over.",
        ],
        rules: ["4-7-1"],
      },
      {
        heading: "One play after zero",
        text: [
          "A half can't end on a foul by the defense if the offense wants one more play. It gets an untimed down: a play with no time on the clock.",
        ],
        rules: ["4-8-2"],
      },
    ],
  },
  {
    id: "go-for-it",
    topicId: "clock",
    name: "When to go for it",
    tab: "Going for it",
    summary: "What a coach weighs on fourth down, and how often teams take the risk.",
    sections: [
      {
        heading: "Four things to weigh",
        text: ["There is no single right answer. These are the main factors:"],
        points: [
          "Distance. One yard is much easier than eight.",
          "Field position. A failed try gives the other team the ball right there.",
          "Score and time. A team that is behind late often has to go for it.",
          "The kicker. A field goal is about 17 or 18 yards longer than the distance to the goal line.",
        ],
      },
      {
        heading: "The same try, two different risks",
        text: [
          "If Blue fails at its own 30, Gold needs only 30 yards for a touchdown. If Blue fails at Gold's 35, Gold needs 65 yards. That is one reason teams take more risks in the other half of the field.",
        ],
        figure: {
          alt: "Two failed fourth downs. From Blue's own 30, Gold has 30 yards to go. From Gold's 35, Gold has 65 yards to go.",
          marks: [
            { type: "spot", yard: 30, label: "Gold needs 30" },
            { type: "spot", yard: 65, label: "Gold needs 65" },
          ],
        },
      },
      {
        heading: "Teams go more often now",
        text: [
          "In the 2025 regular season, teams went for it on 882 of 3,793 fourth downs. That is 23.3%, against 11.9% in 1999. On 4th and 1, they went 76% of the time.",
        ],
      },
    ],
    cites: [{ field: "sections", source: "vertize-fourth-down", season: 2025 }],
  },
  {
    id: "replay",
    topicId: "clock",
    name: "Challenges and replay",
    tab: "Replay",
    summary: "What the red flag means, what video can change, and what it can't.",
    sections: [
      {
        heading: "The red flag",
        text: [
          "A coach who thinks a call is wrong throws a red flag before the next snap. That is a challenge, and officials then look at the video.",
          "The team must have a timeout to risk. If the challenge fails, it loses that timeout. Each team has at least two challenges. It gets a third if at least one succeeds.",
        ],
        rules: ["15"],
      },
      {
        heading: "When coaches can't challenge",
        text: ["Replay officials start the reviews in these cases, so the coach does not need to:"],
        points: [
          "After the two-minute warning of either half.",
          "Scoring plays and tries.",
          "Turnovers.",
          "Overtime.",
        ],
        rules: ["15"],
      },
      {
        heading: "What video can change",
        text: ["The video must be clear and obvious. If it is not, the call stands."],
        points: [
          "Was it a catch? Who recovered the ball?",
          "Was the runner down before he lost the ball?",
          "Did the ball reach the goal line, or the line to gain?",
          "Was a player out of bounds?",
          "How much time should be on the clock?",
        ],
        rules: ["15-3-2", "15-3-3", "15-3-4", "15-3-5", "15-3-7", "15-3-9"],
      },
      {
        heading: "What it can't",
        text: [
          "Most penalty calls can't be challenged. Replay officials can help correct a few called fouls when the video is clear, such as a face mask call when nobody touched the mask.",
        ],
        rules: ["15-4", "15-9"],
      },
    ],
  },
];
