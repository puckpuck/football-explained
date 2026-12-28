import type { Guide } from "./guides";

export const PENALTY_GUIDES: Guide[] = [
  {
    id: "how-penalties-work",
    topicId: "penalties",
    name: "How penalties work",
    tab: "How they work",
    summary: "What happens between the yellow flag and the next snap.",
    sections: [
      {
        heading: "A foul and its cost",
        text: [
          "A foul is a broken rule. A penalty is what it costs, usually 5, 10, or 15 yards. An official throws a yellow flag to mark the foul.",
        ],
      },
      {
        heading: "A foul by the offense",
        text: [
          "The ball moves back, and the team usually plays the same down again. So 2nd & 7 with a 10-yard penalty becomes 2nd & 17.",
          "A few fouls also use up the down. Intentional grounding is one.",
        ],
        figure: {
          alt: "Second and 7 at Blue's own 45. A 10-yard penalty makes it 2nd and 17 at the own 35.",
          crop: [25, 75],
          marks: [
            { type: "band", from: 45, to: 35, as: "gain", label: "−10" },
            { type: "line", yard: 45, as: "plain", label: "Before" },
            { type: "line", yard: 35, as: "scrimmage" },
            { type: "line", yard: 52, as: "gain" },
            { type: "spot", yard: 35 },
          ],
        },
      },
      {
        heading: "A foul by the defense",
        text: [
          "The ball moves forward, and most fouls also give the offense a first down. That can hurt more than the yards.",
          "These do not give one, unless the yards are enough:",
        ],
        points: [
          "Offside, encroachment, and neutral zone infraction.",
          "Delay of game, too many players, and an extra timeout.",
          "Running into the kicker.",
          "An illegal formation by the defense on a kick.",
        ],
        figure: {
          alt: "Second and 7 at Blue's own 45. A 5-yard penalty with a first down makes it 1st and 10 at midfield.",
          crop: [25, 75],
          marks: [
            { type: "band", from: 45, to: 50, as: "gain", label: "+5" },
            { type: "line", yard: 45, as: "plain", label: "Before" },
            { type: "line", yard: 50, as: "scrimmage" },
            { type: "line", yard: 60, as: "gain" },
            { type: "spot", yard: 50 },
          ],
        },
        rules: ["14-1-2"],
      },
      {
        heading: "Half the distance",
        text: [
          "A penalty can't move the ball more than half the way to the goal line. From the 8, a 15-yard penalty moves it only 4 yards.",
        ],
        figure: {
          alt: "The ball is on Gold's 8. A 15-yard penalty moves it only to Gold's 4.",
          crop: [75, 110],
          marks: [
            { type: "band", from: 92, to: 96, as: "gain", label: "+4" },
            { type: "line", yard: 92, as: "plain", label: "Before" },
            { type: "line", yard: 96, as: "scrimmage" },
            { type: "spot", yard: 96 },
          ],
        },
        rules: ["14-2-1"],
      },
    ],
  },
  {
    id: "accept-or-decline",
    topicId: "penalties",
    name: "Accept, decline, or offset",
    tab: "Decline",
    summary: "Why a team sometimes says no to free yards.",
    sections: [
      {
        heading: "Why say no?",
        text: [
          "The team that was fouled can refuse almost any penalty and keep the result of the play. It takes whichever is better.",
          "On 3rd & 8, the defense is offside, but the offense gains 12 yards. The gain is a first down. The penalty is only 5 yards, so the offense declines it.",
        ],
        figure: {
          alt: "Third and 8 at Blue's own 40. The play reaches Gold's 48, past the line to gain. The penalty would reach only the own 45.",
          crop: [30, 70],
          marks: [
            { type: "line", yard: 40, as: "scrimmage" },
            { type: "line", yard: 48, as: "gain" },
            { type: "line", yard: 45, as: "plain", label: "Penalty" },
            { type: "path", from: 40, to: 52, how: "pass" },
            { type: "spot", yard: 52, label: "The play" },
          ],
        },
        rules: ["14-1-1"],
      },
      {
        heading: "The defense declines too",
        text: [
          "The offense is called for holding on 3rd & 10, and the pass is incomplete anyway. If the defense says no, it is fourth down, and the offense will probably punt. If it says yes, the offense gets another try on 3rd & 20.",
        ],
        rules: ["14-1-1"],
      },
      {
        heading: "Both teams foul",
        text: [
          "The fouls usually cancel, and the down is played again. That is called offsetting. Nobody can decline.",
          "There are exceptions. If one team's foul costs 15 yards and the other's costs only 5, only the 15 counts, unless the smaller one also gives a first down or takes away a down.",
        ],
        rules: ["14-5-1"],
      },
      {
        heading: "One team fouls twice",
        text: ["The other team picks one. It usually does not get both."],
        rules: ["14-1-3"],
      },
      {
        heading: "A player is sent off",
        text: [
          "For a flagrant act, officials can remove a player from the game. The referee signals it with his thumb.",
        ],
      },
    ],
  },
];
