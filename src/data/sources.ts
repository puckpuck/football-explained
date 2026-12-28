export interface Source {
  publisher: string;
  page: string;
  url: string;
  usedFor: string;
}

export const FORMATION_SOURCES: Source[] = [
  {
    publisher: "PFF",
    page: "Offensive personnel trends",
    url: "https://www.pff.com/news/fantasy-football-nfl-personnel-trends-how-heavier-groupings-are-shrinking-the-fantasy-flex-pool",
    usedFor: "Share of plays by offensive personnel",
  },
  {
    publisher: "PFF",
    page: "Base, nickel, and dime trends",
    url: "https://www.pff.com/news/fantasy-football-tracking-base-nickel-and-dime-trends-to-exploit-2026-fantasy-matchups",
    usedFor: "Share of plays by defensive package",
  },
  {
    publisher: "NFL Football Operations",
    page: "Formations 101",
    url: "https://operations.nfl.com/learn-the-game/nfl-basics/formations-101/",
    usedFor: "Formation basics",
  },
  {
    publisher: "Wikipedia",
    page: "Line of scrimmage",
    url: "https://en.wikipedia.org/wiki/Line_of_scrimmage",
    usedFor: "Seven players on the line",
  },
  {
    publisher: "NFL.com",
    page: "The dynamic kickoff",
    url: "https://www.nfl.com/news/2024-nfl-season-explaining-rules-for-new-dynamic-kickoff",
    usedFor: "Kickoff alignment and landing zone",
  },
  {
    publisher: "Buccaneers.com",
    page: "2026 kickoff changes",
    url: "https://www.buccaneers.com/news/kickoffs-tweaked-again-in-nfl-short-list-2026-rules-changes",
    usedFor: "Setup zone and onside kick changes",
  },
  {
    publisher: "FOX Sports",
    page: "2026 rule changes",
    url: "https://www.foxsports.com/stories/nfl/2026-nfl-rule-changes-tush-push-stay-5-proposals-voted",
    usedFor: "Tush push status",
  },
];
