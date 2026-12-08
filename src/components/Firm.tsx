import ImageSlot from './ImageSlot';
import SectionHeading from './SectionHeading';
import { firmImages } from '../data/images';
import { site } from '../data/site';
import { SECTION_PAD, WRAP } from '../lib/ui';

export default function Firm() {
  return (
    <section id="firm" className={`${SECTION_PAD} bg-brand-forest text-brand-mist`}>
      <div className={WRAP}>
        <SectionHeading index="04" eyebrow="The firm" title="Inside the practice." tone="dark" />
        <div className="grid gap-6 md:grid-cols-12">
          <div className="aspect-[3/4] overflow-hidden rounded-t-full md:col-span-5 md:row-span-2 md:aspect-auto md:min-h-[34rem]">
            <ImageSlot asset={firmImages.tall} />
          </div>
          <div className="aspect-[16/10] overflow-hidden rounded-3xl md:col-span-7">
            <ImageSlot asset={firmImages.wide} />
          </div>
          <div className="aspect-square overflow-hidden rounded-3xl md:col-span-3">
            <ImageSlot asset={firmImages.square} />
          </div>
          <div className="flex flex-col justify-end rounded-3xl border border-brand-gold p-8 md:col-span-4">
            <div className="mb-auto h-px w-12 bg-brand-gold" aria-hidden="true" />
            <p className="mt-10 font-serif text-[clamp(1.6rem,2.4vw,5rem)] font-light">
              {site.tagline.join(' \u2022 ')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
