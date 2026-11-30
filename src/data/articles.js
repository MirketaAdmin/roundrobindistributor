/* Insight articles: one entry per article page (/insights/<slug>), in "Recent" order.
   - Card copy for the first three is transcribed from the Figma frames (Home Insights, Insights page).
   - The designed article page (lead-assignment…) uses its Figma copy (src/data/article.js).
   - Everything marked `demo: true` uses DEMO content (src/data/demoArticles.js) until the client's
     approved articles arrive. */
import { ARTICLE } from './article.js';
import { DEMO_CONTENT } from './demoArticles.js';
import imgOmni from '../assets/images/article-omni-channel-alternative.webp';
import imgLead from '../assets/images/article-lead-distribution.webp';
import imgPractices from '../assets/images/article-round-robin-best-practices.webp';
import imgLeadAssignment from '../assets/article/article-hero.webp';
import imgRulesScreen from '../assets/about/who-we-are-mockup.webp';
import imgDashboard from '../assets/article/figure-availability.webp';
import imgTeamLaptop from '../assets/images/hero-background.webp';
import imgRouting from '../assets/images/heritage-illustration.webp';
import imgGovernance from '../assets/images/governance-illustration.webp';
import photoAnchal from '../assets/article/author-anchal-gupta.webp';
import photoRajeev from '../assets/about/team-rajeev-kumar.webp';

const AUTHORS = {
  rahul: { name: 'Rahul Pasricha', role: 'Lead Technologist', initials: 'RP', tone: 'primary' },
  anchal: { name: 'Anchal Gupta', role: 'Product Owner', initials: 'AG', tone: 'slate', photo: photoAnchal },
  rajeev: { name: 'Rajeev Kumar', role: 'CEO & Strategist', initials: 'RK', tone: 'navy', photo: photoRajeev },
};

