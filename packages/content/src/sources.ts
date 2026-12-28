export interface Source {
  /** Permanent. Citations use it. */
  id: string;
  publisher: string;
  page: string;
  url: string;
  usedFor: string;
}

export const FORMATION_SOURCES: Source[] = [
  {
    id: "pff-personnel",
    publisher: "PFF",
    page: "Offensive personnel trends",
    url: "https://www.pff.com/news/fantasy-football-nfl-personnel-trends-how-heavier-groupings-are-shrinking-the-fantasy-flex-pool",
    usedFor: "Share of plays by offensive personnel",
  },
  {
    id: "pff-packages",
    publisher: "PFF",
    page: "Base, nickel, and dime trends",
    url: "https://www.pff.com/news/fantasy-football-tracking-base-nickel-and-dime-trends-to-exploit-2026-fantasy-matchups",
    usedFor: "Share of plays by defensive package",
  },
  {
    id: "nfl-formations-101",
    publisher: "NFL Football Operations",
    page: "Formations 101",
    url: "https://operations.nfl.com/learn-the-game/nfl-basics/formations-101/",
    usedFor: "Formation basics",
  },
  {
    id: "rulebook",
    publisher: "NFL",
    page: "2026 rulebook",
    url: "https://static.www.nfl.com/image/upload/fl_attachment/league/tqivdkzt9mu6wdgsh1ku.pdf",
    usedFor: "Rules, including seven players on the line (7-5-1)",
  },
  {
    id: "nfl-kickoff-2024",
    publisher: "NFL.com",
    page: "The dynamic kickoff",
    url: "https://www.nfl.com/news/2024-nfl-season-explaining-rules-for-new-dynamic-kickoff",
    usedFor: "Kickoff alignment and landing zone",
  },
  {
    id: "bucs-kickoff-2026",
    publisher: "Buccaneers.com",
    page: "2026 kickoff changes",
    url: "https://www.buccaneers.com/news/kickoffs-tweaked-again-in-nfl-short-list-2026-rules-changes",
    usedFor: "Setup zone and onside kick changes",
  },
  {
    id: "fox-rules-2026",
    publisher: "FOX Sports",
    page: "2026 rule changes",
    url: "https://www.foxsports.com/stories/nfl/2026-nfl-rule-changes-tush-push-stay-5-proposals-voted",
    usedFor: "Tush push status",
  },
  {
    id: "cbs-onside",
    publisher: "CBS Sports",
    page: "Onside kick recovery rate",
    url: "https://www.cbssports.com/nfl/news/nfl-plans-to-boost-onside-kick-success-rate-after-all-time-low-excitement",
    usedFor: "Onside kick results",
  },
  {
    id: "fos-tush-push",
    publisher: "Front Office Sports",
    page: "The tush push in 2025",
    url: "https://frontofficesports.com/article/nfl-sees-no-new-calls-to-ban-controversial-tush-push/",
    usedFor: "Tush push first down rate",
  },
  {
    id: "mq-cover-6",
    publisher: "MatchQuarters",
    page: "Cover 6 and Cover 8",
    url: "https://www.matchquarters.com/p/what-is-cover-6-vs-cover-8-nfl-defense-explained-vic-fangio",
    usedFor: "Which side plays quarters",
  },
  {
    id: "apc-penny",
    publisher: "Acme Packing Company",
    page: "The Penny package",
    url: "https://www.acmepackingcompany.com/green-bay-packers-analysis/85251/explaining-the-green-bay-packers-new-3-safety-package",
    usedFor: "Penny with five on the line",
  },
  {
    id: "usaf-mug",
    publisher: "USA Football",
    page: "The Vikings' third-down pressures",
    url: "https://blogs.usafootball.com/blog/7167/a-grade-a-defense-the-minnesota-vikings-and-their-third-down-a-gap-pressures",
    usedFor: "Mug look",
  },
  {
    id: "itp-punt",
    publisher: "Scouting Academy",
    page: "Spread punt formation",
    url: "https://scoutingacademy.com/itp-glossary-spread-punt-formation/",
    usedFor: "Depth of the punt protector",
  },
  {
    id: "wiki-wildcat",
    publisher: "Wikipedia",
    page: "Wildcat formation",
    url: "https://en.wikipedia.org/wiki/Wildcat_formation",
    usedFor: "Miami in 2008",
  },
  {
    id: "wiki-seattle",
    publisher: "Wikipedia",
    page: "Seattle Cover 3",
    url: "https://en.wikipedia.org/wiki/Seattle_Cover_3_defense",
    usedFor: "Seattle's front",
  },
];

