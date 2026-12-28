import { useEffect, useState } from "react";
import type { Player, Teams } from "@football/content";
import type { Marker } from "@football/field";
import type { Selection } from "../components/Field";
import { rolePopup } from "../components/rolePopup";

/**
 * A player opens a popup with his job and a link to his page. Without JavaScript, he is the link.
 * The popup closes when `picture` changes. `lookFor` names the kind of play to open on his page.
 */
export function usePlayerPopup(
  teams: Teams,
  picture: string,
  linkFor?: (m: Marker) => string | undefined,
  lookFor?: (player: Player) => string | undefined,
) {
  const [selection, setSelection] = useState<Selection>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest("#pop, .p")) setSelection(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelection(null);
    document.addEventListener("click", onClick);
    addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      removeEventListener("keydown", onKey);
    };
  }, []);
  useEffect(() => setSelection(null), [picture]);
  if (!ready) return { linkFor };
  let popup = null;
  if (selection && selection !== "line") {
    const team = selection.team ? teams.defense : teams.offense;
    const player = team.players.find((p) => p.id === selection.id);
    if (player) popup = rolePopup(player, lookFor?.(player));
  }
  return { selection, onSelect: setSelection, popup };
}
