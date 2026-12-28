export interface Term {
  /** Permanent. Links and search use it. */
  id: string;
  term: string;
  meaning: string;
}

export const TERMS: Term[] = [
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
