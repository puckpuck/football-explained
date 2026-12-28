export interface Topic {
  id: string;
  name: string;
  summary: string;
  live: boolean;
  /** Short name for the phone tab bar, which has room for three topics. */
  tab?: string;
}

/** Learning order. The home page and header read this list. Set `live` when the topic ships. */
export const TOPICS: Topic[] = [
  {
    id: "basics",
    name: "How the game works",
    summary: "The field, downs, possession, and every way to score.",
    live: true,
    tab: "Basics",
  },
  {
    id: "positions",
    name: "Positions",
    summary: "What each of the 22 players does, and what makes one good at it.",
    live: true,
    tab: "Positions",
  },
  {
    id: "formations",
    name: "Formations",
    summary: "Offensive, defensive, and special teams looks, and how to spot them.",
    live: true,
    tab: "Formations",
  },
  {
    id: "routes",
    name: "Routes and passing concepts",
    summary: "The route tree, and how routes combine to get someone open.",
    live: false,
  },
  { id: "run-game", name: "The run game", summary: "Gaps, blocking schemes, and options.", live: false },
  {
    id: "coverages",
    name: "Coverages and blitzes",
    summary: "How defenses cover, disguise, and bring pressure.",
    live: false,
  },
  {
    id: "penalties",
    name: "Penalties",
    summary: "What each flag means, what it costs, and why it was called.",
    live: false,
  },
  {
    id: "clock",
    name: "Clock and game management",
    summary: "Timeouts, two-minute drives, and when to go for it.",
    live: false,
  },
  {
    id: "teams",
    name: "Teams and players",
    summary: "Look up a team or player to see how they play, on the same diagrams.",
    live: false,
  },
];
