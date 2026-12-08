import logoFull from '../assets/images/brand/logo-full.png';
import { navItems, site } from '../data/site';
import { FOCUS, WRAP } from '../lib/ui';

export default function Footer() {
  const link = `${FOCUS} flex min-h-[44px] items-center transition-colors hover:text-brand-gold`;
  return (
    <footer className="bg-brand-forest pb-[env(safe-area-inset-bottom,0px)] text-brand-mist">
      <div className={`${WRAP} pt-[clamp(3rem,7vw,12rem)]`}>
        <p className="border-b border-brand-green pb-10 font-serif text-[clamp(2rem,6.5vw,16rem)] font-light leading-none tracking-tight">
          {site.tagline.join(' \u2022 ')}
        </p>
        <div className="grid gap-10 py-10 md:grid-cols-3">
          <div>
            <img src={logoFull} alt={site.name} width={817} height={900} loading="lazy" className="w-[clamp(9rem,14vw,22rem)] h-auto" />
            <p className="mt-4 max-w-[34ch]">{site.collaborators}</p>
          </div>
          <nav aria-label="Footer" className="grid">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`} className={link}>
                {item.label}
              </a>
            ))}
            <a href="#book" className={`${link} text-brand-gold`}>
              Book an Appointment
            </a>
          </nav>
          <div className="grid content-start gap-3">
            <a className={link} href={site.phoneHref}>
              {site.phone}
            </a>
            <a className={`${link} break-all text-brand-gold underline underline-offset-4`} href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <p>{site.location}</p>
          </div>
        </div>
        <p className="max-w-[80ch] border-l border-brand-green pl-4 text-[0.85em]">{site.disclaimer}</p>
        <div className="flex items-center justify-between py-8 text-[0.85em]">
          <p>&copy; 2026 {site.name}. All rights reserved.</p>
          <a href="#top" className={link}>
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
