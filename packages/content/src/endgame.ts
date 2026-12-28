import type { FieldFigure, FieldMark, Yard } from "./wholeField";

/* A small example of the end of a game. Every pass is caught, so that the reader can study the clock. The times
   are teaching numbers, not measurements. */

/** Seconds from the snap until a short catch ends. */
export const CATCH = 6;
/** Seconds to run to the line and snap again while the clock runs. */
export const LINE_UP = 15;
/** A kick is this much longer than the distance to the goal line. */
export const KICK_EXTRA = 18;
/** The example stops offering passes after this many. */
export const MAX_PASSES = 3;
/** A team that waits calls its timeout with this many seconds left. */
export const LAST_MOMENT = 3;

export type ChoiceId = "middle" | "sideline" | "timeout" | "spike" | "hurry" | "wait" | "kick";

export interface Endgame {
  seconds: number;
  running: boolean;
  timeouts: number;
  /** Yards from Blue's goal line. */
  yard: Yard;
  down: number;
  lineToGain: Yard;
  passes: number;
  /** The clock is running and the ball must be snapped, so only a pass is left. */
  hurrying: boolean;
  end: "kick" | "expired" | null;
}

export interface Choice {
  id: ChoiceId;
  name: string;
  /** What the choice trades, before the reader picks it. */
  hint: string;
}

export interface EndgameStep {
  choice: Choice;
  before: Endgame;
  after: Endgame;
  /** The sum, such as "0:40 − 6 seconds = 0:34". */
  math: string;
  /** What happened and why it matters. */
  text: string;
}

export const ENDGAME_SCORE = { blue: 20, gold: 23 };
export const ENDGAME_START: Endgame = {
  seconds: 40,
  running: false,
  timeouts: 1,
  yard: 60,
  down: 1,
  lineToGain: 70,
  passes: 0,
  hurrying: false,
  end: null,
};

export const CHOICES: Record<ChoiceId, Choice> = {
  middle: {
    id: "middle",
    name: "Throw over the middle",
    hint: "12 yards, but the tackle is in bounds, so the clock keeps running.",
  },
  sideline: {
    id: "sideline",
    name: "Throw to the sideline",
    hint: "Only 6 yards, but the receiver steps out of bounds and the clock stops.",
  },
  timeout: { id: "timeout", name: "Call timeout", hint: "Stops the clock now. You have only one." },
  spike: {
    id: "spike",
    name: "Spike the ball",
    hint: "Run to the line and throw the ball into the ground. It costs about 15 seconds and a down.",
  },
  hurry: {
    id: "hurry",
    name: "Hurry and throw again",
    hint: "Keep the timeout and the down. Lining up still costs about 15 seconds.",
  },
  wait: {
    id: "wait",
    name: "Let the clock run, then call timeout",
    hint: "Stop it at 0:03, so that your kick is the last play.",
  },
  kick: {
    id: "kick",
    name: "Kick the field goal",
    hint: "Good for 3 points and a tie. A miss almost surely loses the game.",
  },
};

export const clockText = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
export const kickLength = (s: Endgame) => 100 - s.yard + KICK_EXTRA;

export function choicesFor(s: Endgame): Choice[] {
  if (s.end) return [];
  const passes: ChoiceId[] = s.passes < MAX_PASSES ? ["middle", "sideline"] : [];
  if (s.hurrying) return passes.map((id) => CHOICES[id]);
  if (!s.running) return [...(s.seconds > CATCH ? passes : []), "kick" as const].map((id) => CHOICES[id]);
  const ids: ChoiceId[] = ["spike"];
  if (s.timeouts > 0) ids.unshift("timeout");
  if (passes.length) ids.push("hurry");
  if (s.timeouts > 0 && s.seconds > LAST_MOMENT) ids.push("wait");
  return ids.map((id) => CHOICES[id]);
}

