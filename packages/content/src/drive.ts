import { spotName, type FieldFigure, type FieldMark, type Movement, type Yard } from "./wholeField";

export interface DrivePlay {
  /** Permanent. Links use it. */
  id: string;
  kind: "kickoff" | "scrimmage" | "try";
  /** What the team with the ball called. */
  call: string;
  how: Movement;
  /** For a kickoff, the spot of the kick. For any other play, it must match the end of the play before. */
  from: Yard;
  /** Where the ball was when it was kicked, if that is behind the start of the play. */
  kickedFrom?: Yard;
  /** Where a pass was aimed or a kick came down, when that is not where the play ended. */
  target?: Yard;
  /** Where the ball was dead. */
  to: Yard;
  /** Points for Blue. */
  points?: number;
  result: string;
  why: string;
  /** A term that this play teaches, in one or two sentences. */
  learn?: string;
}

/** A made-up drive. The teams and results are not from a real game. */
export const DRIVE: DrivePlay[] = [
  {
    id: "kickoff",
    kind: "kickoff",
    call: "Gold kicks off to Blue",
    how: "kick",
    from: 65,
    target: 8,
    to: 30,
    result: "Blue catches the kick at its own 8 and runs it back to its own 30.",
    why: "A kickoff starts the game, the second half, and play after most scores. Gold kicks from its own 35, so Blue starts far from the end zone it wants to reach.",
    learn:
      "“Own 30” means 30 yards from the goal line that Blue defends. Blue has 70 yards to go. Here Blue moves from left to right, as on TV. In the drawings of single plays, the offense moves up the screen.",
  },
  {
    id: "first-run",
    kind: "scrimmage",
    call: "Run up the middle",
    how: "run",
    from: 30,
    to: 34,
    result: "Gain of 4.",
    why: "A run rarely loses the ball, and even a few yards make the next downs easier.",
    learn:
      "Blue gets four tries, called downs, to gain 10 yards. “1st & 10” means the first try, with 10 yards to go. The blue line is where the play starts. The yellow line is the line to gain, 10 yards ahead.",
  },
  {
    id: "incomplete",
    kind: "scrimmage",
    call: "Pass down the field",
    how: "incomplete",
    from: 34,
    target: 46,
    to: 34,
    result: "Incomplete. Nobody catches it, so the ball goes back to the own 34.",
    why: "The run left only 6 yards to go, so Blue can try for more. If this misses, Blue still has third down.",
    learn: "An incomplete pass gains nothing, but it still uses up a down.",
  },
  {
    id: "third-and-six",
    kind: "scrimmage",
    call: "Quick pass over the middle",
    how: "pass",
    from: 34,
    to: 43,
    result: "Gain of 9. First down.",
    why: "Six yards is a lot to ask of a run, so both teams expect a pass. The receiver runs just past the line to gain before he turns, so a catch is enough.",
    learn:
      "Blue reached the yellow line, so it earns a first down: four new tries. A miss here would have left only fourth down, which is why third down is the one to watch.",
  },
  {
    id: "play-action",
    kind: "scrimmage",
    call: "Fake the run, then pass deep",
    how: "pass",
    from: 43,
    to: 60,
    result: "Gain of 17. First down, and Blue is over midfield.",
    why: "Blue has shown that it runs on 1st & 10. The fake makes Gold's defenders step forward to stop a run, and that leaves room behind them.",
    learn: "A fake handoff followed by a pass is called play-action.",
  },
  {
    id: "outside-run",
    kind: "scrimmage",
    call: "Run to the outside",
    how: "run",
    from: 60,
    to: 63,
    result: "Gain of 3.",
    why: "Blue's last run went up the middle. This one goes around the defenders who gather there.",
    learn: "Past midfield the numbers count down. “Gold's 40” is 40 yards from the end zone Blue attacks.",
  },
  {
    id: "short-pass",
    kind: "scrimmage",
    call: "Short pass to the running back",
    how: "pass",
    from: 63,
    to: 69,
    result: "Gain of 6.",
    why: "Blue does not need all seven yards here. A safe throw makes third down short.",
  },
  {
    id: "stuffed",
    kind: "scrimmage",
    call: "Run up the middle",
    how: "run",
    from: 69,
    to: 69,
    result: "No gain. Gold stops the runner at the line.",
    why: "One yard favors a run. Gold knows that too, so it crowds the line and wins this one.",
  },
  {
    id: "go-for-it",
    kind: "scrimmage",
    call: "Go for it with another run",
    how: "run",
    from: 69,
    to: 72,
    result: "Gain of 3. First down.",
    why: "Blue could kick a field goal: 3 points for a kick between the posts. From here that is a long one, about 48 or 49 yards. Blue needs only one yard to keep its chance at a touchdown, worth 6. If the run fails, Gold gets the ball right here.",
    learn:
      "Fourth down is the last try. Teams can go for it, kick a field goal, or punt, which means kicking the ball far away to the other team.",
  },
  {
    id: "to-the-red-zone",
    kind: "scrimmage",
    call: "Pass down the middle",
    how: "pass",
    from: 72,
    to: 91,
    result: "Gain of 19. First down at Gold's 9.",
    why: "Gold just crowded the line to stop two runs. Blue throws over those defenders.",
    learn: "The last 20 yards before the end zone are called the red zone.",
  },
  {
    id: "first-and-goal",
    kind: "scrimmage",
    call: "Run off the right side",
    how: "run",
    from: 91,
    to: 95,
    result: "Gain of 4.",
    why: "A run gains a few yards with little risk, and it leaves three more tries.",
    learn:
      "The goal line is closer than 10 yards, so there is no yellow line. Blue must score in four downs. That is “1st & goal”.",
  },
  {
    id: "thrown-away",
    kind: "scrimmage",
    call: "Pass into the end zone",
    how: "incomplete",
    from: 95,
    target: 106,
    to: 95,
    result:
      "Incomplete. A defender is close to every receiver, so the quarterback throws the ball out of reach.",
    why: "If a Gold player caught the pass, that would be an interception, and Gold would have the ball. A pass that nobody can catch costs only a down.",
  },
  {
    id: "touchdown",
    kind: "scrimmage",
    call: "Quick pass into the end zone",
    how: "pass",
    from: 95,
    to: 104,
    points: 6,
    result: "Touchdown. Six points.",
    why: "Blue throws because five yards is a long way for a run this close to the goal. If it fails, a short field goal is still there on fourth down.",
    learn: "The ball only has to reach the goal line while a player has it.",
  },
  {
    id: "extra-point",
    kind: "try",
    call: "Kick the extra point",
    how: "kick",
    from: 85,
    target: 110,
    to: 110,
    points: 1,
    result: "Good. One more point.",
    why: "After a touchdown, a team gets one try for more. The usual choice is this kick for 1 point. The play starts at the 15, and the kick is made about 7 yards farther back. A run or pass from the 2 is worth 2 points, but it is harder.",
    kickedFrom: 77,
  },
  {
    id: "kick-back",
    kind: "kickoff",
    call: "Blue kicks off to Gold",
    how: "kick",
    from: 35,
    target: 94,
    to: 71,
    result: "Gold runs the kick back to its own 29. Its drive starts there.",
    why: "The team that scored gives up the ball. Each team gets its turn, and each turn is called a drive.",
  },
];

