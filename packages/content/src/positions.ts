import type { Citation, Side } from "./types";

/** How a position does its job on one kind of play. */
export interface Look {
  /** Short, and unique within the position. It appears in the address. */
  id: string;
  name: string;
  text: string;
  /** Id of a play in `PLAYS`. */
  play: string;
  /** Ids of the players at this position. Their paths are drawn boldly. */
  players: string[];
  /** Show only the area around the ball, where the linemen are. */
  close?: boolean;
  /** Other paths that help the picture make sense, by team. */
  also?: { offense?: string[]; defense?: string[] };
}

export interface Position {
  id: string;
  name: string;
  /** The usual letters on a diagram. */
  abbr: string;
  side: Side;
  /** Which team he belongs to in the example plays. The kicking team counts as the offense. */
  team: "offense" | "defense";
  sum: string;
  where: string;
  looks: Look[];
  good: string;
  watch: string;
  /** How he works with the players around him. */
  works: string;
  /** Other names and special cases. */
  also?: string;
  /** Claims with a source. Anything not listed is general football knowledge. */
  cites: Citation[];
}

type Extra = Partial<Pick<Look, "also" | "close">>;
const run = (text: string, players: string[], extra: Extra = {}, play = "run"): Look => ({
  id: "run",
  name: "On a run",
  text,
  play,
  players,
  ...extra,
});
const pass = (text: string, players: string[], extra: Extra = {}, play = "pass"): Look => ({
  id: "pass",
  name: "On a pass",
  text,
  play,
  players,
  ...extra,
});
const cite = (field: string, ...sources: string[]): Citation[] =>
  sources.map((source) => ({ field, source }));
const rule = (field: string, number: string): Citation => ({
  field,
  source: "rulebook",
  season: 2026,
  rule: number,
});

