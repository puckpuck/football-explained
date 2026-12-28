import { ROLES, type Player } from "@football/content";
import { viewHref } from "../lib/url";

/** What a player's popup says, with a link to his position page when there is one. */
export function rolePopup(player: Player, look?: string) {
  const { name, job, position } = ROLES[player.role];
  return {
    title: name,
    body: (
      <>
        <p>{job}</p>
        {position && (
          <p>
            <a className="next" href={viewHref({ kind: "position", id: position, look })}>
              More about this position
            </a>
          </p>
        )}
      </>
    ),
  };
}
