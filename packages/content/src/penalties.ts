import { SIGNALS, signalById } from "./signals";
import { spotName, type FieldFigure } from "./wholeField";

export type PenaltyGroup =
  "Before the snap" | "During a pass" | "Blocking and running" | "Dangerous hits" | "Kicks" | "Conduct";

export interface Penalty {
  /** Permanent. Links use it. */
  id: string;
  name: string;
  /** Other names and words a reader might type. */
  words?: string;
  group: PenaltyGroup;
  /** Which side usually does it. "either" foul pages explain the defense's version in the example. */
  by: "offense" | "defense" | "either" | "kicking team" | "receiving team";
  /** The cost in a few words, for lists. */
  cost: string;
  /** Yards from the start of the play. Leave it out when the cost is not a set distance. */
  yards?: number;
  /** A foul by the defense that always gives a first down. */
  autoFirst?: boolean;
  lossOfDown?: boolean;
  what: string;
  why: string;
  who: string;
  /** An exception, or a way to tell it from a similar foul. */
  note?: string;
  /** Ids of signals, in the order he makes them. Leave it out when the research has none. */
  signals?: string[];
  /** Where the example play starts, when the usual one doesn't fit. */
  example?: {
    down?: number;
    toGo?: number;
    /** The ball moves this many yards past the line, to the spot of the foul. */
    spot?: number;
    /** The yards of the penalty count from here, in yards past the line. */
    start?: { yards: number; how: "run" | "throw" };
    /** A foul by the team that returns a kick: where it happened, and where the run ended. */
    kickReturn?: { foul: number; end: number };
  };
  /** False when the cost can't be shown as a move from one down to the next. */
  drawn?: false;
  rules: string[];
}

