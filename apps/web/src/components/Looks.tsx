interface Choice {
  id: string;
  name: string;
  text: string;
}
interface Props {
  label: string;
  choices: Choice[];
  chosen: string;
  onChoose: (id: string) => void;
}

/**
 * The switch between the versions of a play. On a computer each card holds its text. On a phone the names are
 * short buttons above the field, and the text of the chosen one is below it, so the choice and the picture
 * fit on one screen.
 */
export default function Looks({ label, choices, chosen, onChoose }: Props) {
  const single = choices.length === 1;
  return (
    <>
      <div className={`looks${single ? " single" : ""}`} role="group" aria-label={label}>
        {choices.map((c) =>
          single ? (
            <p key={c.id}>
              <b>{c.name}</b>
              <span>{c.text}</span>
            </p>
          ) : (
            <button key={c.id} type="button" aria-pressed={c.id === chosen} onClick={() => onChoose(c.id)}>
              <b>{c.name}</b>
              <span>{c.text}</span>
            </button>
          ),
        )}
      </div>
      {!single && (
        <p className="chosen needs-js" aria-live="polite">
          {choices.find((c) => c.id === chosen)!.text}
        </p>
      )}
    </>
  );
}
