import type { ReactNode } from "react";

interface AnchoredHeadingProps {
  level: 2 | 3;
  id: string;
  children: ReactNode;
}

/**
 * An H2 or H3 whose text is a link to its own id, so every heading on a /learn
 * page can be linked to. The `#` marker beside it is CSS only.
 */
export default function AnchoredHeading({
  level,
  id,
  children,
}: AnchoredHeadingProps) {
  if (level === 2) {
    return (
      <h2 id={id} className="ln-h2">
        <a href={"#" + id}>{children}</a>
      </h2>
    );
  }

  return (
    <h3 id={id} className="ln-h3">
      <a href={"#" + id}>{children}</a>
    </h3>
  );
}
