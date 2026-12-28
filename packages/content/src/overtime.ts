import type { GuideSection } from "./guides";

/** The overtime rule. Every page that needs it uses this text. */
export const OVERTIME: GuideSection = {
  heading: "Overtime",
  text: [
    "In the regular season, a tied game gets one extra 10-minute period. Both teams usually get a chance with the ball. There are two exceptions: the team that kicked off first scores a safety, or the 10 minutes run out first.",
    "If one team is ahead after both have had a chance, it wins. If they are tied, the next score wins. The game can still end in a tie.",
    "In the playoffs, teams play 15-minute periods until one wins.",
  ],
  rules: ["16-1-3", "16-1-4"],
};
