export interface Topic {
  id: string;
  name: string;
  summary: string;
  live: boolean;
  /** The name in the menus. Keep it to one word if you can: the header has room for eight topics. */
  short: string;
  /** True for a topic with its own tab on phones: the ones that people look up during a game. */
  tab?: true;
}

/** Learning order. The home page and header read this list. Set `live` when the topic ships. */
export const TOPICS: Topic[] = [
  {
    id: "basics",
    name: "How the game works",
    short: "Basics",
    summary: "The field, downs, possession, and every way to score.",
    live: true,
  },
  {
    id: "positions",
    name: "Positions",
    short: "Positions",
    summary: "What each of the 22 players does, and what makes one good at it.",
    live: true,
  },
  {
    id: "formations",
    name: "Formations",
    short: "Formations",
    summary: "Offensive, defensive, and special teams looks, and how to spot them.",
    live: true,
    tab: true,
  },
  {
    id: "routes",
    name: "Routes and passing concepts",
    short: "Routes",
    summary: "The route tree, and how routes combine to get someone open.",
    live: true,
  },
  {
    id: "run-game",
    name: "The run game",
    short: "Run game",
    summary: "Gaps, blocking schemes, and options.",
    live: true,
  },
  {
    id: "coverages",
    name: "Coverages and blitzes",
    short: "Coverages",
    summary: "How defenses cover, disguise, and bring pressure.",
    live: true,
  },
  {
    id: "penalties",
    name: "Penalties",
    short: "Penalties",
    summary: "What each flag means, what it costs, and why it was called.",
    live: true,
    tab: true,
  },
  {
    id: "clock",
    name: "Clock and game management",
    short: "Clock",
    summary: "Timeouts, two-minute drives, and when to go for it.",
    live: true,
  },
  {
    id: "teams",
    name: "Teams and players",
    short: "Teams",
    summary: "Look up a team or player to see how they play, on the same diagrams.",
    live: false,
  },
];
