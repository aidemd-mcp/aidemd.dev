import learnRoster from "@/data/learn";
import type { LearnCopy } from "@/types/learn";
import type { SitePage } from "@/types/sitePage";
import FaqList from "../FaqList";
import Frame from "../Frame";
import LearnBreadcrumb from "../LearnBreadcrumb";
import LearnHeader from "../LearnHeader";
import LearnSection from "../LearnSection";
import Rail from "../Rail";
import RelatedLinks from "../RelatedLinks";
import listContents from "./listContents";
import listPageIds from "./listPageIds";

interface LearnArticleProps {
  copy: LearnCopy;
  page: SitePage;
}

/**
 * Renders one copy record in the Variant A (Docs rail) order, and nothing
 * else. Inside the article: breadcrumb, header (H1, answer, date and author),
 * the sections in record order (the comparison table, when it has rows, closes
 * the last section), the FAQ when it has items, then the related list. The rail
 * (the /learn page set and this page's contents) comes after the article in the
 * HTML so a reader meets the answer first; the stylesheet's grid places it on
 * the left. The sequence lives here, so copy can neither reorder nor insert
 * blocks. The record's review marker is never read: rendering does not branch
 * on it.
 */
export default function LearnArticle({ copy, page }: LearnArticleProps) {
  const hasComparison = copy.comparison !== undefined && copy.comparison.rows.length > 0;
  const hasFaq = copy.faq !== undefined && copy.faq.length > 0;
  return (
    <Frame kind="article">
      {/* 1. The article: breadcrumb, header, then the prose. */}
      <article className="ln-art">
        <LearnBreadcrumb breadcrumb={page.breadcrumb} />
        <LearnHeader h1={copy.h1} answer={copy.answer} modified={page.modified} />
        <div className="ln-prose">
          {/* 2. Record sections in order; the table closes the last one. */}
          {copy.sections.map((section, index) => (
            <LearnSection
              key={section.id}
              section={section}
              table={hasComparison && index === copy.sections.length - 1 ? copy.comparison : undefined}
            />
          ))}
          {/* 3. FAQ (when the record has items), then Related. */}
          {hasFaq && copy.faq && <FaqList items={copy.faq} takenIds={listPageIds(copy)} />}
          <RelatedLinks links={copy.related} />
        </div>
      </article>
      {/* 4. The rail, after the article: page set, then this page's contents. */}
      <Rail roster={learnRoster} currentSlug={copy.slug} contents={listContents(copy)} />
    </Frame>
  );
}
