import { Mail, MapPin, Phone } from 'lucide-react';
import ContactForm from './ContactForm';
import { site } from '../data/site';
import { EYEBROW, FOCUS, SECTION_PAD, WRAP } from '../lib/ui';

export default function Contact() {
  const rowLink = `${FOCUS} inline-block min-h-[44px] underline decoration-brand-bronze underline-offset-4`;
  return (
    <section id="contact" className={`${SECTION_PAD} border-t border-brand-forest`}>
      <div className={`${WRAP} grid items-start gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20`}>
        <div>
          <p className={`${EYEBROW} flex items-center gap-4`}>
            <span>06</span>
            <span className="h-px w-16 bg-brand-bronze" aria-hidden="true" />
            Contact &amp; practice location
          </p>
          <h2 className="mt-5 font-serif text-[clamp(2.6rem,5vw,12rem)] font-light leading-none tracking-tight">
            Contact Us
          </h2>
          <p className="mt-6 font-serif text-[clamp(1.3rem,2vw,4rem)] font-light">{site.name}</p>
          <dl className="mt-8 border-t border-brand-forest">
            <div className="border-b border-brand-forest py-5">
              <dt className={`${EYEBROW} flex items-center gap-2`}>
                <Phone className="size-4" aria-hidden="true" /> Phone
              </dt>
              <dd className="mt-1">
                <a className={rowLink} href={site.phoneHref}>
                  {site.phone}
                </a>
              </dd>
            </div>
            <div className="border-b border-brand-forest py-5">
              <dt className={`${EYEBROW} flex items-center gap-2`}>
                <Mail className="size-4" aria-hidden="true" /> Email
              </dt>
              <dd className="mt-1">
                <a className={`${rowLink} break-all`} href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </dd>
            </div>
            <div className="border-b border-brand-forest py-5">
              <dt className={`${EYEBROW} flex items-center gap-2`}>
                <MapPin className="size-4" aria-hidden="true" /> Location
              </dt>
              <dd className="mt-1">{site.location}</dd>
            </div>
          </dl>
          <a
            href="#book"
            className={`${FOCUS} mt-8 inline-flex min-h-[48px] items-center rounded-full border-2 border-brand-forest px-7 font-medium transition-colors hover:bg-brand-forest hover:text-brand-mist`}
          >
            Book an Appointment
          </a>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
