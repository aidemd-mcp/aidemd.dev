import splitReviewMarkers from "./splitReviewMarkers";

interface MarkedTextProps {
  text: string;
}

/**
 * Renders record text with every review marker (`[VERIFY…]`,
 * `[NEEDS COLLECTION…]`) wrapped in `span.ln-mk`. The text content is the
 * input unchanged: markers are shown exactly as written, never filled or
 * removed.
 */
export default function MarkedText({ text }: MarkedTextProps) {
  return (
    <>
      {splitReviewMarkers(text).map((piece, index) =>
        piece.kind === "marker" ? (
          <span key={index} className="ln-mk">
            {piece.text}
          </span>
        ) : (
          piece.text
        ),
      )}
    </>
  );
}