const wiki = (id: string, page: string, path: string): Source => ({
  id,
  publisher: "Wikipedia",
  page,
  url: `https://en.wikipedia.org/wiki/${path}`,
  usedFor: `${page} page`,
});

/** Used by Positions, which also uses the rulebook and some of the sources above. */
const POSITION_SOURCES: Source[] = [
  wiki("wiki-quarterback", "Quarterback", "Quarterback"),
  wiki("wiki-center", "Center", "Center_(gridiron_football)"),
  wiki("wiki-guard", "Guard", "Guard_(gridiron_football)"),
  wiki("wiki-tackle", "Tackle", "Tackle_(gridiron_football_position)"),
  wiki("wiki-lineman", "Lineman", "Lineman_(gridiron_football)"),
  wiki("wiki-running-back", "Running back", "Running_back"),
  wiki("wiki-fullback", "Fullback", "Fullback_(gridiron_football)"),
  wiki("wiki-h-back", "H-back", "H-back"),
  wiki("wiki-tight-end", "Tight end", "Tight_end"),
  wiki("wiki-wide-receiver", "Wide receiver", "Wide_receiver"),
  wiki("wiki-defensive-tackle", "Defensive tackle", "Defensive_tackle"),
  wiki("wiki-defensive-end", "Defensive end", "Defensive_end"),
  wiki("wiki-edge-rusher", "Edge rusher", "Edge_rusher"),
  wiki("wiki-linebacker", "Linebacker", "Linebacker"),
  wiki("wiki-cornerback", "Cornerback", "Cornerback"),
  wiki("wiki-nickelback", "Nickelback", "Nickelback_(American_football)"),
  wiki("wiki-safety", "Safety", "Safety_(gridiron_football_position)"),
  wiki("wiki-placekicker", "Placekicker", "Placekicker"),
  wiki("wiki-punter", "Punter", "Punter_(gridiron_football)"),
  wiki("wiki-long-snapper", "Long snapper", "Long_snapper"),
  wiki("wiki-holder", "Holder", "Holder_(gridiron_football)"),
  wiki("wiki-gunner", "Gunner", "Gunner_(American_football)"),
  wiki("wiki-upback", "Upback", "Upback"),
  wiki("wiki-returner", "Return specialist", "Return_specialist"),
  {
    id: "pff-techniques",
    publisher: "PFF",
    page: "Defensive line techniques (2011)",
    url: "https://www.pff.com/news/defensive-line-techniques-the-prototypes",
    usedFor: "Technique numbers",
  },
  {
    id: "bucs-linebackers",
    publisher: "Buccaneers.com",
    page: "Mike, Will, and Sam (2015)",
    url: "https://www.buccaneers.com/news/red-chalk-talk-mike-vs-will-vs-sam-15693595",
    usedFor: "Linebacker names",
  },
  {
    id: "nfl-star",
    publisher: "NFL.com",
    page: "The star position (2026)",
    url: "https://www.nfl.com/news/star-power-cooper-dejean-derwin-james-headline-nfl-s-top-five-players-at-an-increasingly-vital-position",
    usedFor: "The star position",
  },
];

