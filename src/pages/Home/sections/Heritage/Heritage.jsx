import Icon from '../../../../components/Icon/Icon.jsx';
import { SECTION_IDS } from '../../../../config/links.js';
import { HERITAGE } from '../../../../data/home.js';
import illustration from '../../../../assets/images/heritage-illustration.webp';
import './Heritage.css';

export default function Heritage() {
  return (
    <section id={SECTION_IDS.about} className="heritage" aria-labelledby="heritage-title">
      <div className="container heritage__inner">
        <div className="heritage__copy">
          <h2 id="heritage-title" className="heritage__title">
            {HERITAGE.title}
          </h2>
          <p className="heritage__lead">{HERITAGE.lead}</p>
          <p className="heritage__body">{HERITAGE.body}</p>
          <ul className="heritage__points">
            {HERITAGE.points.map((point) => (
              <li key={point} className="heritage__point">
                <Icon name="BadgeCheck" className="heritage__point-icon" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        {/* Updated frame: the partner card is replaced by this illustration */}
        <figure className="heritage__visual">
          <img
            src={illustration}
            alt={HERITAGE.illustrationAlt}
            width="468"
            height="430"
            loading="lazy"
            className="heritage__image"
          />
        </figure>
      </div>
    </section>
  );
}
