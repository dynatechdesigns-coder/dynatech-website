import Link from "next/link";
import { insightDate, insightsAuthor, publishedInsights } from "@/lib/insights";
import type { Insight } from "@/lib/types";
import InsightBody, { InsightImage } from "./InsightBody";
import InsightsGridClient from "./InsightsGridClient";

const dateFormat = new Intl.DateTimeFormat("en", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function Byline({ date }: { date: string }) {
  const published = insightDate(date);
  return (
    <p className="insight-byline">
      <span>{insightsAuthor}</span>
      {published && <time dateTime={date}>{dateFormat.format(published)}</time>}
    </p>
  );
}

export function InsightArticle({ article, preview = false }: { article: Insight; preview?: boolean }) {
  return (
    <article className="insight-article">
      <Link className="insight-back" href={preview ? "/admin" : "/insights"}>
        <span aria-hidden="true">←</span> {preview ? "Back to admin" : "All insights"}
      </Link>
      {preview && <p className="insight-preview-note">Private preview of the last saved version</p>}
      <header className="insight-header">
        {article.category && <p className="insight-category">{article.category}</p>}
        <h1>{article.title}</h1>
        <Byline date={article.date} />
        {article.summary && <p className="insight-summary">{article.summary}</p>}
      </header>
      <InsightImage src={article.image} alt={article.imageAlt ?? ""} cover />
      <InsightBody body={article.body} format={article.format} />
    </article>
  );
}

export default function InsightsContent({ articles }: { articles: Insight[] }) {
  const publishedSorted = publishedInsights(articles)
    .sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));

  return (
    <div className="insight-index">
      <header className="insight-index-header">
        <h1 className="section-title">Research <span className="thin">&amp; Insights</span></h1>
        <p>Technical notes, research and perspectives on software engineering, AI and application security.</p>
      </header>
      <InsightsGridClient published={publishedSorted} />
    </div>
  );
}
