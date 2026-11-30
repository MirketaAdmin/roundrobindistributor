import ArticleCard from '../../../../components/ArticleCard/ArticleCard.jsx';
import { EMPTY_RESULTS } from '../../../../data/insights.js';
import prevIcon from '../../../../assets/insights/icon-pager-prev.png';
import nextIcon from '../../../../assets/insights/icon-pager-next.png';
import './InsightsList.css';

/* Page buttons as drawn: up to 4 pages in full, otherwise 1 2 3 … last (current page kept visible). */
function pageItems(totalPages, page) {
  if (totalPages <= 4) return Array.from({ length: totalPages }, (_, i) => i + 1);
  const head = page <= 3 ? [1, 2, 3] : [1, 'gap-a', page];
  return [...head, 'gap', totalPages].filter((v, i, a) => a.indexOf(v) === i);
}

export default function InsightsList({ cards, page, totalPages, onPage }) {
  return (
    <section id="insights-results" className="insights-list" data-qa="insights-list" aria-label="Insight articles">
      <div className="container">
        {cards.length > 0 ? (
          <ul className="article-grid insights-list__grid">
            {cards.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </ul>
        ) : (
          <p className="insights-list__empty" role="status">
            {EMPTY_RESULTS}
          </p>
        )}

        {totalPages > 1 && (
          <nav className="pager" aria-label="Insights pages">
            <button
              type="button"
              className="pager__step"
              aria-label="Previous page"
              disabled={page === 1}
              onClick={() => onPage(page - 1)}
            >
              <img src={prevIcon} alt="" width="18" height="18" />
            </button>
            {pageItems(totalPages, page).map((item) =>
              typeof item === 'string' ? (
                <span key={item} className="pager__gap" aria-hidden="true">
                  …
                </span>
              ) : (
                <button
                  key={item}
                  type="button"
                  className={`pager__page${item === page ? ' is-current' : ''}`}
                  aria-current={item === page ? 'page' : undefined}
                  aria-label={`Page ${item}`}
                  onClick={() => item !== page && onPage(item)}
                >
                  {item}
                </button>
              ),
            )}
            <button
              type="button"
              className="pager__step"
              aria-label="Next page"
              disabled={page === totalPages}
              onClick={() => onPage(page + 1)}
            >
              <img src={nextIcon} alt="" width="18" height="18" />
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}
