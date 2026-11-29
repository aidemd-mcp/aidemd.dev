import FooterCard from "@/app/brain/_components/primitives/FooterCard";
import { EXTERNAL_GITHUB_URL } from "@/app/brain/_data/brainCopy";

/**
 * Closing "the spec" / "the source" cards of the Walkthrough — page content,
 * not a footer. 2-col grid of two FooterCards.
 * "the spec" card → /docs/methodology/brain-aide/ (trailing slash).
 * "the source" card → EXTERNAL_GITHUB_URL (external).
 * The link row the handoff put under the cards is deliberately not rendered:
 * the shared site footer carries those links.
 * Server component.
 */
export default function RelatedCards() {
  return (
    <div className="px-[24px] md:px-[64px] pt-[40px]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
        <FooterCard
          cta="docs/brain-aide.md →"
          title="the spec"
          body="The strict, byte-faithful contract for brain.aide — frontmatter schema, marker grammar, parser failure modes."
          href="/docs/methodology/brain-aide/"
        />
        <FooterCard
          cta="github ↗"
          title="the source"
          body="Reference implementation: @bitbonsai/mcpvault is the Obsidian brain shipping today. Read it as a template for your own."
          href={EXTERNAL_GITHUB_URL}
          external={true}
        />
      </div>
    </div>
  );
}
