import type { FoulScene } from "@football/content";
import { drawFoul } from "@football/field";
import Field from "./Field";

/** The players at the moment of a foul. The ring marks the player who fouls. */
export default function FoulDiagram({ scene }: { scene: FoulScene }) {
  const { teams, view, arrows } = drawFoul(scene);
  const { team, id } = scene.by;
  return (
    <figure className="foul-diagram">
      <Field
        formation={teams[team]}
        opponent={teams[team === "offense" ? "defense" : "offense"]}
        highlight={[id]}
        arrows={arrows}
        hideLineRule
        hideBall
        view={view}
      />
      <figcaption>
        {scene.text} <span className="muted">The ring marks the player who fouls.</span>
      </figcaption>
    </figure>
  );
}
