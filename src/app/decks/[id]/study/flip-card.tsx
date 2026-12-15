type Props = { front: string; back: string; flipped: boolean };

// Both faces share one grid cell, so the card grows to fit whichever side is longer.
const FACE =
  "col-start-1 row-start-1 flex flex-col rounded-2xl border border-line bg-surface p-6 text-center wrap-anywhere shadow-[0_2px_0_var(--color-line)] backface-hidden sm:p-10";

export function FlipCard({ front, back, flipped }: Props) {
  return (
    <div className="perspective-distant">
      <div
        className={`grid min-h-80 transition-transform duration-500 transform-3d motion-reduce:transition-none ${
          flipped ? "rotate-y-180" : ""
        }`}
      >
        <div aria-hidden={flipped} className={`${FACE} justify-center`}>
          <p className="text-2xl font-semibold text-pretty">{front}</p>
        </div>
        {/* The answer is not on the page at all until the card is flipped. */}
        {flipped && (
          <div className={`${FACE} rotate-y-180`}>
            <p className="border-b-2 border-accent pb-4 text-muted">{front}</p>
            <p className="my-auto pt-4 text-2xl font-semibold text-pretty">
              {back}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
