import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import SectionHeading from './SectionHeading';
import { services } from '../data/services';
import { team } from '../data/team';
import { animateEl } from '../lib/motion';
import { FOCUS, SECTION_PAD, WRAP } from '../lib/ui';

export default function Services() {
  const [index, setIndex] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = services[index];

  useEffect(() => {
    animateEl(
      panelRef.current,
      [
        { opacity: 0.4, transform: 'translateY(8px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 350 },
    );
  }, [index]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>): void => {
    const forward = event.key === 'ArrowDown' || event.key === 'ArrowRight';
    const backward = event.key === 'ArrowUp' || event.key === 'ArrowLeft';
    if (!forward && !backward) {
      return;
    }
    event.preventDefault();
    const next = (index + (forward ? 1 : -1) + services.length) % services.length;
    setIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="services" className={`${SECTION_PAD} bg-brand-forest text-brand-mist`}>
      <div className={WRAP}>
        <SectionHeading
          index="02"
          eyebrow="Comprehensive service offerings"
          title="Comprehensive, integrated solutions."
          tone="dark"
          titleWidth="max-w-[16ch]"
        />
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <div role="tablist" aria-label="Service areas" aria-orientation="vertical" className="grid gap-2">
            {services.map((service, i) => (
              <button
                key={service.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${service.id}`}
                aria-selected={i === index}
                aria-controls="service-panel"
                tabIndex={i === index ? 0 : -1}
                onClick={() => setIndex(i)}
                onKeyDown={onKeyDown}
                className={`${FOCUS} flex min-h-[44px] items-baseline gap-4 rounded-xl border px-5 py-3 text-left transition-colors ${
                  i === index ? 'border-brand-gold bg-brand-green' : 'border-transparent hover:border-brand-green'
                }`}
              >
                <span className="font-serif text-[1.4em] italic text-brand-gold" aria-hidden="true">
                  {service.letter}
                </span>
                {service.title}
              </button>
            ))}
          </div>
          <div
            ref={panelRef}
            id="service-panel"
            role="tabpanel"
            aria-labelledby={`tab-${current.id}`}
            tabIndex={0}
            className={`${FOCUS} min-h-[24rem] rounded-[2rem] border border-brand-gold p-[clamp(1.5rem,3vw,5rem)]`}
          >
            <h3 className="font-serif text-[clamp(1.6rem,2.4vw,4.5rem)] font-light leading-tight">{current.title}</h3>
            {current.tag ? (
              <p className="mt-2 text-[0.75em] uppercase tracking-[0.25em] text-brand-gold">{current.tag}</p>
            ) : null}
            <ul className="mt-6 grid max-w-[65ch] gap-3 border-t border-brand-green pt-6">
              {current.items.map((item) => (
                <li key={item} className="-indent-6 pl-6">
                  <span className="mr-3 text-brand-gold" aria-hidden="true">
                    &mdash;
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mb-3 mt-8 font-medium">Who works on this</p>
            <ul className="flex flex-wrap gap-3">
              {team.map((member) => {
                const rank = current.people.indexOf(member.id);
                const involved = rank > -1;
                return (
                  <li
                    key={member.id}
                    className={`flex items-center gap-3 rounded-full border pr-4 ${
                      involved ? 'border-brand-gold' : 'border-brand-green opacity-70'
                    }`}
                  >
                    <span
                      className={`grid size-10 place-items-center rounded-full font-semibold ${
                        involved ? 'bg-brand-gold text-brand-forest' : 'bg-brand-green text-brand-mist'
                      }`}
                      aria-hidden="true"
                    >
                      {member.initials}
                    </span>
                    <span>
                      {member.name}
                      {involved ? (rank === 0 ? ' (lead)' : ' (support)') : ''}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
