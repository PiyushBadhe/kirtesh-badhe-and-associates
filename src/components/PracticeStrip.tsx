import { Fragment } from 'react';
import { site } from '../data/site';
import { WRAP } from '../lib/ui';

export default function PracticeStrip() {
  return (
    <div className="border-b border-brand-bronze bg-brand-green text-brand-mist">
      <ul
        aria-label="Areas of practice"
        className={`${WRAP} flex flex-wrap items-center gap-x-6 gap-y-2 py-5 font-serif text-[clamp(1.1rem,1.6vw,3.5rem)] font-light italic`}
      >
        {site.practiceAreas.map((area, i) => (
          <Fragment key={area}>
            {i > 0 ? (
              <li aria-hidden="true" className="text-[0.6em] not-italic text-brand-gold">
                &#9670;
              </li>
            ) : null}
            <li>{area}</li>
          </Fragment>
        ))}
      </ul>
    </div>
  );
}
