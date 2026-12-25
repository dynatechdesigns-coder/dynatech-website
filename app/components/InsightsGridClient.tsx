"use client";

import * as React from "react";
import Link from "next/link";
import { insightPath, insightDate, insightsAuthor, safeInsightUrl } from "@/lib/insights";
import type { Insight } from "@/lib/types";
import { InsightImage } from "./InsightBody";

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

export default function InsightsGridClient({ published }: { published: Insight[] }) {
  const showControls = published.length > 6;
  const pageSize = 9;
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState("All");
  const [page, setPage] = React.useState(1);

  const categories = React.useMemo(() => {
    const cats = Array.from(new Set(published.map(a => a.category).filter(Boolean))).sort();
    return ["All", ...cats];
  }, [published]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return published.filter(a => {
      if (category !== "All" && a.category !== category) return false;
      if (!q) return true;
      const hay = `${a.title} ${a.category} ${a.summary}`.toLowerCase();
      return hay.includes(q);
    });
  }, [published, query, category]);

  React.useEffect(() => setPage(1), [query, category]);

  const paged = filtered.length > pageSize ? filtered.slice(0, page * pageSize) : filtered;
  const canLoadMore = filtered.length > pageSize && page * pageSize < filtered.length;

  if (published.length === 0) {
    return <p className="insight-empty">No articles published yet. Explore <Link href="/cybersecurity">my security projects</Link>.</p>;
  }

  return (
    <>
      {showControls && (
        <div className="insight-controls">
          <label className="insight-search">
            <span className="sr-only">Search articles</span>
            <input type="search" placeholder="Search articles…" value={query} onChange={e => setQuery(e.target.value)} aria-label="Search articles" />
          </label>
          <label className="insight-filter">
            <span className="sr-only">Filter by category</span>
            <select value={category} onChange={e => setCategory(e.target.value)} aria-label="Filter by category">
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </label>
          {(query || category !== "All") && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setQuery(""); setCategory("All"); }}>Reset</button>
          )}
        </div>
      )}
      {filtered.length === 0 ? (
        <p className="insight-empty">No articles match your search. <button type="button" className="link-btn" onClick={() => { setQuery(""); setCategory("All"); }}>Clear filters</button></p>
      ) : (
        <>
          <div className="insight-grid">
            {paged.map(article => (
              <article className="insight-card" key={article.id}>
                {safeInsightUrl(article.image) ? (
                  <div className="insight-card-cover"><InsightImage src={article.image} alt={article.imageAlt ?? ""} /></div>
                ) : (
                  <div className="insight-card-cover insight-card-cover--fallback" aria-hidden="true"><span>Insight</span></div>
                )}
                <div className="insight-card-copy">
                  {article.category && <p className="insight-category">{article.category}</p>}
                  <h2><Link href={insightPath(article.id)}>{article.title}</Link></h2>
                  <p className="insight-summary">{article.summary}</p>
                  <Byline date={article.date} />
                </div>
              </article>
            ))}
          </div>
          {filtered.length > pageSize && (
            <div className="insight-pagination">
              {canLoadMore ? (
                <button type="button" className="btn btn-ghost" onClick={() => setPage(p => p + 1)}>Load more</button>
              ) : null}
              <p className="insight-page-info" aria-live="polite">Showing {Math.min(paged.length, filtered.length)} of {filtered.length}</p>
            </div>
          )}
        </>
      )}
    </>
  );
}