export const PENALTIES: Penalty[] = [
  {
    id: "false-start",
    name: "False start",
    words: "flinch move early jump",
    group: "Before the snap",
    by: "offense",
    cost: "5 yards",
    yards: 5,
    what: "A player on offense flinches or moves suddenly before the snap. The play stops at once.",
    why: "Without this rule, the offense could fake the snap to make the defense jump.",
    who: "Offensive linemen and receivers",
    note: "If the defense moved first and caused the flinch, it can be the defense's foul instead.",
    signals: ["rolling-forearms"],
    rules: ["7-4-2"],
  },
  {
    id: "offside",
    name: "Offside",
    words: "offsides jump early free play",
    group: "Before the snap",
    by: "defense",
    cost: "5 yards",
    yards: 5,
    what: "A defender is past the ball when it is snapped. The play goes on.",
    why: "Nobody gets a head start.",
    who: "Edge rushers",
    note: "The offense often throws deep on this play. If the pass works, it keeps the gain. If not, it takes the 5 yards.",
    signals: ["hands-on-hips"],
    rules: ["7-4-5", "14-1-2"],
  },
  {
    id: "encroachment",
    name: "Encroachment",
    words: "jump early contact touch",
    group: "Before the snap",
    by: "defense",
    cost: "5 yards",
    yards: 5,
    what: "A defender crosses the line and touches an opponent before the snap. The play stops at once.",
    why: "Offensive linemen can't move before the snap, so they can't protect themselves.",
    who: "Defensive linemen",
    note: "Offside looks similar, but there the play goes on.",
    signals: ["hands-on-hips"],
    rules: ["7-4-3", "14-1-2"],
  },
  {
    id: "neutral-zone-infraction",
    name: "Neutral zone infraction",
    words: "jump early flinch",
    group: "Before the snap",
    by: "defense",
    cost: "5 yards",
    yards: 5,
    what: "A defender jumps toward the line before the snap, and that makes an offensive player flinch or gives the defender a free run. The play stops at once.",
    why: "The neutral zone is the space between the two teams, as long as the ball. A defender who jumps into it can force a flinch.",
    who: "Defensive linemen",
    signals: ["hands-on-hips"],
    rules: ["7-4-4", "14-1-2"],
  },
  {
    id: "delay-of-game",
    name: "Delay of game",
    words: "play clock slow late",
    group: "Before the snap",
    by: "offense",
    cost: "5 yards",
    yards: 5,
    what: "The team with the ball does not snap it before the play clock reaches zero.",
    why: "It keeps the game moving.",
    who: "The offense, when the play call comes in late",
    signals: ["folded-arms"],
    rules: ["4-6"],
  },
  {
    id: "illegal-shift",
    name: "Illegal shift",
    words: "moving set second",
    group: "Before the snap",
    by: "offense",
    cost: "5 yards",
    yards: 5,
    what: "Players on offense change places and do not all stop for one full second before the snap.",
    why: "The defense gets a fair look at where everyone is.",
    who: "Backs, tight ends, and receivers",
    note: "One player moving alone at the snap can be legal. That is motion.",
    signals: ["two-arm-sweep"],
    rules: ["7-4-7"],
  },
  {
    id: "illegal-motion",
    name: "Illegal motion",
    words: "moving forward",
    group: "Before the snap",
    by: "offense",
    cost: "5 yards",
    yards: 5,
    what: "A player in motion is moving toward the line when the ball is snapped.",
    why: "A receiver can't get a running start.",
    who: "Receivers",
    signals: ["one-arm-sweep"],
    rules: ["7-4-8"],
  },
  {
    id: "illegal-formation",
    name: "Illegal formation",
    words: "seven on the line covered",
    group: "Before the snap",
    by: "offense",
    cost: "5 yards",
    yards: 5,
    what: "The offense lines up in a way that the rules don't allow, such as with fewer than seven players on the line.",
    why: "It keeps clear who can catch a pass.",
    who: "Receivers and offensive tackles",
    signals: ["rolling-forearms"],
    rules: ["7-5-1"],
  },
  {
    id: "too-many-players",
    name: "Too many players",
    words: "12 twelve men on the field substitution illegal substitution",
    group: "Before the snap",
    by: "either",
    cost: "5 yards",
    yards: 5,
    what: "A team has more than 11 players on the field. A substitute who enters or leaves the wrong way is a similar foul.",
    why: "It must be 11 against 11.",
    who: "Either team, often when players hurry on and off",
    signals: ["hands-on-head"],
    rules: ["5", "14-1-2"],
  },
  {
    id: "defensive-pass-interference",
    name: "Defensive pass interference",
    words: "dpi pi",
    group: "During a pass",
    by: "defense",
    cost: "First down at the spot of the foul",
    autoFirst: true,
    what: "A defender keeps a receiver from a fair chance to catch a pass that is in the air.",
    why: "Both players may try for the ball. Neither may stop the other from trying.",
    who: "Cornerbacks and safeties",
    note: "The ball goes to where the foul happened, so one flag can cost 40 yards. If it happened in the end zone, the ball usually goes to the 1-yard line.",
    signals: ["both-hands-forward"],
    example: { spot: 30 },
    rules: ["8-5"],
  },
  {
    id: "offensive-pass-interference",
    name: "Offensive pass interference",
    words: "opi pi push off pick play rub",
    group: "During a pass",
    by: "offense",
    cost: "10 yards",
    yards: 10,
    what: "A receiver gains an unfair edge on a pass, usually by pushing the defender away.",
    why: "The defender has a right to go for the ball too.",
    who: "Receivers who push off",
    signals: ["both-hands-forward"],
    rules: ["8-5"],
  },
  {
    id: "defensive-holding",
    name: "Defensive holding",
    words: "grab jersey hold",
    group: "During a pass",
    by: "defense",
    cost: "5 yards and a first down",
    yards: 5,
    autoFirst: true,
    what: "A defender grabs a receiver and slows his route.",
    why: "Receivers must be free to run their routes.",
    who: "Cornerbacks",
    signals: ["grab-wrist-fist"],
    rules: ["8-4-6"],
  },
  {
    id: "illegal-contact",
    name: "Illegal contact",
    words: "bump chuck five yards",
    group: "During a pass",
    by: "defense",
    cost: "5 yards and a first down",
    yards: 5,
    autoFirst: true,
    what: "A defender hits or blocks a receiver more than 5 yards past the line, while the quarterback is still in the pocket with the ball.",
    why: "Close to the line, defenders may bump receivers. Past that, receivers must be free to run.",
    who: "Cornerbacks and linebackers",
    signals: ["one-hand-forward"],
    rules: ["8-4-2", "8-4-3"],
  },
  {
    id: "ineligible-downfield",
    name: "Ineligible receiver downfield",
    words: "lineman illegal man downfield",
    group: "During a pass",
    by: "offense",
    cost: "5 yards",
    yards: 5,
    what: "An offensive lineman is more than 1 yard past the line before a pass is thrown.",
    why: "The defense must know who can catch the ball. A lineman far down the field looks like a run.",
    who: "Offensive linemen, on short screens and on plays that can be a run or a pass",
    signals: ["one-hand-on-head"],
    note: "A lineman may go farther if he started a block within 1 yard of the line and keeps that block going.",
    rules: ["8-3-1"],
  },
  {
    id: "intentional-grounding",
    name: "Intentional grounding",
    words: "throw away throws it away sack",
    group: "During a pass",
    by: "offense",
    cost: "10 yards and a lost down",
    yards: 10,
    lossOfDown: true,
    what: "The quarterback is about to be tackled and throws the ball where no teammate can catch it.",
    why: "He can't dodge a sack by throwing the ball away.",
    who: "Quarterbacks",
    note: "It is legal if he has left the pocket and the ball reaches the line of scrimmage. A spike right after the snap is legal too. If he threw from more than 10 yards back, the ball goes there. From his own end zone, it is a safety.",
    signals: ["diagonal-wave", "hands-behind-head"],
    rules: ["8-2-1"],
  },
  {
    id: "illegal-forward-pass",
    name: "Illegal forward pass",
    words: "past the line second two passes",
    group: "During a pass",
    by: "offense",
    cost: "5 yards and a lost down",
    yards: 5,
    lossOfDown: true,
    what: "The quarterback throws from past the line, or the offense throws forward twice in one play.",
    why: "Each play allows one forward pass, from behind the line.",
    who: "Quarterbacks who run and then decide to throw",
    signals: ["hand-behind-back", "hands-behind-head"],
    example: { start: { yards: 3, how: "throw" } },
    note: "From past the line, the 5 yards count from where he threw. For a second pass, they count from where the play started.",
    rules: ["8-1-2"],
  },
  {
    id: "offensive-holding",
    name: "Offensive holding",
    words: "hold grab jersey block",
    group: "Blocking and running",
    by: "offense",
    cost: "10 yards",
    yards: 10,
    what: "A blocker grabs a defender or pulls him to stop him from getting past.",
    why: "Defenders must be free to reach the ball. Blockers may push, but not hold.",
    who: "Linemen, tight ends, and receivers who block",
    signals: ["grab-wrist-fist"],
    rules: ["12-1-3"],
  },
  {
    id: "illegal-use-of-hands",
    name: "Illegal use of hands",
    words: "hands to the face neck head",
    group: "Blocking and running",
    by: "either",
    cost: "5 yards and a first down, or 10 yards if the offense does it",
    yards: 5,
    autoFirst: true,
    what: "A player pushes an opponent's head or neck with his hands.",
    why: "It protects the head and neck.",
    who: "Linemen on both sides",
    signals: ["grab-wrist-open"],
    rules: ["12-1-3", "12-1-7"],
  },
  {
    id: "block-in-the-back",
    name: "Illegal block in the back",
    words: "behind push",
    group: "Blocking and running",
    by: "offense",
    cost: "10 yards",
    yards: 10,
    what: "A blocker hits an opponent from behind.",
    why: "A player can't protect himself from a hit that he can't see.",
    who: "Blockers on kick returns",
    example: { kickReturn: { foul: 35, end: 40 } },
    rules: ["12-1-3"],
  },
  {
    id: "chop-block",
    name: "Chop block",
    words: "low knees legs high low",
    group: "Blocking and running",
    by: "offense",
    cost: "15 yards",
    yards: 15,
    what: "Two blockers hit one defender, one high and one low.",
    why: "It can badly hurt a knee.",
    who: "Offensive linemen",
    signals: ["wrist-strike", "thigh-strike"],
    rules: ["12-2-5"],
  },
  {
    id: "clipping",
    name: "Clipping",
    words: "clip behind knee legs low",
    group: "Blocking and running",
    by: "offense",
    cost: "15 yards",
    yards: 15,
    what: "A player blocks an opponent from behind, below the waist.",
    why: "The opponent can't see the hit, and it can badly hurt a knee.",
    who: "Blockers on kick returns",
    note: "Close to the line, right after the snap, linemen may block from behind if they hit above the knee.",
    signals: ["wrist-strike", "calf-strike"],
    example: { kickReturn: { foul: 35, end: 40 } },
    rules: ["12-2-1"],
  },
  {
    id: "blindside-block",
    name: "Blindside block",
    words: "blind side peel back toward own goal",
    group: "Blocking and running",
    by: "offense",
    cost: "15 yards",
    yards: 15,
    what: "A blocker moves sideways or back toward his own goal line, and hits an opponent hard with his helmet, forearm, or shoulder.",
    why: "The opponent is chasing the ball the other way, so he doesn't see the hit.",
    who: "Blockers on kick returns and long runs",
    signals: ["wrist-strike"],
    example: { kickReturn: { foul: 35, end: 40 } },
    rules: ["12-2-7"],
  },
  {
    id: "block-below-the-waist",
    name: "Illegal block below the waist",
    words: "low block cut knees legs",
    group: "Blocking and running",
    by: "offense",
    cost: "15 yards",
    yards: 15,
    what: "A player blocks an opponent below the waist in a place or on a play where that is not allowed.",
    why: "A low hit can badly hurt a knee.",
    who: "Receivers and backs who block away from the line",
    note: "On a normal play, a low block is legal only in the area around the offensive line. On a kick, it is never legal for the receiving team.",
    signals: ["wrist-strike", "front-thigh-strike"],
    rules: ["12-2-4"],
  },
  {
    id: "tripping",
    name: "Tripping",
    words: "trip leg foot stick out",
    group: "Blocking and running",
    by: "offense",
    cost: "15 yards, and a first down if the defense does it",
    yards: 15,
    what: "A player uses his leg or foot to trip an opponent.",
    why: "A player who falls at full speed can be hurt.",
    who: "Linemen who are beaten, and tacklers who are out of reach",
    note: "Tripping a runner is a foul too.",
    signals: ["heel-tap"],
    rules: ["12-2-14"],
  },
  {
    id: "roughing-the-passer",
    name: "Roughing the passer",
    words: "quarterback late hit qb",
    group: "Dangerous hits",
    by: "defense",
    cost: "15 yards and a first down",
    yards: 15,
    autoFirst: true,
    what: "A defender hits the quarterback in a way that the rules forbid, such as late or in the head.",
    why: "A quarterback who is throwing can't protect himself.",
    who: "Edge rushers and defensive linemen",
    signals: ["wrist-strike", "throwing-arm"],
    rules: ["12-2-11"],
  },
  {
    id: "face-mask",
    name: "Face mask",
    words: "facemask helmet grab",
    group: "Dangerous hits",
    by: "either",
    cost: "15 yards, and a first down if the defense does it",
    yards: 15,
    autoFirst: true,
    what: "A player grabs the bars on the front of an opponent's helmet and twists, turns, or pulls it.",
    why: "It can injure the neck.",
    who: "Tacklers",
    signals: ["wrist-strike", "face-grasp"],
    example: { start: { yards: 8, how: "run" } },
    rules: ["12-2-15"],
  },
  {
    id: "horse-collar",
    name: "Horse-collar tackle",
    words: "collar pull down back shoulder pads",
    group: "Dangerous hits",
    by: "defense",
    cost: "15 yards and a first down",
    yards: 15,
    autoFirst: true,
    what: "A tackler grabs the back of a runner's collar and pulls him down.",
    why: "The runner's legs can fold under him.",
    who: "Defenders who chase a runner from behind",
    signals: ["wrist-strike"],
    example: { start: { yards: 8, how: "run" } },
    note: "It is legal against a runner who is still in the pocket.",
    rules: ["12-2-16"],
  },
  {
    id: "hip-drop-tackle",
    name: "Hip-drop tackle",
    words: "swivel legs ankle",
    group: "Dangerous hits",
    by: "defense",
    cost: "15 yards and a first down",
    yards: 15,
    autoFirst: true,
    what: "A tackler wraps up a runner, then swings his own hips and drops his weight onto the runner's legs.",
    why: "It can injure the legs.",
    who: "Tacklers beside or behind a runner",
    signals: ["wrist-strike"],
    example: { start: { yards: 8, how: "run" } },
    rules: ["12-2-18"],
  },
  {
    id: "unnecessary-roughness",
    name: "Unnecessary roughness",
    words: "late hit personal foul out of bounds",
    group: "Dangerous hits",
    by: "either",
    cost: "15 yards, and a first down if the defense does it",
    yards: 15,
    autoFirst: true,
    what: "A hit that the play did not need, such as one on a player who is already down or out of bounds.",
    why: "It keeps players safe when they are not expecting contact.",
    who: "Either team, often on a late hit",
    signals: ["wrist-strike"],
    example: { start: { yards: 8, how: "run" } },
    rules: ["12-2-8"],
  },
  {
    id: "use-of-the-helmet",
    name: "Illegal use of the helmet",
    words: "lowering the head targeting spearing impermissible",
    group: "Dangerous hits",
    by: "either",
    cost: "15 yards, and a first down if the defense does it",
    yards: 15,
    autoFirst: true,
    what: "A player lowers his head and hits an opponent with his helmet.",
    why: "It protects the head and neck of both players.",
    who: "Either team",
    signals: ["wrist-strike"],
    rules: ["12-2-10"],
  },
  {
    id: "running-into-the-kicker",
    name: "Running into the kicker",
    words: "punter punt field goal",
    group: "Kicks",
    by: "defense",
    cost: "5 yards, no automatic first down",
    yards: 5,
    what: "A rusher bumps the kicker or punter, but not hard.",
    why: "A kicker stands on one leg and can't protect himself.",
    who: "Players who try to block a kick",
    note: "The kicking team keeps the ball only if 5 yards are enough for a first down. Roughing the kicker is the harder hit, and it costs far more.",
    example: { down: 4, toGo: 7 },
    rules: ["12-2-12", "14-1-2"],
  },
  {
    id: "roughing-the-kicker",
    name: "Roughing the kicker",
    words: "punter punt field goal",
    group: "Kicks",
    by: "defense",
    cost: "15 yards and a first down",
    yards: 15,
    autoFirst: true,
    what: "A rusher hits the kicker or punter hard, or hits the leg that he stands on.",
    why: "A kicker stands on one leg and can't protect himself.",
    who: "Players who try to block a kick",
    note: "It is one of the worst fouls to make. The other team was about to give up the ball, and now it keeps it.",
    signals: ["wrist-strike", "swinging-leg"],
    example: { down: 4, toGo: 7 },
    rules: ["12-2-12"],
  },
  {
    id: "roughing-the-holder",
    name: "Roughing the holder",
    words: "field goal extra point",
    group: "Kicks",
    by: "defense",
    cost: "15 yards and a first down",
    yards: 15,
    autoFirst: true,
    what: "A rusher hits the holder, the teammate who kneels and holds the ball for the kicker.",
    why: "The holder is on one knee and can't protect himself.",
    who: "Players who try to block a kick",
    signals: ["wrist-strike"],
    example: { down: 4, toGo: 7 },
    rules: ["12-2-13"],
  },
  {
    id: "kick-catch-interference",
    name: "Kick catch interference",
    words: "fair catch punt returner",
    group: "Kicks",
    by: "kicking team",
    cost: "15 yards",
    drawn: false,
    what: "A player on the kicking team hits the returner, or gets in his way, before he can catch the kick.",
    why: "The returner looks up at the ball, so he can't see the players who run at him.",
    who: "Players who run down the field to cover a punt",
    signals: ["both-hands-forward"],
    rules: ["10-1"],
  },
  {
    id: "invalid-fair-catch-signal",
    name: "Invalid fair catch signal",
    words: "wave returner punt",
    group: "Kicks",
    by: "receiving team",
    cost: "5 yards",
    drawn: false,
    what: "A returner may signal that he will catch the kick and not run. This is a signal that does not follow the rules.",
    why: "A half signal could trick the players who are coming to tackle him.",
    who: "Returners",
    signals: ["hand-above-head"],
    rules: ["10-2"],
  },
  {
    id: "kickoff-out-of-bounds",
    name: "Kickoff out of bounds or too short",
    words: "landing zone sideline",
    group: "Kicks",
    by: "kicking team",
    cost: "Ball 25 yards from the kick",
    drawn: false,
    what: "A kickoff goes out of bounds, or it lands short of the landing zone, which starts at the 20.",
    why: "It forces a kick that the other team can run back.",
    who: "Kickers",
    note: "A kickoff from the 35 gives the receiving team the ball at its own 40. If the ball went out of bounds, the receiving team can take it there instead.",
    signals: ["rolling-forearms"],
    rules: ["6-2-4"],
  },
  {
    id: "illegal-formation-kick",
    name: "Illegal formation on a kick",
    words: "snapper punt field goal defense over the center",
    group: "Kicks",
    by: "defense",
    cost: "5 yards",
    yards: 5,
    what: "On a punt or field goal, a defender lines up where the rules don't allow, such as directly over the snapper.",
    why: "The snapper looks back between his legs, so he can't protect himself.",
    who: "Rushers",
    signals: ["rolling-forearms"],
    example: { down: 4, toGo: 7 },
    rules: ["9-1-3", "14-1-2"],
  },
  {
    id: "unsportsmanlike-conduct",
    name: "Unsportsmanlike conduct",
    words: "taunting celebration fight punch ejection",
    group: "Conduct",
    by: "either",
    cost: "15 yards, and a first down if the defense does it",
    yards: 15,
    autoFirst: true,
    what: "Behavior that breaks the rules without being part of a play: taunting, abuse, or too much celebration.",
    why: "It keeps order.",
    who: "Anyone, often after a big play",
    note: "Two of these for taunting, abuse, or a thrown punch, and the player must leave the game.",
    signals: ["arms-out"],
    rules: ["12-3-1"],
  },
];
export const penaltyById: Record<string, Penalty> = Object.fromEntries(PENALTIES.map((p) => [p.id, p]));
export const penaltiesWithSignal = (id: string) => PENALTIES.filter((p) => p.signals?.includes(id));