/** Used by Routes. */
const ROUTE_SOURCES: Source[] = [
  {
    id: "br-route-tree",
    publisher: "Bleacher Report",
    page: "The route tree (2014)",
    url: "https://bleacherreport.com/articles/2016841-nfl-101-breaking-down-the-basics-of-the-route-tree",
    usedFor: "Route shapes, depths, and numbers",
  },
  {
    id: "br-combos",
    publisher: "Bleacher Report",
    page: "Basic route combinations (2014)",
    url: "https://syndication.bleacherreport.com/amp/2024638-nfl-101-introducing-the-basic-route-combinations.amp.html",
    usedFor: "Slant-flat and dagger",
  },
  wiki("wiki-route", "Route", "Route_(gridiron_football)"),
  wiki("wiki-cover-3", "Zone defense", "Cover_3"),
  wiki("wiki-play-action", "Play-action pass", "Play-action_pass"),
  wiki("wiki-screen", "Screen pass", "Screen_pass"),
  {
    id: "usa-slant-flat",
    publisher: "USA Football",
    page: "Slant-flat (2019)",
    url: "https://blogs.usafootball.com/blog/7512/detailing-slant-flat-and-how-the-quarterback-should-read-it",
    usedFor: "Slant-flat",
  },
  {
    id: "glazier-smash",
    publisher: "Glazier Clinics",
    page: "Smash (2021)",
    url: "https://www.glazierclinics.com/football-coach-resources/basic-passing-concepts-smash-concept",
    usedFor: "Smash",
  },
  {
    id: "fpc-mesh",
    publisher: "Football Play Card",
    page: "Mesh",
    url: "https://footballplaycard.com/blog/the-complete-guide-to-the-mesh-concept",
    usedFor: "Mesh",
  },
  {
    id: "fpc-stick",
    publisher: "Football Play Card",
    page: "Stick",
    url: "https://footballplaycard.com/blog/mastering-the-stick-concept-football",
    usedFor: "Stick",
  },
  {
    id: "yfo-flood",
    publisher: "Youth Football Online",
    page: "Flood",
    url: "https://youthfootballonline.com/?p=18212",
    usedFor: "Flood",
  },
  {
    id: "smart-verticals",
    publisher: "Smart Football",
    page: "Four verticals (2009)",
    url: "https://smartfootball.blogspot.com/2009/03/getting-vertical-with-dan-gonzalez.html",
    usedFor: "Four verticals",
  },
  {
    id: "fox-klatt",
    publisher: "FOX Sports",
    page: "Joel Klatt on coverages (2025)",
    url: "https://www.foxsports.com/stories/college-football/understanding-football-joel-klatt-breaking-down-defensive-coverages",
    usedFor: "The weak spot of Cover 3",
  },
];

const CLOCK_SOURCES: Source[] = [
  {
    id: "vertize-fourth-down",
    publisher: "Vertize Sports",
    page: "Fourth-down decisions (2026)",
    url: "https://vertizesports.com/blog/nfl-fourth-down-decisions",
    usedFor: "How often teams go for it",
  },
];

/** Used by Coverages and The run game. */
const PLAY_SOURCES: Source[] = [
  {
    id: "br-cover-3",
    publisher: "Bleacher Report",
    page: "Cover 3 (2014)",
    url: "https://bleacherreport.com/articles/2047445-nfl-101-introducing-the-basics-of-cover-3",
    usedFor: "Cover 3 and disguise",
  },
  {
    id: "br-cover-4",
    publisher: "Bleacher Report",
    page: "Cover 4 (2014)",
    url: "https://bleacherreport.com/articles/2094989-nfl-101-introducing-the-basics-of-cover-4",
    usedFor: "Cover 4",
  },
  wiki("wiki-tampa-2", "Tampa 2", "Tampa_2"),
  wiki("wiki-blitz", "Blitz", "Blitz_(gridiron_football)"),
  wiki("wiki-zone-blitz", "Zone blitz", "Zone_blitz"),
  wiki("wiki-zone-blocking", "Zone blocking", "Zone_blocking"),
  wiki("wiki-power-run", "Power run", "Power_run"),
  wiki("wiki-counter", "Counter run", "Counter_run"),
  wiki("wiki-trap", "Trap run", "Trap_run"),
  wiki("wiki-sweep", "Sweep", "Sweep_(American_football)"),
  wiki("wiki-draw", "Draw play", "Draw_play"),
  wiki("wiki-read-option", "Read option and RPO", "Read_option"),
  wiki("wiki-sneak", "Quarterback sneak", "Quarterback_sneak"),
];

export const SOURCES: Source[] = [
  ...FORMATION_SOURCES,
  ...POSITION_SOURCES,
  ...ROUTE_SOURCES,
  ...CLOCK_SOURCES,
  ...PLAY_SOURCES,
];
export const sourceById: Record<string, Source> = Object.fromEntries(SOURCES.map((s) => [s.id, s]));
