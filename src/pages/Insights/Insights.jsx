import { useMemo, useState } from 'react';
import SEO from '../../components/SEO/SEO.jsx';
import { ROUTES } from '../../config/links.js';
import { ARTICLES } from '../../data/articles.js';
import { LISTING } from '../../data/insights.js';
import { scrollToId } from '../../utils/scroll.js';
import InsightsHero from './sections/InsightsHero/InsightsHero.jsx';
import InsightsList from './sections/InsightsList/InsightsList.jsx';

function matches(article, query) {
  if (!query) return true;
  const haystack = [article.title, article.excerpt, article.category, article.author.name].join(' ').toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term));
}

// Section order follows the Insights Figma frame. Every card opens its article page.
export default function Insights() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('recent');
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () =>
      ARTICLES.filter((article) => category === 'all' || article.topics.includes(category)).filter((article) =>
        matches(article, query.trim()),
      ),
    // "Recent" is the only sort in the design; ARTICLES is already in that order.
    [query, category],
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / LISTING.pageSize));
  const current = Math.min(page, totalPages);
  const cards = filtered.slice((current - 1) * LISTING.pageSize, current * LISTING.pageSize);

  const onQuery = (value) => {
    setQuery(value);
    setPage(1);
  };
  const onCategory = (value) => {
    setCategory(value);
    setPage(1);
  };
  const onPage = (next) => {
    setPage(next);
    scrollToId('insights-results');
  };

  return (
    <main id="main">
      <SEO
        title="Insights"
        description="Explore practical insights, expert tips, and proven strategies to simplify Salesforce assignment and balance team workloads."
        slug={ROUTES.insights}
      />
      <InsightsHero
        query={query}
        onQuery={onQuery}
        category={category}
        onCategory={onCategory}
        sort={sort}
        onSort={setSort}
        totalCount={ARTICLES.length}
      />
      <InsightsList cards={cards} page={current} totalPages={totalPages} onPage={onPage} />
    </main>
  );
}