/* ---------- Search ---------- */

const SKIP = new Set(
  "a an and are at by for he his in is it of on or ref referee that the to what with".split(" "),
);
const wordsOf = (text: string) =>
  text
    .toLowerCase()
    .replace(/[’']/g, "")
    .split(/[^a-z0-9]+/)
    .filter((w) => w && !SKIP.has(w));
/** "arms" finds "arm", and "holding" finds "hold". */
const stem = (word: string) => (word.length > 4 ? word.replace(/(ing|s|ed)$/, "") : word.replace(/s$/, ""));

/** Section 12-2 of the rulebook lists the personal fouls. Running into the kicker is there, but it is not one. */
const isPersonal = (p: Penalty) =>
  p.id !== "running-into-the-kicker" && p.rules.some((r) => r.startsWith("12-2-"));

/** Fouls that match every word, best first. An empty search gives them all, in order. */
export function searchPenalties(text: string): Penalty[] {
  const words = wordsOf(text).map(stem);
  if (!words.length) return text.trim() ? [] : PENALTIES;
  const scored = PENALTIES.map((p) => {
    const signals = (p.signals ?? []).map((id) => `${signalById[id].name} ${signalById[id].words}`);
    const fields: [string, number][] = [
      [p.name, 4],
      [`${p.words ?? ""} ${isPersonal(p) ? "personal foul" : ""}`, 3],
      [signals.join(" "), 2],
      [`${p.what} ${p.who} ${p.group}`, 1],
    ];
    const scores = words.map((w) =>
      Math.max(
        0,
        ...fields.map(([field, value]) => (wordsOf(field).some((f) => f.startsWith(w)) ? value : 0)),
      ),
    );
    return { p, score: scores.includes(0) ? 0 : scores.reduce((a, b) => a + b, 0) };
  });
  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((s) => s.p);
}

/* ---------- The example on the field ---------- */

export interface DownState {
  down: number;
  toGo: number;
  yard: number;
}

const ORDINALS = ["1st", "2nd", "3rd", "4th"];
/** "3rd & 6". Close to the end zone the goal line is the line to gain, as in "1st & goal". */
export const downLabel = ({ down, toGo, yard }: DownState) =>
  `${ORDINALS[down - 1]} & ${yard + toGo >= 100 ? "goal" : toGo}`;

/** A place on the field, for use in a sentence. */
export const placeName = (yard: number) => spotName(yard).replace(/^own /, "Blue's own ");

/**
 * Where the ball goes after the foul. Blue has the ball, and "either" means a foul by Gold. `start` is how far past
 * the line the yards are counted from.
 */
export function enforce(p: Penalty, before: DownState, start = 0): DownState {
  const { down, toGo } = before;
  const yard = before.yard + start;
  const lineToGain = before.yard + toGo;
  if (p.by === "offense") {
    // A penalty never takes more than half the way to the goal line (14-2-1).
    const after = yard - Math.min(p.yards ?? 0, yard / 2);
    return { down: p.lossOfDown ? down + 1 : down, toGo: lineToGain - after, yard: after };
  }
  const after = yard + (p.example?.spot ?? Math.min(p.yards ?? 0, (100 - yard) / 2));
  if (p.autoFirst || after >= lineToGain) return { down: 1, toGo: Math.min(10, 100 - after), yard: after };
  return { down, toGo: lineToGain - after, yard: after };
}

export interface PenaltyExample {
  after: DownState;
  /** The example in a sentence or two. */
  text: string;
  figure: FieldFigure;
}

export function penaltyExample(p: Penalty): PenaltyExample | null {
  if (p.drawn === false) return null;
  if (p.example?.kickReturn) return returnExample(p, p.example.kickReturn);
  const before = { down: p.example?.down ?? 2, toGo: p.example?.toGo ?? 7, yard: 45 };
  const start = p.example?.start;
  const from = before.yard + (start?.yards ?? 0);
  const after = enforce(p, before, start?.yards);
  const change = after.yard - from;
  const now = `${downLabel(after)} at ${placeName(after.yard)}`;
  const then = `${downLabel(before)} at ${placeName(before.yard)}`;
  const text = !start
    ? `For example, ${then} becomes ${now}.`
    : start.how === "run"
      ? `For example, on ${then}, Blue runs for ${start.yards} yards. The ${change} yards are added where the run ended, so the ball moves ${start.yards + change} yards in all. It is ${now}.`
      : `For example, on ${then}, he throws from ${start.yards} yards past the line. The ${-change} yards count from there. It is ${now}.`;
  return {
    after,
    text,
    figure: {
      alt: text,
      marks: [
        {
          type: "band",
          from,
          to: after.yard,
          as: "gain",
          label: `${change > 0 ? "+" : "−"}${Math.abs(change)}`,
        },
        { type: "line", yard: before.yard, as: "plain", label: "Before" },
        ...(start ? [{ type: "path", from: before.yard, to: from, how: "run" } as const] : []),
        { type: "line", yard: after.yard, as: "scrimmage" },
        { type: "line", yard: after.yard + after.toGo, as: "gain" },
      ],
      ball: after.yard,
      crop: change > 20 ? [35, 95] : start?.how === "run" ? [35, 85] : [25, 75],
    },
  };
}

/** After a kick changes hands, the team with the ball starts with 1st & 10 behind the foul (14-1-2, 14-3-6). */
function returnExample(p: Penalty, { foul, end }: { foul: number; end: number }): PenaltyExample {
  const after = { down: 1, toGo: 10, yard: foul - Math.min(p.yards ?? 0, foul / 2) };
  const text = `For example, Blue runs a kick back to ${placeName(end)}, but the foul was at ${placeName(foul)}. The ${foul - after.yard} yards count from the foul, so Blue starts with ${downLabel(after)} at ${placeName(after.yard)}.`;
  return {
    after,
    text,
    figure: {
      alt: text,
      marks: [
        { type: "band", from: foul, to: after.yard, as: "gain", label: `−${foul - after.yard}` },
        { type: "path", from: 5, to: end, how: "run" },
        { type: "line", yard: foul, as: "plain", label: "Foul" },
        { type: "line", yard: after.yard, as: "scrimmage" },
      ],
      ball: after.yard,
      crop: [0, 50],
    },
  };
}

export const SIGNALS_IN_USE = SIGNALS.filter((s) => penaltiesWithSignal(s.id).length > 0);
