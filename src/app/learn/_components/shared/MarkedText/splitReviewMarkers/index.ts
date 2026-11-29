const REVIEW_MARKER = /\[(?:VERIFY|NEEDS COLLECTION)(?::[^\]]*)?\]/g;

/**
 * Cuts a record string into the stretches of plain text and the review markers
 * (`[VERIFY…]`, `[NEEDS COLLECTION…]`) between them, so the markers can be
 * wrapped for styling while every character stays exactly as written.
 * Joining the pieces' text gives back the input.
 */
export default function splitReviewMarkers(
  text: string,
): { kind: "text" | "marker"; text: string }[] {
  const pieces: { kind: "text" | "marker"; text: string }[] = [];
  let cursor = 0;

  for (const match of text.matchAll(REVIEW_MARKER)) {
    if (match.index > cursor) {
      pieces.push({ kind: "text", text: text.slice(cursor, match.index) });
    }
    pieces.push({ kind: "marker", text: match[0] });
    cursor = match.index + match[0].length;
  }

  if (cursor < text.length) {
    pieces.push({ kind: "text", text: text.slice(cursor) });
  }

  return pieces;
}
