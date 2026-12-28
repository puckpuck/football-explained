/** What a player on a diagram is called and does. Ids are permanent. */
export interface Role {
  id: string;
  name: string;
  job: string;
  /** Id of the position page that explains more. */
  position?: string;
}

const role = (id: string, name: string, job: string, position?: string): Role => ({
  id,
  name,
  job,
  ...(position && { position }),
});

const LIST: Role[] = [
  // Offense
  role(
    "left-tackle",
    "Left tackle",
    "Protects the edge. He guards a right-handed quarterback's blind side, the side he can't see as he throws.",
    "tackle",
  ),
  role(
    "left-guard",
    "Left guard",
    "Blocks inside, and often pulls: he leaves his spot and runs along the line to lead a run.",
    "guard",
  ),
  role("center", "Center", "Snaps the ball and usually calls out the blocking.", "center"),
  role("right-guard", "Right guard", "Blocks inside next to the center.", "guard"),
  role("right-tackle", "Right tackle", "Protects the right edge.", "tackle"),
  role(
    "extra-tackle",
    "Extra tackle",
    "A sixth lineman who reports as eligible and blocks like a tight end.",
    "tackle",
  ),
  role("quarterback", "Quarterback", "Runs the offense and throws the ball.", "quarterback"),
  role(
    "running-back",
    "Running back",
    "Carries the ball, catches short passes, and blocks blitzers.",
    "running-back",
  ),
  role("fullback", "Fullback", "Mainly a lead blocker. He also catches short passes.", "fullback"),
  role(
    "tight-end-y",
    "Tight end (Y)",
    "The traditional tight end. He blocks next to the tackle, usually on the line, and runs routes.",
    "tight-end",
  ),
  role(
    "tight-end-u",
    "Second tight end (U)",
    "Often lines up off the line and moves before the snap.",
    "tight-end",
  ),
  role("tight-end-f", "Third tight end (F)", "Adds a blocker and can still go out for a pass.", "tight-end"),
  role(
    "split-end",
    "Split end (X)",
    "A receiver, usually on the line of scrimmage, who often faces the top cornerback alone.",
    "wide-receiver",
  ),
  role(
    "flanker",
    "Flanker (Z)",
    "A wide receiver who lines up off the line, so he can go in motion, which means move before the snap.",
    "wide-receiver",
  ),
  role(
    "slot-receiver",
    "Slot receiver (H)",
    "Lines up inside and works the middle of the field. Often labeled H, but letters vary by team.",
    "wide-receiver",
  ),
  role(
    "second-slot-receiver",
    "Slot receiver (S)",
    "The second slot receiver in four-receiver sets. Letters vary by team.",
    "wide-receiver",
  ),
  // Defense
  role(
    "defensive-end",
    "Defensive end",
    "Plays at the end of a four-man line. He rushes the passer and sets the edge, which means he keeps runs from getting outside.",
    "defensive-end",
  ),
  role(
    "defensive-end-inside",
    "Defensive end (three-man front)",
    "Plays inside and takes on blockers. The linebackers outside him keep runs from getting outside.",
    "defensive-end",
  ),
  role(
    "defensive-tackle",
    "Defensive tackle",
    "Fills an inside gap and pushes the middle of the pocket.",
    "defensive-tackle",
  ),
  role(
    "nose-tackle",
    "Nose tackle",
    "Lines up at or near the center and often takes on two blockers.",
    "nose-tackle",
  ),
  role("mike", "Middle linebacker (Mike)", "Usually calls the defense and covers the middle.", "linebacker"),
  role(
    "will",
    "Weakside linebacker (Will)",
    "Usually plays away from the tight end, chases runs, and covers backs.",
    "linebacker",
  ),
  role(
    "sam",
    "Strongside linebacker (Sam)",
    "Plays on the tight end's side and takes on blockers.",
    "linebacker",
  ),
  role(
    "outside-linebacker",
    "Outside linebacker",
    "Sets the edge, which means he keeps runs from getting outside. In a 3-4, he is a main pass rusher.",
    "edge-rusher",
  ),
  role(
    "inside-linebacker",
    "Inside linebacker",
    "Stops inside runs and covers the short middle.",
    "linebacker",
  ),
  role("linebacker", "Linebacker", "Plays behind the line against the run and short passes.", "linebacker"),
  role("cornerback", "Cornerback", "Covers the outside receivers.", "cornerback"),
  role(
    "nickel-back",
    "Nickel back",
    "The fifth defensive back, also called the slot corner. He covers the slot, blitzes, and tackles.",
    "slot-corner",
  ),
  role("extra-defensive-back", "Extra defensive back", "Added to cover another receiver.", "slot-corner"),
  role(
    "free-safety",
    "Free safety",
    "Usually the deeper safety. He reads the play and helps on long passes.",
    "free-safety",
  ),
  role(
    "strong-safety",
    "Strong safety",
    "Often plays closer to the line against runs and tight ends.",
    "strong-safety",
  ),
  role("safety", "Safety", "Protects deep or covers a tight end, depending on the call.", "strong-safety"),
  // Special teams
  role("kicker", "Kicker", "Takes field goals and extra points, and usually kickoffs.", "kicker"),
  role("coverage-player", "Coverage player", "Beats a block and tackles the returner."),
  role("front-line-blocker", "Front-line blocker", "Starts with a foot on the 35-yard line."),
  role(
    "setup-zone-blocker",
    "Setup-zone blocker",
    "Starts between the 35 and the 30, behind the front line.",
  ),
  role("kick-returner", "Kick returner", "Fields the kick and runs it back.", "returner"),
  role("hands-team-player", "Hands team player", "Chosen for reliable catching and recovery."),
  role(
    "long-snapper",
    "Long snapper",
    "A specialist who snaps the ball to the punter or holder.",
    "long-snapper",
  ),
  role("punt-guard", "Guard", "Blocks inside, then covers the kick on punts."),
  role("punt-tackle", "Tackle", "Blocks beside the guard."),
  role(
    "line-end",
    "End",
    "The last player on each end of the line. The wings stand just outside him, a step back.",
  ),
  role("wing", "Wing", "Lines up just off the line to block an edge rusher."),
  role("gunner", "Gunner", "Sprints downfield to reach the returner first.", "gunner"),
  role(
    "personal-protector",
    "Personal protector",
    "The last blocker before the punter. He often calls the protection.",
    "personal-protector",
  ),
  role("punter", "Punter", "Aims for distance, height, and direction.", "punter"),
  role("holder", "Holder", "Catches the snap and sets the ball. He is often the punter.", "holder"),
  role("kick-rusher", "Rusher", "Attacks the kick, or holds up blockers on a return."),
  role(
    "vise-player",
    "Jammer",
    "Blocks a gunner along the sideline. Two jammers on one gunner are called a vise.",
    "jammer",
  ),
  role("punt-returner", "Punt returner", "Catches the punt or calls for a fair catch.", "returner"),
  role("second-level-rusher", "Second-level rusher", "Follows the push and gets his hands up."),
  role("kick-safety", "Safety", "Watches for a fake and fields a short kick."),
];

export const ROLES: Record<string, Role> = Object.fromEntries(LIST.map((r) => [r.id, r]));
