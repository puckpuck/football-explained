import { downLabel, enforce, penaltyById, type DownState } from "./penalties";
import { spotName, type FieldFigure } from "./wholeField";

export type Answer = "accept" | "decline";

/** A play with a flag. The team that was fouled takes the penalty or keeps the play. The plays are made up. */
export interface FlagCall {
  /** Permanent. Links use it. */
  id: string;
  before: DownState;
  /** Yards that the play gained. */
  gain: number;
  how: "pass" | "run";
  /** Id of a penalty. */
  foul: string;
  /** What happened, in plain sentences. */
  text: string;
  /** What most teams do, or "close" when good coaches could differ. */
  best: Answer | "close";
  /** What each answer means for the team that chooses. */
  why: Record<Answer, string>;
}

export const FLAG_CALLS: FlagCall[] = [
  {
    id: "free-play",
    before: { down: 3, toGo: 8, yard: 40 },
    gain: 12,
    how: "pass",
    foul: "offside",
    text: "Gold is offside. The play goes on, and Blue completes a pass for 12 yards.",
    best: "decline",
    why: {
      accept: "Five yards are not enough for a first down. Blue would have to try again on 3rd & 3.",
      decline: "The pass already made a first down. Blue keeps it, and the foul costs Gold nothing.",
    },
  },
  {
    id: "stopped-anyway",
    before: { down: 3, toGo: 10, yard: 45 },
    gain: 0,
    how: "pass",
    foul: "offensive-holding",
    text: "Blue is called for holding, and the pass falls incomplete.",
    best: "decline",
    why: {
      accept: "Blue moves back 10 yards, but it gets another try on third down.",
      decline:
        "It is fourth down, and Blue will probably punt. Gold gets the ball without giving Blue another try.",
    },
  },
  {
    id: "big-gain",
    before: { down: 2, toGo: 7, yard: 45 },
    gain: 15,
    how: "pass",
    foul: "offensive-holding",
    text: "Blue is called for holding, but the pass gains 15 yards.",
    best: "accept",
    why: {
      accept: "The big gain is wiped out. Blue has a long way to go on 2nd & 17.",
      decline: "Blue keeps the 15 yards and gets a first down. Gold would be giving that away.",
    },
  },
  {
    id: "close-call",
    before: { down: 3, toGo: 10, yard: 48 },
    gain: 7,
    how: "pass",
    foul: "offensive-holding",
    text: "Blue is called for holding, and the pass gains 7 yards, 3 short of a first down.",
    best: "close",
    why: {
      accept:
        "Blue needs 20 yards on one play, which is hard. But it does get that play, and a long pass could still hurt Gold.",
      decline:
        "It is fourth down, so Gold gets the ball if Blue punts. But 3 yards is short enough that Blue could go for it.",
    },
  },
];
export const flagCallById: Record<string, FlagCall> = Object.fromEntries(FLAG_CALLS.map((c) => [c.id, c]));

/** The team that chooses is the one that was fouled. */
export const chooserOf = (c: FlagCall) => (penaltyById[c.foul].by === "offense" ? "Gold" : "Blue");

/** The next play, for each answer. */
export function outcomes({ before, gain, foul }: FlagCall): Record<Answer, DownState> {
  const yard = before.yard + gain;
  const decline =
    gain >= before.toGo
      ? { down: 1, toGo: Math.min(10, 100 - yard), yard }
      : { down: before.down + 1, toGo: before.toGo - gain, yard };
  return { accept: enforce(penaltyById[foul], before), decline };
}

export function flagCallFigure(c: FlagCall): FieldFigure {
  const { accept, decline } = outcomes(c);
  const { yard, toGo } = c.before;
  return {
    alt: `The play starts at ${spotName(yard)}. Accept: ${downLabel(accept)} at ${spotName(accept.yard)}. Decline: ${downLabel(decline)} at ${spotName(decline.yard)}.`,
    marks: [
      { type: "line", yard, as: "scrimmage" },
      { type: "line", yard: yard + toGo, as: "gain" },
      ...(c.gain ? [{ type: "path", from: yard, to: decline.yard, how: c.how } as const] : []),
      { type: "line", yard: accept.yard, as: "plain", label: "Accept" },
      { type: "spot", yard: decline.yard, label: "Decline" },
    ],
    crop: [25, 75],
  };
}
