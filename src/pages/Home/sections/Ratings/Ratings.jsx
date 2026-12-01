import Button from '../../../../components/Button/Button.jsx';
import Icon from '../../../../components/Icon/Icon.jsx';
import { EXTERNAL_LINKS } from '../../../../config/links.js';
import { RATINGS } from '../../../../data/home.js';
import './Ratings.css';

// "Video Demos & Walkthroughs" removed at the client's request (2026-12-01).
export default function Ratings() {
  const { testimonial } = RATINGS;

  return (
    <section className="ratings" aria-labelledby="ratings-title">
      <div className="container">
        <h2 id="ratings-title" className="ratings__title">
          {RATINGS.title}
        </h2>

        <ul className="ratings__stats">
          {RATINGS.stats.map((stat) => (
            <li key={stat.value} className="ratings__stat">
              {stat.stars ? (
                <>
                  <span className="ratings__stars" aria-label="5 out of 5 stars">
                    ★★★★★
                  </span>
                  <span className="ratings__stat-title">{stat.value}</span>
                </>
              ) : (
                <>
                  <span className="ratings__value">{stat.value}</span>
                  <span className="ratings__label">{stat.label}</span>
                </>
              )}
              <span className="ratings__caption">{stat.caption}</span>
            </li>
          ))}
        </ul>

        <figure className="ratings__testimonial">
          <div>
            <span className="ratings__stars ratings__stars--quote" aria-label="5 out of 5 stars">
              ★★★★★
            </span>
            <blockquote className="ratings__quote">{testimonial.quote}</blockquote>
            <figcaption className="ratings__author">
              <strong>— {testimonial.author}</strong> {testimonial.role}
            </figcaption>
          </div>
          <Button
            href={EXTERNAL_LINKS.appExchange}
            variant="white"
            className="ratings__appexchange"
            iconEnd={<Icon name="ArrowUpRight" className="ratings__appexchange-icon" />}
          >
            View on AppExchange
          </Button>
        </figure>

      </div>
    </section>
  );
}
