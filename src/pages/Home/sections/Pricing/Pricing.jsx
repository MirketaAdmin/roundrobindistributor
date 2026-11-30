import { useEffect, useRef, useState } from 'react';
import Button from '../../../../components/Button/Button.jsx';
import { prefersReducedMotion } from '../../../../utils/scroll.js';
import SectionHeading from '../../../../components/SectionHeading/SectionHeading.jsx';
import { EXTERNAL_LINKS, SECTION_IDS, sectionHref } from '../../../../config/links.js';
import { PRICING } from '../../../../data/home.js';
import './Pricing.css';

const PRICING_CYCLE_MS = 2000;

export default function Pricing() {
  // Client request: the highlight moves to each plan every 2 seconds, starting on the featured plan (as drawn).
  // It pauses on hover/focus, runs only while the section is on screen, and never for reduced-motion users.
  const featured = Math.max(0, PRICING.plans.findIndex((plan) => plan.featured));
  const [active, setActive] = useState(featured);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    const node = listRef.current;
    if (!node || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !visible || prefersReducedMotion()) return undefined;
    const timer = setInterval(() => {
      if (!document.hidden) setActive((index) => (index + 1) % PRICING.plans.length);
    }, PRICING_CYCLE_MS);
    return () => clearInterval(timer);
  }, [paused, visible]);

  return (
    <section id={SECTION_IDS.pricing} className="pricing" aria-labelledby="pricing-title">
      <div className="container">
        <SectionHeading
          id="pricing-title"
          eyebrow={PRICING.eyebrow}
          title={PRICING.title}
          subtitle={PRICING.subtitle}
          align="center"
          className="pricing__heading"
        />

        <ul
          ref={listRef}
          className="pricing__plans"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setPaused(false)}
        >
          {PRICING.plans.map((plan, index) => (
            <li
              key={plan.title}
              className={`pricing__plan${plan.featured ? ' pricing__plan--featured' : ''}${index === active ? ' is-active' : ''}`}
            >
              {plan.featured && <span className="pricing__badge">Most Popular</span>}
              <p className="pricing__eyebrow">{plan.eyebrow}</p>
              <h3 className="pricing__name">{plan.title}</h3>
              {plan.price ? (
                <>
                  <p className="pricing__price">
                    <span className="pricing__amount">{plan.price}</span>
                    <span className="pricing__period">{plan.period}</span>
                  </p>
                  <p className="pricing__highlight">{plan.highlight}</p>
                  <div className="pricing__foot pricing__foot--action">
                    <Button to={sectionHref('contact')} className="pricing__cta">
                      {plan.cta}
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <p className="pricing__body">{plan.body}</p>
                  <p className="pricing__foot">{plan.footer}</p>
                </>
              )}
            </li>
          ))}
        </ul>

        <div className="pricing__actions">
          {/* Destination not supplied yet (it used to scroll to this same section) — disabled until set */}
          <Button href={EXTERNAL_LINKS.pricingDetails} size="lg">
            {PRICING.primaryCta}
          </Button>
          <Button to={sectionHref('contact')} size="lg" variant="white" className="pricing__talk">
            {PRICING.secondaryCta}
          </Button>
        </div>
      </div>
    </section>
  );
}
