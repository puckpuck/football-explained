import type { FieldFigure } from "@football/content";
import { buildWholeField } from "@football/field";
import { Shapes } from "./Shapes";

/** The field from above. A `ball` slides to its new place when the figure changes. */
export default function WholeField({ figure }: { figure: FieldFigure }) {
  const { view, ground, marks, ball } = buildWholeField(figure);
  return (
    <div className={`field whole${figure.crop ? "" : " full"}`}>
      <svg
        viewBox={`${view.left} ${view.top} ${view.width} ${view.height}`}
        style={{ aspectRatio: `${view.width} / ${view.height}` }}
        role="img"
        aria-label={figure.alt}
      >
        <Shapes shapes={ground} />
        <Shapes shapes={marks} />
        {ball && (
          <g className="ball" style={{ transform: `translate(${ball.at[0]}px, ${ball.at[1]}px)` }}>
            <Shapes shapes={ball.shapes} />
          </g>
        )}
      </svg>
    </div>
  );
}
