import { SIGNAL_VIEW, drawSignal } from "@football/field";
import { Shapes } from "./Shapes";

/** The referee making one signal. The text beside it says the same, so a screen reader skips the drawing. */
export default function SignalDrawing({ id }: { id: string }) {
  const { left, top, width, height } = SIGNAL_VIEW;
  return (
    <svg className="signal" viewBox={`${left} ${top} ${width} ${height}`} aria-hidden="true">
      <Shapes shapes={drawSignal(id)} />
    </svg>
  );
}
