import type { Metadata } from "next";
import buildPageMetadata from "@/app/_shared/buildPageMetadata";
import findSitePage from "@/app/_shared/listSitePages/findSitePage";
import JsonLd from "@/components/JsonLd";
import learnRoster from "@/data/learn";
import learnIndex from "@/data/learn/learnIndex";
import buildStructuredData from "@/service/structuredData";
import pickNewestModified from "./_shared/pickNewestModified";
import Frame from "./_components/Frame";
import LearnBreadcrumb from "./_components/LearnBreadcrumb";
import LearnHeader from "./_components/LearnHeader";
import LearnIndexList from "./_components/LearnIndexList";
import RelatedLinks from "./_components/RelatedLinks";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata(await findSitePage("/learn/"));
}

/**
 * /learn: the section index. Lists the six answer pages in roster (research
 * priority) order as numbered rows under the index record's H1 and answer.
 * The header shows the newest article's true date (user, 2026-11-28, "Newest
 * article date"); the index's own page-list entry, sitemap entry and
 * CollectionPage record stay undated. Every word comes from the records; this
 * file holds no copy.
 */
export default async function LearnIndexPage() {
  // 1. The index's own page-list entry (breadcrumb, structured data) and the six articles'.
  const page = await findSitePage("/learn/");
  const pages = await Promise.all(
    learnRoster.map((entry) => findSitePage(entry.urlPath)),
  );

  return (
    <>
      <Frame kind="index">
        {/* 2. Breadcrumb and header, dated by the newest article. */}
        <LearnBreadcrumb breadcrumb={page.breadcrumb} />
        <LearnHeader
          h1={learnIndex.h1}
          answer={learnIndex.answer}
          modified={pickNewestModified(pages)}
        />
        {/* 3. One row per article, in roster order, each with its own date. */}
        <LearnIndexList
          rows={learnRoster.map((entry, index) => ({
            entry,
            modified: pages[index].modified,
          }))}
        />
        {/* 4. The index's Related links. */}
        <div className="ln-prose ln-ixrel">
          <RelatedLinks links={learnIndex.related} />
        </div>
      </Frame>
      <JsonLd document={buildStructuredData({ page })} />
    </>
  );
}
