import { ROUTES, sectionHref } from '../config/links.js';

// Order and labels from the homepage Figma header.
export const PRIMARY_NAV = [
  { label: 'About RRD', to: ROUTES.about },
  { label: 'Features', to: sectionHref('features') },
  { label: 'Pricing', to: sectionHref('pricing') },
  // Client (2026-12-01): Support opens the Support page (was the Home inquiry form).
  { label: 'Support', to: ROUTES.support },
  { label: 'Insights', to: ROUTES.insights },
];

export const HEADER_CTA = { label: 'Contact Us', to: ROUTES.contact };
