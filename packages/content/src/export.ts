import { FORMATIONS } from "./formations";
import { DEFENSE_PACKAGES, OFFENSE_PERSONNEL, PERSONNEL_SEASON } from "./personnel";
import { ROLES } from "./roles";
import { FORMATION_SOURCES } from "./sources";
import { TERMS } from "./terms";
import { TOPICS } from "./topics";

/** The folder that holds the JSON files. A breaking change to their shape needs a new version. */
export const CONTENT_PATH = "content/v1";

/** The content as JSON files for the future API and phone apps. The key is the file name. */
export const CONTENT_FILES: Record<string, object> = {
  topics: { topics: TOPICS },
  formations: { formations: FORMATIONS, roles: Object.values(ROLES) },
  personnel: { season: PERSONNEL_SEASON, offense: OFFENSE_PERSONNEL, defense: DEFENSE_PACKAGES },
  terms: { terms: TERMS },
  sources: { sources: FORMATION_SOURCES },
};
