import { useParams } from 'react-router-dom';
import SEO from '../../components/SEO/SEO.jsx';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb.jsx';
import Faq from '../../components/Faq/Faq.jsx';
import { ROUTES, articlePath } from '../../config/links.js';
import { ARTICLES_BY_SLUG } from '../../data/articles.js';
import NotFound from '../NotFound/NotFound.jsx';
import ArticleContent from './sections/ArticleContent/ArticleContent.jsx';
import ArticleFeedback from './sections/ArticleFeedback/ArticleFeedback.jsx';
import ArticleSidebar from './sections/ArticleSidebar/ArticleSidebar.jsx';
import './Article.css';

// Section order follows the article Figma frame; every insight renders in this layout.
export default function Article() {
  const { slug } = useParams();
  const entry = ARTICLES_BY_SLUG[slug];
  if (!entry) return <NotFound />;
  const article = entry.content;

  return (
    <main id="main" className="article-page">
      <SEO title={entry.title} description={article.seoDescription} slug={articlePath(entry.slug)} ogType="article" />
      <div className="article-page__main" data-qa="article-main">
        <div className="container">
          <Breadcrumb current="Insights" currentTo={ROUTES.insights} className="article-page__breadcrumb" />
          {/* key: reset per-article state (Save, feedback) when moving between articles */}
          <div className="article-layout" key={entry.slug}>
            <div className="article-layout__primary">
              <ArticleContent article={article} />
              <ArticleFeedback article={article} />
            </div>
            <ArticleSidebar />
          </div>
        </div>
      </div>
      <Faq className="faq--article" />
    </main>
  );
}