export const ARTICLES = [
  {
    id: 'omni-channel-alternative',
    slug: 'round-robin-distribution-better-alternative-to-omni-channel',
    readTime: '7 min read',
    category: 'RevOps Architecture',
    title: 'Round Robin Distribution: Better Alternative to Omni-Channel',
    excerpt:
      'Round Robin Distributor (RRD) overcomes the limitations of Salesforce Omni-Channel and optimizes and simplifies complex routing',
    author: AUTHORS.rahul,
    image: imgOmni,
    topics: ['security'],
    demo: true,
  },
  {
    id: 'lead-distribution',
    slug: 'salesforce-lead-distribution-efficient-assignment',
    readTime: '5 min read',
    category: 'Workload Balance',
    title: 'Salesforce Lead Distribution – Efficient Assignment Through Round Robin Distributor',
    excerpt:
      'Lead distribution is the process of assigning incoming leads to skilled and qualified sales representatives. Businesses use this process',
    author: AUTHORS.anchal,
    image: imgLead,
    topics: ['workload'],
    demo: true,
  },
  {
    id: 'round-robin-best-practices',
    slug: 'salesforce-round-robin-lead-assignment-best-practices',
    readTime: '6 min read',
    category: 'Best Practice Guide',
    title: 'Salesforce Round Robin Lead Assignment: Best Practices with RRD',
    excerpt:
      'If you are a Salesforce Admin or Sales Manager, you need a way to route inbound leads to the most suitable sales...',
    author: AUTHORS.rajeev,
    image: imgPractices,
    topics: ['implementation'],
    demo: true,
  },
  {
    id: 'lead-assignment',
    slug: ARTICLE.slug,
    readTime: ARTICLE.readTime,
    category: 'Comparative Architecture',
    title: `${ARTICLE.title.lead}${ARTICLE.title.accent}${ARTICLE.title.tail}`,
    excerpt:
      'Standard Lead Assignment Rules were architected when sales teams handled batch forms over 24-hour cycles. Here is how modern routing closes the gap.',
    author: { ...AUTHORS.anchal, role: 'Product Owner & Salesforce Solutions Architect', updated: ARTICLE.author.updated },
    image: imgLeadAssignment,
    topics: ['speed', 'workload'],
    designed: true, // the Figma article page — content in src/data/article.js
  },
  {
    id: 'weighted-vs-skill-based',
    slug: 'weighted-vs-skill-based-routing',
    readTime: '4 min read',
    date: 'Nov 18, 2024',
    category: 'Workload Balance',
    title: 'Weighted vs Skill-Based Routing: Finding Balance',
    excerpt: 'Weighted routing decides how much work each rep receives; skill-based routing decides who is qualified. Most teams need both.',
    author: AUTHORS.rahul,
    image: imgRulesScreen,
    topics: ['workload'],
    demo: true,
  },
  {
    id: 'eliminate-sla-breaches',
    slug: 'eliminate-sla-breaches-in-service-cloud',
    readTime: '5 min read',
    date: 'Nov 12, 2024',
    category: 'Speed-to-Lead & SLA',
    title: 'How to Eliminate SLA Breaches in Service Cloud',
    excerpt: 'Most SLA breaches start before anyone works the case. Fixing assignment is often the fastest way to protect response times.',
    author: AUTHORS.anchal,
    image: imgDashboard,
    topics: ['speed'],
    demo: true,
  },
  {
    id: 'multi-timezone',
    slug: 'managing-multi-timezone-teams-out-of-office-logic',
    readTime: '6 min read',
    date: 'Nov 05, 2024',
    category: 'Workload Balance',
    title: 'Managing Multi-Timezone Teams with Out-of-Office Logic',
    excerpt: 'When a team spans time zones, "next rep in line" depends on who is actually working right now.',
    author: AUTHORS.rajeev,
    image: imgTeamLaptop,
    topics: ['workload'],
    demo: true,
  },
  {
    id: 'custom-object-automation',
    slug: 'automating-custom-object-distribution-in-salesforce',
    readTime: '4 min read',
    date: 'Oct 29, 2024',
    category: 'Implementation Guide',
    title: 'Automating Custom Object Distribution in Salesforce',
    excerpt: 'Opportunities, accounts and custom objects also need owners, and assigning them by hand does not scale.',
    author: AUTHORS.anchal,
    image: imgRouting,
    topics: ['implementation'],
    demo: true,
  },
  {
    id: 'zero-egress-security',
    slug: 'zero-egress-security-in-org-compliance-for-revops',
    readTime: '3 min read',
    date: 'Oct 21, 2024',
    category: 'Security & Native Architecture',
    title: 'Zero-Egress Security & In-Org Compliance for RevOps',
    excerpt: 'Routing touches your most sensitive records. Where the routing logic runs matters as much as what it does.',
    author: AUTHORS.rahul,
    image: imgGovernance,
    topics: ['security'],
    demo: true,
  },
].map((article) => {
  const content = article.designed ? ARTICLE : { ...ARTICLE, ...DEMO_CONTENT[article.id] };
  const updated = article.author.updated || (article.date ? `Updated ${article.date.replace(/ \d+,/, '')}` : null);
  return {
    ...article,
    content: {
      ...content,
      slug: article.slug,
      seoDescription: article.designed ? content.seoDescription : article.excerpt,
      readTime: article.readTime,
      heroImage: article.image,
      // the designed figure belongs to the designed article only
      ...(article.designed ? {} : { gaps: content.gaps.map((gap) => ({ ...gap, figure: undefined })) }),
      author: { ...article.author, updated },
      flow: !article.designed, // demo copy wraps naturally (no drawn line breaks)
    },
  };
});

export const ARTICLES_BY_ID = Object.fromEntries(ARTICLES.map((article) => [article.id, article]));
export const ARTICLES_BY_SLUG = Object.fromEntries(ARTICLES.map((article) => [article.slug, article]));
export const articleHref = (id) => `/insights/${ARTICLES_BY_ID[id].slug}`;
