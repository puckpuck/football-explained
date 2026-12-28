export interface Term {
  /** Permanent. Links and search use it. */
  id: string;
  term: string;
  meaning: string;
}

export const TERMS: Term[] = [
  {
    id: "foul",
    term: "Foul",
    meaning: "A broken rule. An official marks it with a yellow flag.",
  },
  {
    id: "penalty",
    term: "Penalty",
    meaning: "The cost of a foul, usually in yards.",
  },
  {
    id: "spot-foul",
    term: "Spot foul",
    meaning: "A foul that is enforced from the place where it happened.",
  },
  {
    id: "loss-of-down",
    term: "Loss of down",
    meaning: "The team does not get to play the down again.",
  },
  {
    id: "offsetting",
    term: "Offsetting",
    meaning: "Fouls by both teams cancel, and the down is played again.",
  },
  {
    id: "play-clock",
    term: "Play clock",
    meaning: "The countdown to the next snap.",
  },
  {
    id: "spike",
    term: "Spike",
    meaning: "Throwing the ball into the ground right after the snap to stop the clock. It costs a down.",
  },
  {
    id: "kneel-down",
    term: "Kneel-down",
    meaning: "Ending a play at once, by dropping to a knee, to let the clock run.",
  },
  {
    id: "victory-formation",
    term: "Victory formation",
    meaning: "The tight group that a team uses to kneel safely.",
  },
  {
    id: "runoff",
    term: "Runoff",
    meaning: "Time that officials take off the clock as a penalty.",
  },
  {
    id: "untimed-down",
    term: "Untimed down",
    meaning: "A play that is run with no time on the clock.",
  },
  {
    id: "challenge",
    term: "Challenge",
    meaning: "A coach's request for a video review.",
  },
  {
    id: "hurry-up",
    term: "Hurry-up",
    meaning: "Running plays without a huddle to save time.",
  },
  {
    id: "field-goal-range",
    term: "Field goal range",
    meaning: "How far from the goal a team's kicker can be trusted.",
  },
  {
    id: "snap",
    term: "Snap",
    meaning: "The quick backward pass from the center that starts a play.",
  },
  {
    id: "down",
    term: "Down",
    meaning: "One play, or one of the four tries to gain 10 yards.",
  },
  {
    id: "line-to-gain",
    term: "Line to gain",
    meaning: "The spot the offense must reach for a new first down. TV shows it as a yellow line.",
  },
  {
    id: "drive",
    term: "Drive",
    meaning: "All the plays in one team's turn with the ball.",
  },
  {
    id: "end-zone",
    term: "End zone",
    meaning: "The 10-yard area past each goal line.",
  },
  {
    id: "turnover",
    term: "Turnover",
    meaning: "Losing the ball by a fumble or an interception.",
  },
  {
    id: "turnover-on-downs",
    term: "Turnover on downs",
    meaning: "Failing on fourth down, which gives the other team the ball there.",
  },
  {
    id: "punt",
    term: "Punt",
    meaning: "A kick from the hands that gives the ball to the other team, farther away.",
  },
  {
    id: "field-position",
    term: "Field position",
    meaning: "Where on the field a drive starts or stands.",
  },
  {
    id: "touchback",
    term: "Touchback",
    meaning: "A dead ball behind the goal line that comes back out to a set yard line.",
  },
  {
    id: "fair-catch",
    term: "Fair catch",
    meaning: "A returner's arm signal that he will catch the kick and not run.",
  },
  {
    id: "personnel",
    term: "Personnel",
    meaning:
      "Who is on the field. The number counts running backs first, then tight ends, so 12 personnel is 1 back and 2 tight ends. The rest of the five skill players are wide receivers, so 12 has 2.",
  },
  {
    id: "formation",
    term: "Formation",
    meaning: "Where those players stand. One personnel group can use many formations.",
  },
  {
    id: "line-of-scrimmage",
    term: "Line of scrimmage",
    meaning:
      "The line where the ball is spotted. The offense needs at least seven players on it at the snap.",
  },
  {
    id: "on-and-off-the-line",
    term: "On and off the line",
    meaning:
      "A lineman counts as on the line if his helmet reaches the center's waist. That is why guards and tackles can set up slightly behind the center. A player off the line must be clearly behind that point.",
  },
  {
    id: "eligible-receiver",
    term: "Eligible receiver",
    meaning:
      "A player who can catch a forward pass: the two ends of the line and the players behind it. He must also wear an eligible number or report to the referee. A quarterback under center isn't eligible unless he first moves to a legal spot and stops.",
  },
  {
    id: "strong-side",
    term: "Strong side",
    meaning: "The side with the tight end, or with more receivers. The other side is the weak side.",
  },
  { id: "slot", term: "Slot", meaning: "The space between the offensive line and the widest receiver." },
  {
    id: "box",
    term: "Box",
    meaning:
      "The area near the ball between the tackles, about five yards deep. More defenders in the box means better run defense.",
  },
  {
    id: "gap",
    term: "Gap",
    meaning:
      "A space between two blockers. The A gap is beside the center, B is between guard and tackle, and C is outside the tackle.",
  },
  {
    id: "under-center",
    term: "Under center",
    meaning:
      "The quarterback takes the snap directly from the center's hands. In shotgun, he stands back and catches it.",
  },
  {
    id: "base-nickel-dime",
    term: "Base, nickel, dime",
    meaning: "Defensive packages with four, five, and six defensive backs.",
  },
  {
    id: "secondary",
    term: "Secondary",
    meaning: "The cornerbacks and safeties, also called defensive backs.",
  },
  {
    id: "man-and-zone",
    term: "Man and zone",
    meaning: "In man coverage a defender follows one receiver. In zone coverage he guards an area.",
  },
  {
    id: "blitz",
    term: "Blitz",
    meaning: "A rush by five or more defenders, or by a player who normally covers.",
  },
  { id: "play-action", term: "Play-action", meaning: "A fake handoff followed by a pass." },
  { id: "jam", term: "Jam", meaning: "A defender's shove on a receiver near the line, to slow the route." },
  { id: "seam", term: "Seam", meaning: "The lane between two zone defenders, often up the field." },
  { id: "set-the-edge", term: "Set the edge", meaning: "Keep a runner from getting outside." },
  { id: "run-fit", term: "Run fit", meaning: "The gap or job that each defender takes against a run." },
  { id: "red-zone", term: "Red zone", meaning: "The area inside the opponent's 20." },
  { id: "down-lineman", term: "Down lineman", meaning: "A defender who starts with a hand on the ground." },
  {
    id: "edge-rusher",
    term: "Edge rusher",
    meaning:
      "The defender who rushes the passer from outside the offensive tackle. He can be a defensive end or an outside linebacker.",
  },
  { id: "pocket", term: "Pocket", meaning: "The protected space that the blockers make around the passer." },
  { id: "motion", term: "Motion", meaning: "An offensive player moving before the snap." },
];
