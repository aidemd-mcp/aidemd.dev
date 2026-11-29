import type { ReactNode } from "react";

interface FrameProps {
  kind: "article" | "index";
  children: ReactNode;
}

/**
 * The /learn page frame: the `.ln` scope root, the one `main#main` landmark and
 * the wrap the handoff stylesheet lays out. The skip link and the sticky
 * TopBar sit in layout.tsx outside it; the footer and its 80px gap come from
 * the root SiteFrame, so no stand-in chrome and no bottom padding live here.
 * `ln-ix` switches the index page's own rules on.
 */
export default function Frame({ kind, children }: FrameProps) {
  return (
    <div className={kind === "index" ? "ln ln-a ln-ix" : "ln ln-a"}>
      <main className="ln-main" id="main">
        <div className="ln-wrap">{children}</div>
      </main>
    </div>
  );
}
