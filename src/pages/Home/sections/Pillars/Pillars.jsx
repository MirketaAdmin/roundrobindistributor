import { useId, useState } from 'react';
import SectionHeading from '../../../../components/SectionHeading/SectionHeading.jsx';
import { SECTION_IDS } from '../../../../config/links.js';
import { PILLARS } from '../../../../data/home.js';
import fairness from '../../../../assets/icons/pillar-fairness.png';
import speed from '../../../../assets/icons/pillar-speed.png';
import control from '../../../../assets/icons/pillar-control.png';
import check from '../../../../assets/icons/pillar-check.png';
import arrow from '../../../../assets/icons/pillar-read-more.png';
import './Pillars.css';

/* Glyphs recovered from the updated homepage PNG (scripts/extract-home-v2-assets.py): [src, width, height]. */
const ICONS = { fairness: [fairness, 24, 24], speed: [speed, 25, 20], control: [control, 23, 22] };

function Item({ item }) {
  return (
    <li className="pillars__item">
      <img src={check} alt="" width="21" height="21" className="pillars__check" />
      <span>
        <span className="pillars__item-title">{item.title}</span>
        <span className="pillars__item-body">{item.body}</span>
      </span>
    </li>
  );
}

function PillarCard({ column, id }) {
  const [open, setOpen] = useState(false);
  const [src, w, h] = ICONS[column.icon];
  const shown = column.items.slice(0, column.visible);
  const more = column.items.slice(column.visible);
  const moreId = `${id}-more`;

  return (
    <article className="pillars__card" aria-labelledby={`${id}-title`}>
      <header className="pillars__head">
        <span className="pillars__tile">
          <img src={src} alt="" width={w} height={h} />
        </span>
        <h3 id={`${id}-title`} className="pillars__title">
          {column.title}
        </h3>
      </header>

      <ul className="pillars__list">
        {shown.map((item) => (
          <Item key={item.title} item={item} />
        ))}
      </ul>
      {more.length > 0 && (
        <>
          <ul id={moreId} className="pillars__list pillars__list--more" hidden={!open}>
            {more.map((item) => (
              <Item key={item.title} item={item} />
            ))}
          </ul>
          <button
            type="button"
            className={`pillars__more${open ? ' is-open' : ''}`}
            aria-expanded={open}
            aria-controls={moreId}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? PILLARS.readLess : PILLARS.readMore}
            <img src={arrow} alt="" width="16" height="16" className="pillars__more-icon" />
          </button>
        </>
      )}
    </article>
  );
}

export default function Pillars() {
  const uid = useId();

  return (
    <section id={SECTION_IDS.features} className="pillars" aria-labelledby="pillars-title">
      <div className="container">
        <SectionHeading id="pillars-title" title={PILLARS.title} subtitle={PILLARS.subtitle} />
        <div className="pillars__grid">
          {PILLARS.columns.map((column, i) => (
            <PillarCard key={column.label} column={column} id={`${uid}-${i}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