export interface DriveStep {
  play: DrivePlay;
  /** 1 to 4, or null for a kick that is not a down. */
  down: number | null;
  /** Where Blue needs to get for a new first down. Null when a play has no line to gain. */
  lineToGain: Yard | null;
  /** The goal line is the line to gain. */
  goalToGo: boolean;
  /** "3rd & 6", "1st & goal", or "Kickoff". */
  situation: string;
  /** Where the play starts, in words. */
  spot: string;
  /** Blue's score after the play. Gold does not score in this drive. */
  score: number;
}

const ORDINALS = ["1st", "2nd", "3rd", "4th"];

/** Work out the down, distance, and score for each play, so that the data can't contradict the rules. */
export function driveSteps(plays: DrivePlay[]): DriveStep[] {
  let down = 1;
  let lineToGain: Yard | null = null;
  let score = 0;
  return plays.map((play) => {
    score += play.points ?? 0;
    const at = spotName(play.from);
    const spot = at[0].toUpperCase() + at.slice(1);
    if (play.kind !== "scrimmage") {
      down = 1;
      lineToGain = null;
      const situation = play.kind === "kickoff" ? "Kickoff" : "Extra point";
      return { play, down: null, lineToGain: null, goalToGo: false, situation, spot, score };
    }
    lineToGain ??= Math.min(play.from + 10, 100);
    const goalToGo = lineToGain === 100;
    const situation = `${ORDINALS[down - 1]} & ${goalToGo ? "goal" : lineToGain - play.from}`;
    const step = { play, down, lineToGain, goalToGo, situation, spot, score };
    if (play.to >= lineToGain) {
      down = 1;
      lineToGain = null;
    } else down += 1;
    return step;
  });
}

export const DRIVE_STEPS = driveSteps(DRIVE);

export const playIndex = (id?: string) => DRIVE.findIndex((p) => p.id === id);

/** Shorter moves show as a shaded gain only. An arrow would be too small to read. */
const ARROW_FROM = 8;

/** What the scoreboard says after a play: the start of the next one. */
export function afterStep(
  steps: DriveStep[],
  index: number,
): Pick<DriveStep, "situation" | "spot" | "score"> {
  const { score, play } = steps[index];
  const next = steps[index + 1];
  if (next) return { situation: next.situation, spot: next.spot, score };
  const spot = spotName(play.to);
  return { situation: "Gold's 1st & 10", spot: spot[0].toUpperCase() + spot.slice(1), score };
}

/** Rules that the drive depends on. */
export const DRIVE_RULES = ["3-8-2", "3-8-3", "3-35-3", "6-1-2", "8-1-4", "11-2-1", "11-3-2"];

/** The picture of one step: the lines the reader sees on TV, how the ball moved, and the drive so far. */
export function stepFigure(steps: DriveStep[], index: number): FieldFigure {
  const { play, down, lineToGain, goalToGo, situation, spot } = steps[index];
  const { from, to, target, how } = play;
  const marks: FieldMark[] = [];
  if (down) {
    for (const { play: p } of steps.slice(0, index))
      if (p.kind === "scrimmage" && p.to > p.from)
        marks.push({ type: "path", from: p.from, to: p.to, how: "run", past: true });
    // Yards in the end zone don't count.
    const end = Math.min(to, 100);
    if (end !== from)
      marks.push({ type: "band", from, to: end, as: "gain", label: `${end > from ? "+" : ""}${end - from}` });
    marks.push({ type: "line", yard: from, as: "scrimmage" });
    if (lineToGain && !goalToGo) marks.push({ type: "line", yard: lineToGain, as: "gain" });
  }
  if (target !== undefined || Math.abs(to - from) >= ARROW_FROM)
    marks.push({ type: "path", from: play.kickedFrom ?? from, to: target ?? to, how });
  // A kick that comes down and is then run back.
  if (play.kind === "kickoff" && target !== undefined)
    marks.push({ type: "path", from: target, to, how: "run" });
  return { alt: `${situation}. ${spot}. ${play.call}. ${play.result}`, marks, ball: to };
}
