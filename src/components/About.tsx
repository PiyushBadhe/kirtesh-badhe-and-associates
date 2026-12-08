import ImageSlot from './ImageSlot';
import { aboutImage } from '../data/images';
import { site } from '../data/site';
import { EYEBROW, H2, SECTION_PAD, WRAP } from '../lib/ui';

export default function About() {
  return (
    <section id="about" className={SECTION_PAD}>
      <div className={`${WRAP} grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20`}>
        <div className="aspect-[4/5] overflow-hidden rounded-br-[clamp(4rem,10vw,16rem)] rounded-tl-[clamp(4rem,10vw,16rem)]">
          <ImageSlot asset={aboutImage} />
        </div>
        <div>
          <p className={`${EYEBROW} flex items-center gap-4`}>
            <span>01</span>
            <span className="h-px w-16 bg-brand-forest" aria-hidden="true" />
            Executive summary
          </p>
          <h2 className={`${H2} mt-5`}>{site.about.heading}</h2>
          <p className="mt-8 max-w-[44ch] font-serif text-[clamp(1.2rem,1.6vw,3rem)] font-light leading-snug">
            {site.about.lead}
          </p>
          <p className="mt-6 max-w-[62ch]">{site.about.body}</p>
          <ul className="mt-10 grid border-t border-brand-forest sm:grid-cols-2">
            {site.about.roles.map((role, i) => (
              <li key={role} className="flex gap-4 border-b border-brand-forest py-4">
                <span className="pt-1 text-[0.75em] tracking-widest">0{i + 1}</span>
                {role}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