/** Why the reader can only kick. Null when there is something else to choose. */
export function whyOnlyKick(s: Endgame): string | null {
  if (
    s.running ||
    choicesFor(s)
      .map((c) => c.id)
      .join() !== "kick"
  )
    return null;
  return s.seconds <= CATCH
    ? `Only the kick is left. A throw takes about ${CATCH} seconds, and the clock shows ${clockText(s.seconds)}.`
    : `Only the kick is left, because this example stops at ${MAX_PASSES} passes. With ${clockText(s.seconds)} left, a real team would often throw for the end zone first. A touchdown wins.`;
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;
const minus = (from: number, less: number) =>
  `${clockText(from)} − ${less} seconds = ${clockText(from - less)}`;
const expired = (s: Endgame): Endgame => ({ ...s, seconds: 0, running: false, end: "expired" });

function pass(s: Endgame, gain: number, inBounds: boolean): Omit<EndgameStep, "choice" | "before"> {
  const yard = s.yard + gain;
  const firstDown = yard >= s.lineToGain;
  const after: Endgame = {
    ...s,
    seconds: s.seconds - CATCH,
    running: inBounds,
    hurrying: false,
    yard,
    down: firstDown ? 1 : s.down + 1,
    lineToGain: firstDown ? Math.min(yard + 10, 100) : s.lineToGain,
    passes: s.passes + 1,
  };
  if (after.seconds <= 0)
    return {
      after: expired(s),
      math: `${clockText(s.seconds)} is not enough`,
      text: "Time runs out during the play.",
    };
  // Without a timeout, a spike is the only way to stop the clock, and it takes too long.
  if (after.running && !after.timeouts && after.seconds <= LINE_UP)
    return {
      after: expired(after),
      math: minus(s.seconds, CATCH),
      text: `He is tackled in bounds, and the clock keeps running. You have no timeout, and a spike takes about ${LINE_UP} seconds, so the game ends.`,
    };
  return {
    after,
    math: minus(s.seconds, CATCH),
    text: inBounds
      ? "He is tackled in bounds. The clock keeps running, so you must act now."
      : "He steps out of bounds. This late in the game, the clock waits for the next snap.",
  };
}

function apply(s: Endgame, id: ChoiceId): Omit<EndgameStep, "choice" | "before"> {
  switch (id) {
    case "middle":
      return pass(s, 12, true);
    case "sideline":
      return pass(s, 6, false);
    case "timeout":
      return {
        after: { ...s, running: false, timeouts: s.timeouts - 1 },
        math: `${clockText(s.seconds)} − 0 seconds = ${clockText(s.seconds)}`,
        text: "The clock stops at once. That saves about 15 seconds against a spike, but you can't stop it this way again.",
      };
    case "wait":
      return {
        after: { ...s, running: false, timeouts: s.timeouts - 1, seconds: LAST_MOMENT },
        math: minus(s.seconds, s.seconds - LAST_MOMENT),
        text:
          s.passes === 1
            ? "There was time for another throw, which would have made the kick shorter. Now there is time for one play."
            : "If Gold wants time to answer, it must spend a timeout of its own. Now there is time for one play.",
      };
    case "spike":
    case "hurry": {
      if (s.seconds <= LINE_UP)
        return {
          after: expired(s),
          math: `${clockText(s.seconds)} is less than ${LINE_UP} seconds`,
          text: "The clock reaches zero while your team runs to the line.",
        };
      const seconds = s.seconds - LINE_UP;
      return id === "spike"
        ? {
            after: { ...s, seconds, running: false, down: s.down + 1 },
            math: minus(s.seconds, LINE_UP),
            text: "The spike counts as an incomplete pass. The clock stops, and you lose a down.",
          }
        : {
            after: { ...s, seconds, hurrying: true },
            math: minus(s.seconds, LINE_UP),
            text: "Your team is at the line and the clock is still running. There is no time to bring in the kicker.",
          };
    }
    case "kick":
      return {
        after: { ...s, end: "kick" },
        math: `${100 - s.yard} + ${KICK_EXTRA} = ${kickLength(s)} yards`,
        text: "Yards to the goal line, plus 10 for the end zone and about 8 back to where the holder kneels.",
      };
  }
}

/** Follow the choices from the start. It stops at the first one that isn't possible. */
export function playEndgame(ids: string[]): EndgameStep[] {
  const steps: EndgameStep[] = [];
  let state = ENDGAME_START;
  for (const id of ids) {
    const choice = choicesFor(state).find((c) => c.id === id);
    if (!choice) break;
    const step = { choice, before: state, ...apply(state, choice.id) };
    steps.push(step);
    state = step.after;
  }
  return steps;
}
export const knownChoices = (ids: string[]): string[] => playEndgame(ids).map((s) => s.choice.id);

/** What the reader's choices led to, in plain sentences. No result is given for the kick itself. */
export function endgameSummary(s: Endgame): { title: string; text: string[] } {
  if (s.end === "expired")
    return {
      title: "Time ran out",
      text: [
        "Blue never got to kick, and Gold wins.",
        "When the clock is running, first ask how you will stop it. A spike needs about 15 seconds.",
      ],
    };
  const length = kickLength(s);
  const shorter = kickLength(ENDGAME_START) - length;
  return {
    title: `A ${length}-yard try with ${clockText(s.seconds)} left`,
    text: [
      shorter
        ? `That is ${plural(shorter, "yard")} shorter than a kick from where you started.`
        : "This is the longest kick you could choose. You had time to get closer.",
      s.seconds <= LAST_MOMENT
        ? "If it is good, the game is tied and Gold has almost no time to answer."
        : `If it is good, the game is tied. Gold then gets the ball with less than ${plural(s.seconds, "second")} to answer, because the kick takes a few.`,
      s.timeouts
        ? "You still have your timeout. It is worth nothing after the game."
        : "You used your timeout, so it did its job.",
    ],
  };
}

const ORDINALS = ["1st", "2nd", "3rd", "4th"];
export const downText = (s: Endgame) =>
  `${ORDINALS[s.down - 1]} & ${s.lineToGain === 100 ? "goal" : s.lineToGain - s.yard}`;

export function endgameFigure(steps: EndgameStep[]): FieldFigure {
  const last = steps.at(-1);
  const s = last?.after ?? ENDGAME_START;
  const marks: FieldMark[] = [];
  if (last && last.after.yard !== last.before.yard) {
    const { yard: from } = last.before;
    marks.push({ type: "band", from, to: s.yard, as: "gain", label: `+${s.yard - from}` });
    marks.push({ type: "path", from, to: s.yard, how: "pass" });
  }
  marks.push({ type: "line", yard: s.yard, as: "scrimmage" });
  // The goal line is the line to gain, so there is no yellow line, as in the Basics drive.
  if (s.end !== "kick" && s.lineToGain < 100) marks.push({ type: "line", yard: s.lineToGain, as: "gain" });
  if (s.end === "kick") marks.push({ type: "path", from: s.yard - 8, to: 110, how: "kick" });
  return {
    alt: `Blue has the ball on Gold's ${100 - s.yard}, with ${clockText(s.seconds)} left.`,
    marks,
    ball: s.end === "kick" ? s.yard - 8 : s.yard,
    crop: [48, 110],
  };
}

/** One good way to play it: a short kick, with almost no time left for Gold. */
export const GOOD_WAY: ChoiceId[] = ["middle", "hurry", "middle", "wait", "kick"];