export const POSITIONS: Position[] = [
  /* ---------- Offense ---------- */
  {
    id: "quarterback",
    name: "Quarterback",
    abbr: "QB",
    side: "offense",
    team: "offense",
    sum: "He runs the offense. He takes the snap, then hands the ball off, throws it, or keeps it.",
    where:
      "Behind the center. He is either touching him, which is called under center, or several yards back, which is called shotgun.",
    looks: [
      run(
        "He turns and hands the ball to the running back. On some plays he only fakes the handoff, or keeps the ball himself.",
        ["qb"],
        { also: { offense: ["rb"] } },
      ),
      pass(
        "He drops back, reads the defense, picks a receiver, and throws before the rush arrives.",
        ["qb"],
        { also: { offense: ["x", "z", "h", "y"] } },
      ),
    ],
    good: "Quick, correct decisions, accuracy, and calm under pressure. Arm strength helps, and so does moving well in and out of the pocket, the protected space behind his blockers.",
    watch:
      "Before the snap, see where he points and shouts. After it, see how fast the ball comes out, and whether he looks one way and throws another.",
    works:
      "The center gives him the ball and the line gives him time. The coaches call plays into a speaker in his helmet.",
    also: "A spoken change of play at the line is called an audible.",
    cites: [...cite("also", "wiki-quarterback"), rule("works", "5-3-3")],
  },
  {
    id: "center",
    name: "Center",
    abbr: "C",
    side: "offense",
    team: "offense",
    sum: "He starts every play with the snap, then blocks right away.",
    where: "In the middle of the offensive line, over the ball.",
    looks: [
      run(
        "He snaps, then blocks a nose tackle, helps a guard, or moves up to block a linebacker. Here he blocks the tackle on his left, which frees the left guard to run.",
        ["c"],
        { close: true, also: { offense: ["lg"] } },
      ),
      pass(
        "He steps back, helps whichever guard needs it, and picks up a blitzer, an extra rusher, if one comes up the middle.",
        ["c"],
        { close: true, also: { defense: ["dt-left", "dt-right"] } },
      ),
    ],
    good: "Clean snaps, reading how the defense is lined up, staying low, and blocking an instant after he lets go of the ball.",
    watch:
      "He often points at a defender and calls out before the snap. He usually makes the first blocking call.",
    works: "He works in pairs with each guard, and he faces the nose tackle.",
    cites: cite("looks", "wiki-center").concat(cite("watch", "wiki-center")),
  },
  {
    id: "guard",
    name: "Guard",
    abbr: "LG, RG",
    side: "offense",
    team: "offense",
    sum: "He blocks in the crowded middle. On some runs he leaves his spot and leads the way.",
    where: "On each side of the center. There is a left guard and a right guard.",
    looks: [
      run(
        "He pushes an inside defender, or he pulls: he steps back and runs along the line to lead the runner. Here the left guard pulls to the right.",
        ["lg", "rg"],
        { close: true, also: { offense: ["rb"] } },
      ),
      pass("He stops the defensive tackles from pushing the middle of the pocket back.", ["lg", "rg"], {
        close: true,
        also: { defense: ["dt-left", "dt-right"] },
      }),
    ],
    good: "Power and balance in a tight space, plus quick enough feet to pull.",
    watch: "Look for a guard running sideways behind his teammates. Follow him and you usually find the run.",
    works:
      "He is between the center and a tackle. He trades rushers with both when defenders cross in front of them.",
    cites: cite("looks", "wiki-guard"),
  },
  {
    id: "tackle",
    name: "Offensive tackle",
    abbr: "LT, RT",
    side: "offense",
    team: "offense",
    sum: "He protects the edge, often alone against one of the fastest rushers.",
    where: "At each end of the five-man line. There is a left tackle and a right tackle.",
    looks: [
      run(
        "He pushes the end defender back or walls him off from the runner. He can also help inside, as the right tackle does here.",
        ["lt", "rt"],
        { also: { offense: ["rb"] } },
      ),
      pass(
        "He steps back and out to stay between the edge rusher and the quarterback. He mostly does it without help.",
        ["lt", "rt"],
        { also: { defense: ["de-left", "de-right"] } },
      ),
    ],
    good: "Long arms, quick backward steps, and patience.",
    watch:
      "Watch the two widest linemen at the snap. A clean pocket, or a sack from the side, often comes down to them.",
    works: "A tight end or a running back can help him against a strong rusher.",
    also: "A right-handed quarterback can't see behind his left side, his blind side, so left tackle was long the more valued spot. That gap has narrowed. A swing tackle is a backup who can play either side. A sixth lineman can also play next to a tackle if he reports to the referee as eligible.",
    cites: [...cite("also", "wiki-tackle"), rule("also", "5-3-1")],
  },
  {
    id: "running-back",
    name: "Running back",
    abbr: "RB",
    side: "offense",
    team: "offense",
    sum: "He carries the ball on most runs. On passes he blocks or becomes a receiver.",
    where: "Behind or beside the quarterback. Sometimes he lines up wide like a receiver.",
    looks: [
      run("He takes the handoff, follows his blockers, and picks the opening.", ["rb"], {
        also: { offense: ["lg", "y"] },
      }),
      pass(
        "He blocks a blitzer, an extra rusher, or slips out to catch a short pass. Here he slips out.",
        ["rb"],
        {
          also: { offense: ["qb"] },
        },
      ),
    ],
    good: "Seeing the opening early, quick cuts, balance when he is hit, holding on to the ball, and blocking on passes.",
    watch: "On a pass, does he stay or leave? If he stays, look for the defender he picks up.",
    works:
      "He follows the line and, on some teams, a fullback. Many teams split the job between two or more backs.",
    also: "He is also called a halfback or tailback. A third-down back is the one a team uses for catching and pass blocking.",
    cites: cite("looks", "wiki-running-back").concat(cite("also", "wiki-running-back")),
  },
  {
    id: "fullback",
    name: "Fullback",
    abbr: "FB",
    side: "offense",
    team: "offense",
    sum: "He is a blocker who starts in the backfield. Many teams don't use one.",
    where: "Behind the quarterback, usually ahead of the running back. This diagram shows the I-formation.",
    looks: [
      run(
        "He leads through the hole and blocks the first defender he meets. Sometimes he carries the ball himself in short yardage.",
        ["fb"],
        { also: { offense: ["rb"] } },
        "fullback-run",
      ),
      pass(
        "He mostly blocks. Sometimes he leaks out for a short pass, as shown here.",
        ["fb"],
        { also: { offense: ["qb"] } },
        "fullback-pass",
      ),
    ],
    good: "Blocking a linebacker while both run at full speed.",
    watch: "Where he goes, the ball usually follows.",
    works:
      "The running back runs behind him. His job overlaps with the tight end's, and many teams use one player for both.",
    cites: cite("looks", "wiki-running-back", "wiki-fullback").concat(cite("works", "wiki-fullback")),
  },
  {
    id: "tight-end",
    name: "Tight end",
    abbr: "TE, Y, U, F",
    side: "offense",
    team: "offense",
    sum: "He is part lineman and part receiver, so the defense can't be sure which one it will face.",
    where:
      "Next to a tackle, which is called in-line, or a step off the line, in the slot between the line and the widest receiver, or out wide.",
    looks: [
      run("He blocks like a lineman, often against a defensive end.", ["y"], { also: { offense: ["rb"] } }),
      pass("He runs a route, often over the middle, or he stays in to block.", ["y"], {
        also: { offense: ["qb"] },
      }),
    ],
    good: "Blocking a defensive end on one play, then getting open against a linebacker or safety on the next.",
    watch: "Is he in a blocking stance beside the tackle, or standing up away from him?",
    works:
      "He links the line and the receivers. The defense must choose between a linebacker, who may be too slow for him, and a safety, who may be too small.",
    also: "On diagrams, Y is usually the traditional tight end. U is often a second one, and F a movable one. An H-back is a tight end who lines up a step back and counts as a back. Letters vary by team.",
    cites: cite("where", "wiki-tight-end").concat(cite("also", "wiki-h-back")),
  },
  {
    id: "wide-receiver",
    name: "Wide receiver",
    abbr: "WR, X, Z, H",
    side: "offense",
    team: "offense",
    sum: "He gets open and catches passes. Where he lines up changes how hard that is.",
    where:
      "X, the split end, is wide and on the line, often away from the tight end. Z, the flanker, is wide and a step off the line. The slot receiver is between the line and a wide receiver.",
    looks: [
      run(
        "He blocks the defender across from him. Good blocks here can turn a short run into a long one.",
        ["x", "z", "h"],
        { also: { offense: ["rb"] } },
      ),
      pass(
        "He runs a planned path, called a route, to get open. Here the slot receiver stays short, and the two outside receivers go deeper.",
        ["x", "z", "h"],
        { also: { offense: ["qb"] } },
      ),
    ],
    good: "Beating the first shove, precise routes, sure hands, speed, and gaining yards after the catch.",
    watch:
      "X is usually alone on one side. In this diagram, the slot receiver is on his side. Z is often the one who moves before the snap, which is called motion. The slot receiver is inside, a step off the line.",
    works:
      "Receivers run routes together that cross or stretch the defense. The slot receiver has more room on both sides, and faces a slot corner (nickel back), a safety, or a linebacker.",
    also: "A defender can shove X right away because he is on the line. Z is harder to reach. While the passer is in the pocket, a defender can't start contact more than five yards past the line. The slot receiver is often labeled H or S, but letters vary by team.",
    cites: [...cite("where", "wiki-wide-receiver", "wiki-h-back"), rule("also", "8-4-3")],
  },
  /* ---------- Defense ---------- */
  {
    id: "nose-tackle",
    name: "Nose tackle",
    abbr: "NT",
    side: "defense",
    team: "defense",
    sum: "He holds the middle, so the linebackers behind him are free to make the tackle.",
    where:
      "Across from the center in a 3-4, a front with three linemen, or just off the center's shoulder in a 4-3, with four. This diagram shows a 3-4.",
    looks: [
      run(
        "He holds his ground, often against two blockers. If they both stay on him, neither one reaches a linebacker.",
        ["nt"],
        { close: true, also: { offense: ["c", "rg"], defense: ["ilb-left"] } },
        "three-four-run",
      ),
      pass(
        "He pushes the center back, so the quarterback can't step forward.",
        ["nt"],
        {
          close: true,
          also: { offense: ["qb"] },
        },
        "three-four-pass",
      ),
    ],
    good: "Size, strength, and staying low. Some nose tackles in a 4-3 win with quickness instead.",
    watch: "Look for two linemen on one man. The defense wants that trade.",
    works: "He is the reason the inside linebackers can run to the ball.",
    also: "Coaches number where a lineman stands, which is called his technique. A nose tackle over the center is a 0-technique, and one on his shoulder is a 1-technique. The numbers rise toward the outside.",
    cites: cite("where", "wiki-defensive-tackle", "pff-techniques").concat(cite("also", "pff-techniques")),
  },
  {
    id: "defensive-tackle",
    name: "Defensive tackle",
    abbr: "DT",
    side: "defense",
    team: "defense",
    sum: "He attacks the inside of the offensive line.",
    where: "Inside, on or near a guard.",
    looks: [
      run("He fills a gap, the space between two blockers, or shoots through it.", ["dt-left", "dt-right"], {
        close: true,
        also: { offense: ["rb"] },
      }),
      pass("He rushes through the middle, the shortest path to the quarterback.", ["dt-left", "dt-right"], {
        close: true,
        also: { offense: ["qb"] },
      }),
    ],
    good: "A quick first step, power, and winning the hand fight with a blocker.",
    watch: "Look for a quarterback who has to move because the middle closed in.",
    works:
      "He pairs with the other tackle. He can also swap paths with an edge rusher, which is called a twist or a stunt.",
    also: "The 3-technique is the classic pass-rushing tackle. The name means he lines up on a guard's outside shoulder.",
    cites: cite("where", "wiki-defensive-tackle").concat(
      cite("also", "pff-techniques", "wiki-defensive-tackle"),
    ),
  },
  {
    id: "defensive-end",
    name: "Defensive end",
    abbr: "DE",
    side: "defense",
    team: "defense",
    sum: "He plays at the end of the defensive line. His job depends on how many linemen are beside him.",
    where: "At each end of the line. This diagram shows a four-man line.",
    looks: [
      run(
        "In a four-man line he sets the edge, which means he keeps the runner from getting outside. The end away from the run chases from behind.",
        ["de-left", "de-right"],
        { also: { offense: ["rb"] } },
      ),
      pass("In a four-man line he rushes the passer, usually around the tackle.", ["de-left", "de-right"], {
        also: { offense: ["qb"] },
      }),
    ],
    good: "In a four-man line: speed, bend, and quick hands. In a three-man line: strength and long arms.",
    watch: "Count the linemen. Three suggests a 3-4 defense, and four suggests a 4-3.",
    works:
      "In a four-man line he battles the offensive tackles. In a 3-4, outside linebackers take the edge job.",
    also: "In a 3-4, an end plays further inside and takes on blockers like a tackle. He is not an edge rusher there.",
    cites: cite("looks", "wiki-defensive-end").concat(
      cite("also", "wiki-lineman"),
      cite("watch", "wiki-linebacker"),
    ),
  },
  {
    id: "edge-rusher",
    name: "Edge rusher",
    abbr: "EDGE, OLB",
    side: "defense",
    team: "defense",
    sum: "He attacks the quarterback from the outside. The name describes a job, not a spot on a depth chart.",
    where:
      "Outside the offensive tackle, with a hand on the ground or standing. This diagram shows the outside linebackers in a 3-4.",
    looks: [
      run(
        "The one on the side of the run sets the edge, which means he keeps the runner from getting outside. The other one chases from behind.",
        ["olb-left", "olb-right"],
        { also: { offense: ["rb"] } },
        "three-four-run",
      ),
      pass(
        "He races the tackle to a spot behind him, then turns toward the quarterback. Sometimes he drops into coverage instead.",
        ["olb-left", "olb-right"],
        { also: { offense: ["qb", "lt", "rt"] } },
        "three-four-pass",
      ),
    ],
    good: "A fast first step, bending around the tackle, and a second move for when the first one fails.",
    watch: "Pick the widest defender on the line and watch him race the tackle.",
    works:
      "Good coverage gives him more time to reach the passer. His pressure means the coverage has to hold up for less time.",
    also: "He can be an end in a 4-3 or an outside linebacker in a 3-4. Teams also call him Buck, Jack, or Joker.",
    cites: cite("where", "wiki-edge-rusher").concat(cite("also", "wiki-edge-rusher", "wiki-linebacker")),
  },
  {
    id: "linebacker",
    name: "Linebacker",
    abbr: "LB, M, W, S",
    side: "defense",
    team: "defense",
    sum: "He plays behind the line and has to be ready for everything: runs, passes, and blitzes.",
    where:
      "A few yards behind the line. In a 4-3, shown here, Mike is in the middle, Sam is on the tight end's side, and Will is on the other side.",
    looks: [
      run(
        "He finds the ball, fills a gap between blockers, and tackles. Here Mike and Will run to the ball while Sam goes outside to keep the runner in.",
        ["w", "m", "s"],
        { also: { offense: ["rb"] } },
        "linebackers-run",
      ),
      pass(
        "He drops back to guard an area, covers a back or tight end, or blitzes. Here Sam follows the tight end.",
        ["w", "m", "s"],
        { also: { offense: ["y"] } },
        "linebackers-pass",
      ),
    ],
    good: "Reading the play fast, tackling, and covering in open space.",
    watch:
      "Mike is usually the one pointing and shouting before the snap. Will often runs from sideline to sideline.",
    works:
      "Mike usually calls the defense and wears the helmet speaker. Sam is the one who most often leaves the field for a fifth defensive back.",
    also: "Mike, Will, and Sam stand for middle, weak side, and strong side. The strong side is the tight end's side. In nickel, the two linebackers divide the field between them, so Will can be on the tight end's side. A 3-4 has two inside linebackers, and its outside linebackers are mainly edge rushers.",
    cites: [
      ...cite("where", "wiki-linebacker"),
      ...cite("works", "wiki-linebacker", "bucs-linebackers"),
      rule("works", "5-3-3"),
    ],
  },
  {
    id: "cornerback",
    name: "Cornerback",
    abbr: "CB",
    side: "defense",
    team: "defense",
    sum: "He covers the wide receivers, often with a lot of open field around him.",
    where:
      "Across from a wide receiver. He is either close, which is called press, or several yards back, which is called off.",
    looks: [
      run(
        "He gets past the receiver's block, keeps the runner inside him, and tackles.",
        ["cb-left", "cb-right"],
        { also: { offense: ["rb"] } },
      ),
      pass(
        "In man coverage he follows one receiver. In zone coverage he guards an area. Here each cornerback guards a deep outside area.",
        ["cb-left", "cb-right"],
        { also: { offense: ["x", "z"] } },
      ),
    ],
    good: "Speed, smooth turns, running backward, and timing at the ball.",
    watch:
      "Watch his eyes. On the receiver suggests man coverage. On the quarterback suggests zone. It is a clue, not proof.",
    works: "Sometimes a safety is behind him and sometimes not. That decides how much risk he can take.",
    also: "A shutdown or lockdown corner is one that quarterbacks avoid.",
    cites: cite("looks", "wiki-cornerback").concat(cite("also", "wiki-cornerback")),
  },
  {
    id: "slot-corner",
    name: "Slot corner",
    abbr: "NB",
    side: "defense",
    team: "defense",
    sum: "He is the fifth defensive back, also called the nickel back. In 2025, defenses used five defensive backs on about 59% of plays, so he is close to a full-time starter.",
    where:
      "Across from the slot receiver, who lines up between the line and the widest receiver. He usually replaces a linebacker.",
    looks: [
      run("He has to tackle like a small linebacker, because he starts close to the ball.", ["nb"], {
        also: { offense: ["rb", "h"] },
      }),
      pass(
        "He covers the slot. Here he guards a short area on that side, and does not follow one man. Sometimes he blitzes, because he is close to the quarterback.",
        ["nb"],
        {
          also: { offense: ["h"] },
        },
      ),
    ],
    good: "Quickness with space on both sides of him, tackling, and well-timed blitzes.",
    watch: "Count the defensive backs. Five is nickel. Six is dime, and the sixth is the dime back.",
    works: "In zone coverage, he passes receivers on to a safety or a linebacker.",
    also: "Some teams put a third safety in this job and call it the star.",
    cites: [
      { field: "sum", source: "pff-packages", season: 2025 },
      ...cite("where", "wiki-nickelback"),
      ...cite("looks", "wiki-nickelback"),
      { field: "also", source: "nfl-star", season: 2026 },
    ],
  },
  {
    id: "free-safety",
    name: "Free safety",
    abbr: "FS",
    side: "defense",
    team: "defense",
    sum: "He is the last line of defense and helps wherever the ball goes.",
    where: "Deep, usually 10 to 15 yards back. He is often the deeper of the two safeties.",
    looks: [
      run("He comes forward and tackles anyone who gets past the other defenders.", ["fs"], {
        also: { offense: ["rb"] },
      }),
      pass("He reads the quarterback, stays deeper than the receivers, and moves to the throw.", ["fs"], {
        also: { offense: ["x", "h"] },
      }),
    ],
    good: "Covering a lot of ground, good judgment, catching or knocking down the ball, and tackling in the open field.",
    watch: "He is often off the screen at the snap. Watch the replay to see where he started.",
    works: "He helps the cornerbacks, who can take more risks when he is behind them.",
    also: "Many teams swap the two safeties' jobs from play to play. Broadcasts say single high for one deep safety and two high for two.",
    cites: cite("where", "wiki-safety").concat(cite("looks", "wiki-safety")),
  },
  {
    id: "strong-safety",
    name: "Strong safety",
    abbr: "SS",
    side: "defense",
    team: "defense",
    sum: "He is a mix of linebacker and defensive back.",
    where:
      "Usually closer to the line than the free safety, on the tight end's side. In this diagram both safeties start deep.",
    looks: [
      run("He comes up and joins the linebackers.", ["ss"], { also: { offense: ["rb"] } }),
      pass("He often covers a tight end or a back. Here he guards a deep area.", ["ss"], {
        also: { offense: ["y", "z"] },
      }),
    ],
    good: "Tackling, with enough speed to cover.",
    watch:
      "Look for a safety who walks toward the line before the snap. He is adding a defender to the box, the area near the ball between the tackles.",
    works: "He helps the linebackers against the run and the cornerbacks against the pass.",
    also: "A strong safety who plays near the line a lot is called a box safety.",
    cites: cite("where", "wiki-safety").concat(cite("looks", "wiki-safety")),
  },
  /* ---------- Special teams ---------- */
  {
    id: "kicker",
    name: "Kicker",
    abbr: "K",
    side: "special",
    team: "offense",
    sum: "He kicks field goals and extra points, and usually kickoffs.",
    where:
      "Behind and beside the holder on a field goal. On a kickoff he stands alone, far behind his teammates.",
    looks: [
      {
        id: "field-goal",
        name: "On a field goal",
        text: "He waits for the snap and hold, takes a few steps, and kicks the ball off the ground.",
        play: "field-goal",
        players: ["k"],
      },
      {
        id: "kickoff",
        name: "On a kickoff",
        text: "He aims for the landing zone, between the 20 and the goal line. He can't cross midfield until the ball touches the ground or a player in the landing zone or the end zone.",
        play: "kickoff",
        players: ["k"],
        also: { defense: ["kr-left"] },
      },
    ],
    good: "Accuracy, distance, and the same motion every time.",
    watch: "Where does the ball go, compared with the uprights or the landing zone?",
    works:
      "He depends on the long snapper and the holder. A small mistake by either one can ruin his timing.",
    cites: [...cite("sum", "wiki-placekicker"), rule("looks", "6-1-3")],
  },
  {
    id: "punter",
    name: "Punter",
    abbr: "P",
    side: "special",
    team: "offense",
    sum: "He kicks the ball away on fourth down, so the opponent starts far from the end zone it wants.",
    where: "About 15 yards behind the line. The diagram draws him closer to save space.",
    looks: [
      {
        id: "punt",
        name: "On a punt",
        text: "He catches the snap, takes a step or two, and drops the ball onto his foot. A good punt is high enough for his teammates to get there.",
        play: "punt",
        players: ["p"],
        also: { offense: ["gn-left", "gn-right"] },
      },
    ],
    good: "Height, distance, and placing the ball near the goal line without reaching it.",
    watch: "Count how long the ball stays in the air, which is called hang time. Then see where it bounces.",
    works: "His height buys time for the gunners. On field goals, he is often the holder too.",
    cites: cite("good", "wiki-punter").concat(
      cite("works", "wiki-punter", "wiki-holder"),
      cite("where", "itp-punt"),
    ),
  },
  {
    id: "long-snapper",
    name: "Long snapper",
    abbr: "LS",
    side: "special",
    team: "offense",
    sum: "He is a specialist who snaps the ball a long way on kicks.",
    where: "In the center's spot, on punts and field goals.",
    looks: [
      {
        id: "punt",
        name: "On a punt",
        text: "He snaps the ball about 15 yards, blocks, then runs downfield to tackle the returner.",
        play: "punt",
        players: ["ls"],
      },
      {
        id: "field-goal",
        name: "On a field goal",
        text: "He snaps it seven or eight yards to the holder, then blocks.",
        play: "field-goal",
        players: ["ls"],
      },
    ],
    good: "A fast, accurate snap, every time.",
    watch: "You mostly notice him when a snap is bad.",
    works: "He works with the punter, the holder, and the kicker.",
    also: "On these kicks, a defender near the line must stand outside the snapper's shoulders.",
    cites: [...cite("looks", "wiki-long-snapper"), rule("also", "9-1-3")],
  },
  {
    id: "holder",
    name: "Holder",
    abbr: "H",
    side: "special",
    team: "offense",
    sum: "He catches the snap and holds the ball still for the kicker.",
    where: "On one knee, about seven yards behind the line.",
    looks: [
      {
        id: "field-goal",
        name: "On a field goal",
        text: "He catches the snap, sets the ball on the ground, and turns the laces away from the kicker. He has about a second.",
        play: "field-goal",
        players: ["h"],
        also: { offense: ["k"] },
      },
    ],
    good: "Sure, quick hands.",
    watch: "Look for a quick spin of the ball. He is turning the laces.",
    works: "He is usually the punter or a backup quarterback, because both handle the ball well.",
    cites: cite("where", "wiki-holder").concat(cite("looks", "wiki-holder"), cite("works", "wiki-holder")),
  },
  {
    id: "gunner",
    name: "Gunner",
    abbr: "GN",
    side: "special",
    team: "offense",
    sum: "He sprints downfield on a punt to reach the returner first.",
    where: "Split wide, near each sideline.",
    looks: [
      {
        id: "punt",
        name: "On a punt",
        text: "He fights past one or two blockers, runs to the returner, and tackles him or forces a fair catch.",
        play: "punt",
        players: ["gn-left", "gn-right"],
        also: { defense: ["pr"] },
      },
    ],
    good: "Speed, and getting free from two blockers.",
    watch: "Look for two or three men fighting along the sideline while everyone else watches the ball.",
    works: "He needs a high punt. Jammers from the other team try to slow him down.",
    also: "Only the widest eligible players, usually the gunners, can go more than a yard downfield before the ball is kicked. That rule is why the job exists.",
    cites: [...cite("looks", "wiki-gunner"), rule("also", "9-1-2")],
  },
  {
    id: "jammer",
    name: "Jammer",
    abbr: "VI",
    side: "special",
    team: "defense",
    sum: "He blocks a gunner, to give the punt returner time and space.",
    where:
      "Across from a gunner. Two jammers on one gunner are called a vise, so this diagram labels them VI.",
    looks: [
      {
        id: "punt",
        name: "On a punt",
        text: "He slows the gunner at the snap, then runs with him and stays between him and the returner.",
        play: "punt-jam",
        players: ["vi-1", "vi-2", "vi-3", "vi-4"],
        also: { offense: ["gn-left", "gn-right"], defense: ["pr"] },
      },
    ],
    good: "Staying in front of a faster player.",
    watch: "Does the gunner get free? If he does, there is probably no return.",
    works: "He works for the punt returner.",
    cites: cite("looks", "wiki-gunner"),
  },
  {
    id: "personal-protector",
    name: "Personal protector",
    abbr: "PP",
    side: "special",
    team: "offense",
    sum: "He is the last blocker in front of the punter.",
    where: "About five yards behind the line. He is also called the upback.",
    looks: [
      {
        id: "punt",
        name: "On a punt",
        text: "He finds the rusher who got through and blocks him. He can also take the snap himself on a fake.",
        play: "punt",
        players: ["pp"],
        also: { offense: ["p"] },
      },
    ],
    good: "Judgment. He has to pick the most dangerous rusher in an instant.",
    watch: "Look for the man who points at rushers before the snap.",
    works: "He often makes the blocking calls, and he protects the punter.",
    cites: cite("looks", "wiki-upback").concat(cite("where", "itp-punt", "wiki-upback")),
  },
  {
    id: "returner",
    name: "Returner",
    abbr: "PR, KR",
    side: "special",
    team: "defense",
    sum: "He catches the other team's kick and runs it back.",
    where: "Deep, near where the kick should land. A kickoff can have two returners.",
    looks: [
      {
        id: "punt",
        name: "On a punt",
        text: "He catches the ball and runs, lets it bounce, or signals a fair catch, which means nobody can hit him but he can't run.",
        play: "punt",
        players: ["pr"],
        also: { offense: ["gn-left", "gn-right"] },
      },
      {
        id: "kickoff",
        name: "On a kickoff",
        text: "He catches the kick, picks a gap between the blockers, and runs through it at full speed.",
        play: "kickoff",
        players: ["kr-left"],
      },
    ],
    good: "Judging a ball in the air, sure hands, quickness, and seeing the opening.",
    watch: "An arm waved above his head means a fair catch. On a kickoff, see which gap he picks.",
    works:
      "On punts, jammers slow the gunners for him. On kickoffs, the nine or more blockers in front of him open a gap.",
    cites: [...cite("good", "wiki-returner"), rule("watch", "10-2-2")],
  },
];

export const positionById: Record<string, Position> = Object.fromEntries(POSITIONS.map((p) => [p.id, p]));

/** The topic that shows a position at work, by position id. */
export const POSITION_TOPICS: Record<string, string> = {
  quarterback: "routes",
  "wide-receiver": "routes",
  "tight-end": "routes",
  "running-back": "run-game",
  fullback: "run-game",
  center: "run-game",
  guard: "run-game",
  tackle: "run-game",
  "nose-tackle": "run-game",
  "defensive-tackle": "run-game",
  "defensive-end": "coverages",
  "edge-rusher": "coverages",
  linebacker: "coverages",
  cornerback: "coverages",
  "slot-corner": "coverages",
  "free-safety": "coverages",
  "strong-safety": "coverages",
};
