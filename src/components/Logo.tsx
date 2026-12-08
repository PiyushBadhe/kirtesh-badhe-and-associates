import logoMark from '../assets/images/brand/logo-mark.png';
import { site } from '../data/site';

export default function Logo() {
  return (
    <span className="flex items-center gap-3">
      <img src={logoMark} alt="" width={256} height={256} className="size-[clamp(2.75rem,3.2vw,5rem)] shrink-0 object-contain" />
      <span className="leading-tight">
        <span className="block font-serif text-[clamp(1.25rem,1.6vw,2.6rem)] font-medium">{site.shortName}</span>
        <span className="flex items-center gap-2 text-[0.62em] tracking-[0.32em] text-brand-gold">
          <span className="h-px w-3 bg-brand-gold" aria-hidden="true" />
          {site.suffix}
          <span className="h-px w-3 bg-brand-gold" aria-hidden="true" />
        </span>
      </span>
    </span>
  );
}
