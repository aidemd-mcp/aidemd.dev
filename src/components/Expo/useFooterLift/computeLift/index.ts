/** Px of the footer inside the viewport, i.e. how far Expo must rise so its resting 24px gap is kept above the footer's top (the gap itself is not added here). */
export default function computeLift({
  footer,
  viewportHeight,
}: {
  footer: Pick<DOMRect, 'top'>;
  viewportHeight: number;
}): number {
  return Math.max(0, viewportHeight - footer.top);
}
