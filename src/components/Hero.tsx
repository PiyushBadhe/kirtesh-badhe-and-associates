import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import ImageSlot from './ImageSlot';
import { heroMedia } from '../data/images';
import { site } from '../data/site';
import { EYEBROW, FOCUS, WRAP } from '../lib/ui';
import { animateEl, RISE } from '../lib/motion';

const WIDE_QUERY = '(min-width: 1024px)';

function useIsWide(): boolean {
  const [wide, setWide] = useState(() => window.matchMedia(WIDE_QUERY).matches);
  useEffect(() => {
    const query = window.matchMedia(WIDE_QUERY);
    const update = (): void => setWide(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return wide;
}

function HeroMedia() {
  const { image, videoSrc } = heroMedia;
  if (videoSrc) {
    return (
      <video
        className="size-full object-cover object-center"
        src={videoSrc}
        poster={image.src}
        aria-label={image.alt}
        width={image.width}
        height={image.height}
        muted
        loop
        autoPlay
        playsInline
      />
    );
  }
  return <ImageSlot asset={image} eager />;
}

// Full class names (not built dynamically) so Tailwind can find them.
const STOP = {
  green: '[stop-color:theme(colors.brand.green)]',
  pine: '[stop-color:theme(colors.brand.pine)]',
  forest: '[stop-color:theme(colors.brand.forest)]',
  champagne: '[stop-color:theme(colors.brand.champagne)]',
  gold: '[stop-color:theme(colors.brand.gold)]',
  bronze: '[stop-color:theme(colors.brand.bronze)]',
  mist: '[stop-color:theme(colors.brand.mist)]',
  silver: '[stop-color:theme(colors.brand.silver)]',
} as const;

/** Gold and silver artwork, drawn on a 1600 x 785 canvas that is scaled to cover the hero. */
function HeroArt() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    ref.current?.querySelectorAll<SVGGeometryElement>('[data-ring]').forEach((ring, i) => {
      const length = ring.getTotalLength();
      ring.setAttribute('stroke-dasharray', String(length));
      animateEl(ring, [{ strokeDashoffset: length }, { strokeDashoffset: 0 }], { duration: 2200, delay: 200 + i * 250 });
    });
  }, []);
  return (
    <svg ref={ref} className="absolute inset-0 size-full" viewBox="0 0 1600 785" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="panelFill" cx="0.8" cy="0.9" r="0.95">
          <stop offset="0" className={STOP.green} />
          <stop offset="0.55" className={STOP.pine} />
          <stop offset="1" className={STOP.forest} />
        </radialGradient>
        <linearGradient id="goldMetal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" className={STOP.champagne} />
          <stop offset="0.35" className={STOP.gold} />
          <stop offset="0.7" className={STOP.bronze} />
          <stop offset="1" className={STOP.gold} />
        </linearGradient>
        <linearGradient id="silverMetal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" className={STOP.mist} />
          <stop offset="0.5" className={STOP.silver} />
          <stop offset="1" className={STOP.mist} />
        </linearGradient>
        <linearGradient id="hairline" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" className={STOP.gold} stopOpacity="0" />
          <stop offset="0.3" className={STOP.champagne} />
          <stop offset="1" className={STOP.gold} stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx="330" cy="335" r="600" fill="url(#panelFill)" />
      <line x1="20" y1="33" x2="850" y2="33" stroke="url(#hairline)" strokeWidth="2" />
      <line x1="1330" y1="1" x2="1600" y2="1" stroke="url(#goldMetal)" strokeWidth="2" />
      <path data-ring d="M97 102 A330 330 0 0 0 97 568" stroke="url(#silverMetal)" strokeWidth="20" strokeLinecap="round" />
      <circle data-ring cx="330" cy="335" r="604" stroke="url(#silverMetal)" strokeWidth="18" />
      <circle data-ring cx="330" cy="335" r="588" stroke="url(#goldMetal)" strokeWidth="10" />
      <circle data-ring cx="1400" cy="525" r="541" stroke="url(#goldMetal)" strokeWidth="9" />
      <circle data-ring cx="1400" cy="525" r="557" stroke="url(#silverMetal)" strokeWidth="5" />
    </svg>
  );
}

export default function Hero() {
  const wide = useIsWide();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    Array.from(headingRef.current?.children ?? []).forEach((line, i) => {
      animateEl(line, RISE, { duration: 800, delay: 150 + i * 160 });
    });
    animateEl(copyRef.current, RISE, { duration: 900, delay: 700 });
  }, []);

  const [first, second, third] = site.tagline;

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden bg-gradient-to-br from-brand-green via-brand-pine to-brand-forest lg:bg-none lg:bg-brand-forest [@media(max-height:500px)]:min-h-0"
    >
      {wide ? (
        <div className="absolute inset-0 [container-type:size]">
          <div className="absolute inset-0 [--u:max(calc(100cqw/1600),calc(100cqh/785))]">
            <div className="absolute left-[calc(50%_+_59*var(--u))] top-[calc(50%_-_408.5*var(--u))] aspect-square w-[calc(1082*var(--u))] overflow-hidden rounded-full">
              <HeroMedia />
            </div>
            <HeroArt />
          </div>
        </div>
      ) : null}
      <div className={`${WRAP} relative py-[clamp(2.5rem,6vw,9rem)]`}>
        <div className="lg:w-[56%]">
          <p className={`${EYEBROW} tracking-[0.32em]`}>{site.heroEyebrow}</p>
          <div className="mt-5 h-0.5 w-[clamp(4rem,7vw,10rem)] bg-gradient-to-r from-brand-bronze via-brand-champagne to-brand-gold" aria-hidden="true" />
          <h1
            ref={headingRef}
            className="mt-8 font-serif text-[clamp(3rem,6.2vw,16rem)] font-normal leading-[1.02] tracking-tight"
          >
            <span className="block">{first}.</span>
            <span className="block">{second}.</span>
            <em className="block bg-gradient-to-r from-brand-bronze via-brand-champagne to-brand-gold bg-clip-text pr-2 text-transparent">
              {third}.
            </em>
          </h1>
          <div ref={copyRef}>
            <p className="mt-8 max-w-[46ch] text-[1.15em]">
              <strong className="font-semibold">{site.name}</strong> {site.heroIntro}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#services"
                className={`${FOCUS} inline-flex min-h-[52px] items-center gap-3 rounded-full border border-brand-champagne bg-gradient-to-b from-brand-champagne via-brand-gold to-brand-bronze px-8 font-medium text-brand-forest transition-opacity hover:opacity-90`}
              >
                Explore Services <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className={`${FOCUS} inline-flex min-h-[52px] items-center rounded-full border-2 border-brand-gold bg-brand-forest px-8 font-medium transition-colors hover:bg-brand-green`}
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
        {!wide ? (
          <div className="mx-auto mt-12 aspect-square w-[min(80vw,28rem)] overflow-hidden rounded-full border-[0.4rem] border-brand-gold">
            <HeroMedia />
          </div>
        ) : null}
      </div>
    </section>
  );
}
