import { DRIVE } from "./drive";
import { ENDGAME_START } from "./endgame";
import { FLAG_CALLS } from "./flagCalls";
import { FOUL_SCENES } from "./foulScenes";
import { FORMATIONS } from "./formations";
import { GUIDES } from "./guides";
import { LESSONS } from "./lessonList";
import { PENALTIES } from "./penalties";
import { DEFENSE_PACKAGES, OFFENSE_PERSONNEL, PERSONNEL_SEASON } from "./personnel";
import { PLAYS } from "./plays";
import { POSITIONS } from "./positions";
import { ROLES } from "./roles";
import { SIGNALS } from "./signals";
import { SOURCES } from "./sources";
import { TERMS } from "./terms";
import { TOPICS } from "./topics";
import { RULES_SEASON } from "./wholeField";

/** The folder that holds the JSON files. A breaking change to their shape needs a new version. */
export const CONTENT_PATH = "content/v1";

/** The content as JSON files for the future API and phone apps. The key is the file name. */
export const CONTENT_FILES: Record<string, object> = {
  topics: { topics: TOPICS },
  formations: { formations: FORMATIONS, roles: Object.values(ROLES) },
  positions: { positions: POSITIONS, plays: Object.values(PLAYS) },
  lessons: { lessons: LESSONS },
  guides: { season: RULES_SEASON, guides: GUIDES, drive: DRIVE, endgame: ENDGAME_START },
  penalties: {
    season: RULES_SEASON,
    penalties: PENALTIES,
    signals: SIGNALS,
    flagCalls: FLAG_CALLS,
    scenes: FOUL_SCENES,
  },
  personnel: { season: PERSONNEL_SEASON, offense: OFFENSE_PERSONNEL, defense: DEFENSE_PACKAGES },
  terms: { terms: TERMS },
  sources: { sources: SOURCES },
};
