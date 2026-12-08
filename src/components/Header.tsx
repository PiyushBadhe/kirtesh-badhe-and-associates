import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import { navIds, navItems } from '../data/site';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { FOCUS, WRAP } from '../lib/ui';

export default function Header() {
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(navIds);
  // Before the visitor scrolls, About is styled as the current item (matches the approved design).
  const shown = active ?? 'about';
  const link = `${FOCUS} flex min-h-[44px] items-center border-b-2 transition-colors hover:text-brand-gold`;

  return (
    <header className="sticky top-0 z-40 bg-brand-pine/95 pt-[env(safe-area-inset-top,0px)] text-brand-mist">
      <div className={`${WRAP} flex items-center justify-between py-3`}>
        <a href="#top" className={`${FOCUS} flex min-h-[44px] items-center`} aria-label="Kirtesh Badhe & Associates, home">
          <Logo />
        </a>
        <nav aria-label="Primary" className="hidden gap-9 md:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? 'true' : undefined}
              className={`${link} ${shown === item.id ? 'border-brand-gold text-brand-gold' : 'border-transparent'}`}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className={`${FOCUS} grid min-h-[44px] min-w-[44px] place-items-center md:hidden`}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <nav id="mobile-nav" aria-label="Mobile" className={`border-t border-brand-green md:hidden ${open ? 'block' : 'hidden'}`}>
        {navItems.map((item) => (
          <a key={item.id} href={`#${item.id}`} className={`${link} border-transparent px-[4vw]`} onClick={() => setOpen(false)}>
            {item.label}
          </a>
        ))}
        <a href="#book" className={`${link} border-transparent px-[4vw] text-brand-gold`} onClick={() => setOpen(false)}>
          Book an Appointment
        </a>
      </nav>
    </header>
  );
}
