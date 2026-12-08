import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { AlertCircle, CalendarCheck, CheckCircle2, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import FormField, { CONTROL } from './FormField';
import { bookingConfig } from '../data/booking';
import { services } from '../data/services';
import { site } from '../data/site';
import { addDays, formatLongDate, formatSlot, startOfDay, toISODate } from '../lib/date';
import { EYEBROW, FOCUS, H2, SECTION_PAD, WRAP } from '../lib/ui';

const BOOKING_URL = import.meta.env.VITE_BOOKING_URL;
const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;

type Status = 'idle' | 'submitting' | 'success' | 'taken' | 'error';
type Availability = 'idle' | 'loading' | 'ready' | 'unknown';
type DetailKey = 'name' | 'email' | 'phone' | 'service' | 'notes';
type Details = Record<DetailKey, string>;
type Errors = Partial<Record<Exclude<DetailKey, 'notes'>, string>>;
type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const EMPTY: Details = { name: '', email: '', phone: '', service: '', notes: '' };
const REQUIRED: readonly Exclude<DetailKey, 'notes'>[] = ['name', 'email', 'phone', 'service'];

const validators: Record<Exclude<DetailKey, 'notes'>, (value: string) => string> = {
  name: (v) => (v.trim() ? '' : 'Error: enter your full name.'),
  email: (v) => (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) ? '' : 'Error: enter a valid email address.'),
  phone: (v) => (/^[+()\-\s\d]{7,20}$/.test(v.trim()) ? '' : 'Error: enter a valid phone number.'),
  service: (v) => (v ? '' : 'Error: choose a service.'),
};

interface Confirmation {
  readonly date: string;
  readonly time: string;
  readonly email: string;
  readonly name: string;
}

export default function Booking() {
  const today = useMemo(() => startOfDay(new Date()), []);
  const firstDay = useMemo(() => addDays(today, 1), [today]);
  const lastDay = useMemo(() => addDays(today, bookingConfig.daysAhead), [today]);

  const [month, setMonth] = useState(() => new Date(firstDay.getFullYear(), firstDay.getMonth(), 1));
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [booked, setBooked] = useState<readonly string[]>([]);
  const [availability, setAvailability] = useState<Availability>('idle');
  const [details, setDetails] = useState<Details>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [pickError, setPickError] = useState('');
  const [trap, setTrap] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const confirmRef = useRef<HTMLDivElement>(null);

  const isBookable = (d: Date): boolean => d >= firstDay && d <= lastDay && bookingConfig.workingDays.includes(d.getDay());

  useEffect(() => {
    if (!date) {
      return undefined;
    }
    if (!BOOKING_URL) {
      setBooked([]);
      setAvailability('unknown');
      return undefined;
    }
    const controller = new AbortController();
    setAvailability('loading');
    fetch(`${BOOKING_URL}?action=slots&date=${date}`, { signal: controller.signal })
      .then((response) => response.json() as Promise<{ booked?: string[] }>)
      .then((data) => {
        setBooked(data.booked ?? []);
        setAvailability('ready');
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setBooked([]);
          setAvailability('unknown');
        }
      });
    return () => controller.abort();
  }, [date]);

  useEffect(() => {
    if (status === 'taken' || status === 'error') {
      statusRef.current?.focus();
    }
    if (status === 'success') {
      confirmRef.current?.focus();
    }
  }, [status]);

  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const lead = (new Date(year, monthIndex, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const cells: (Date | null)[] = [
    ...Array.from({ length: lead }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(year, monthIndex, i + 1)),
  ];
  const monthKey = (d: Date): number => d.getFullYear() * 12 + d.getMonth();
  const canPrev = monthKey(month) > monthKey(firstDay);
  const canNext = monthKey(month) < monthKey(lastDay);

  const shiftMonth = (by: number): void => setMonth(new Date(year, monthIndex + by, 1));

  const pickDate = (d: Date): void => {
    setDate(toISODate(d));
    setTime('');
    setPickError('');
    if (status === 'taken' || status === 'error') {
      setStatus('idle');
    }
  };

  const onChange = (event: ChangeEvent<Control>): void => {
    const { name, value } = event.target;
    setDetails((prev) => ({ ...prev, [name]: value }));
  };

  const fieldProps = (key: DetailKey) => {
    const error = key === 'notes' ? undefined : errors[key];
    return {
      id: `bk-${key}`,
      name: key,
      value: details[key],
      onChange,
      'aria-invalid': error ? true : undefined,
      'aria-describedby': error ? `bk-${key}-error` : undefined,
    };
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    if (status === 'submitting') {
      return;
    }
    const found: Errors = {};
    REQUIRED.forEach((key) => {
      const message = validators[key](details[key]);
      if (message) {
        found[key] = message;
      }
    });
    setErrors(found);
    const missingPick = !date || !time;
    setPickError(missingPick ? 'Error: choose a date and a time.' : '');
    const firstInvalid = REQUIRED.find((key) => found[key]);
    if (missingPick || firstInvalid) {
      if (!missingPick && firstInvalid) {
        document.getElementById(`bk-${firstInvalid}`)?.focus();
      }
      return;
    }
    if (trap) {
      setStatus('success');
      return;
    }
    setStatus('submitting');
    try {
      if (!BOOKING_URL) {
        throw new Error('Missing VITE_BOOKING_URL');
      }
      const response = await fetch(BOOKING_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'book', date, time, ...details }),
      });
      const result = (await response.json()) as { ok?: boolean; error?: string };
      if (result.ok) {
        setConfirmation({ date, time, email: details.email, name: details.name });
        setDetails(EMPTY);
        setErrors({});
        setDate('');
        setTime('');
        setStatus('success');
        return;
      }
      if (result.error === 'slot_taken') {
        setBooked((prev) => [...prev, time]);
        setTime('');
        setStatus('taken');
        return;
      }
      throw new Error(result.error ?? 'Booking failed');
    } catch {
      setStatus('error');
    }
  };

  const reset = (): void => {
    setConfirmation(null);
    setStatus('idle');
  };

  const busy = status === 'submitting';
  const dayBase = `${FOCUS} grid min-h-[44px] place-items-center rounded-lg border text-[0.95em] transition-colors`;

  return (
    <section id="book" className={`${SECTION_PAD} border-t border-brand-forest`}>
      <div className={`${WRAP} grid items-start gap-12 lg:grid-cols-[0.8fr_1.5fr] lg:gap-16`}>
        <div>
          <p className={`${EYEBROW} flex items-center gap-4`}>
            <span>05</span>
            <span className="h-px w-16 bg-brand-forest" aria-hidden="true" />
            Book an appointment
          </p>
          <h2 className={`${H2} mt-5`}>Schedule a consultation.</h2>
          <p className="mt-6 max-w-[40ch]">
            Choose a date and time that suits you. Your appointment is recorded straight away, and a confirmation is emailed to you and to our office.
          </p>
          <p className="mt-6 max-w-[40ch] text-[0.9em]">
            All times are in {bookingConfig.timeZoneLabel}. Prefer to talk first? Call{' '}
            <a className={`${FOCUS} underline decoration-brand-bronze underline-offset-4`} href={site.phoneHref}>
              {site.phone}
            </a>
            .
          </p>
        </div>

        <div className="rounded-[2rem] bg-brand-forest p-[clamp(1.5rem,3.5vw,5rem)] text-brand-mist">
          {confirmation ? (
            <div ref={confirmRef} tabIndex={-1} role="status" className="grid gap-5 py-6 focus:outline-none">
              <CheckCircle2 className="size-10 text-brand-gold" aria-hidden="true" />
              <h3 className="font-serif text-[clamp(1.6rem,2.4vw,4rem)] leading-tight">Appointment booked.</h3>
              <p className="max-w-[52ch]">
                Thank you, {confirmation.name}. Your appointment is on{' '}
                <strong className="font-semibold text-brand-gold">
                  {formatLongDate(confirmation.date)} at {formatSlot(confirmation.time)}
                </strong>{' '}
                ({bookingConfig.timeZoneLabel}). A confirmation has been emailed to {confirmation.email}.
              </p>
              <button
                type="button"
                onClick={reset}
                className={`${FOCUS} min-h-[48px] w-fit rounded-full border-2 border-brand-gold px-7 font-medium transition-colors hover:bg-brand-green`}
              >
                Book another appointment
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-10 md:grid-cols-2">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2 font-serif text-[1.4em]">
                    <CalendarCheck className="size-5 text-brand-gold" aria-hidden="true" />
                    {month.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
                  </h3>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      aria-label="Previous month"
                      disabled={!canPrev}
                      onClick={() => shiftMonth(-1)}
                      className={`${FOCUS} grid size-11 place-items-center rounded-full border border-brand-green hover:border-brand-gold disabled:text-brand-green disabled:hover:border-brand-green`}
                    >
                      <ChevronLeft aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next month"
                      disabled={!canNext}
                      onClick={() => shiftMonth(1)}
                      className={`${FOCUS} grid size-11 place-items-center rounded-full border border-brand-green hover:border-brand-gold disabled:text-brand-green disabled:hover:border-brand-green`}
                    >
                      <ChevronRight aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-7 gap-1 text-center text-[0.75em] uppercase tracking-widest text-brand-silver" aria-hidden="true">
                  {WEEKDAYS.map((day) => (
                    <span key={day}>{day}</span>
                  ))}
                </div>
                <div className="mt-2 grid grid-cols-7 gap-1">
                  {cells.map((cell, i) => {
                    if (!cell) {
                      return <span key={`blank-${i}`} aria-hidden="true" />;
                    }
                    const iso = toISODate(cell);
                    const ok = isBookable(cell);
                    const selected = iso === date;
                    return (
                      <button
                        key={iso}
                        type="button"
                        disabled={!ok}
                        aria-pressed={selected}
                        aria-label={cell.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                        onClick={() => pickDate(cell)}
                        className={`${dayBase} ${
                          selected
                            ? 'border-brand-gold bg-brand-gold font-semibold text-brand-forest'
                            : ok
                              ? 'border-brand-green hover:border-brand-gold'
                              : 'border-transparent text-brand-green'
                        }`}
                      >
                        {cell.getDate()}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-8" aria-live="polite">
                  <p className="font-medium">
                    {date ? `Times on ${formatLongDate(date)}` : 'Choose a date to see available times'}
                  </p>
                  {availability === 'loading' ? (
                    <p className="mt-3 flex items-center gap-2 text-[0.9em]">
                      <Loader2 className="size-4 animate-spin motion-reduce:animate-none" aria-hidden="true" /> Checking availability
                    </p>
                  ) : null}
                  {availability === 'unknown' && date ? (
                    <p className="mt-3 text-[0.9em]">Live availability could not be checked. Your request will be confirmed by email.</p>
                  ) : null}
                  {date && availability !== 'loading' ? (
                    <div role="group" aria-label="Available times" className="mt-3 grid grid-cols-3 gap-2">
                      {bookingConfig.slots.map((slot) => {
                        const taken = booked.includes(slot);
                        const selected = slot === time;
                        return (
                          <button
                            key={slot}
                            type="button"
                            disabled={taken}
                            aria-pressed={selected}
                            onClick={() => {
                              setTime(slot);
                              setPickError('');
                            }}
                            className={`${dayBase} px-2 ${
                              selected
                                ? 'border-brand-gold bg-brand-gold font-semibold text-brand-forest'
                                : taken
                                  ? 'border-transparent text-brand-green line-through'
                                  : 'border-brand-green hover:border-brand-gold'
                            }`}
                          >
                            {formatSlot(slot)}
                          </button>
                        );
                      })}
                    </div>
                  ) : null}
                  {pickError ? (
                    <p className="mt-3 flex items-start gap-2 text-brand-gold">
                      <AlertCircle className="mt-1 size-4 shrink-0" aria-hidden="true" />
                      {pickError}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="grid content-start gap-5">
                <input
                  type="text"
                  name="website"
                  value={trap}
                  onChange={(e) => setTrap(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                <FormField id="bk-name" label="Full name" required error={errors.name}>
                  <input {...fieldProps('name')} type="text" autoComplete="name" required className={CONTROL} />
                </FormField>
                <FormField id="bk-email" label="Email" required error={errors.email}>
                  <input {...fieldProps('email')} type="email" inputMode="email" autoComplete="email" required className={CONTROL} />
                </FormField>
                <FormField id="bk-phone" label="Phone" required error={errors.phone}>
                  <input {...fieldProps('phone')} type="tel" inputMode="tel" autoComplete="tel" required className={CONTROL} />
                </FormField>
                <FormField id="bk-service" label="Service of interest" required error={errors.service}>
                  <select {...fieldProps('service')} required className={`${CONTROL} [&>option]:bg-brand-mist [&>option]:text-brand-forest`}>
                    <option value="">Select a service</option>
                    {services.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </FormField>
                <FormField id="bk-notes" label="Anything we should know?" required={false}>
                  <textarea {...fieldProps('notes')} rows={3} className={`${CONTROL} rounded-2xl`} />
                </FormField>
                {date && time ? (
                  <p className="border-l-2 border-brand-gold pl-4">
                    {formatLongDate(date)} at {formatSlot(time)}
                  </p>
                ) : null}
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={busy}
                    className={`${FOCUS} inline-flex min-h-[52px] items-center gap-2 rounded-full border border-brand-champagne bg-gradient-to-b from-brand-champagne via-brand-gold to-brand-bronze px-8 font-medium text-brand-forest transition-opacity hover:opacity-90 disabled:cursor-wait disabled:bg-none disabled:bg-brand-silver`}
                  >
                    {busy ? <Loader2 className="size-4 animate-spin motion-reduce:animate-none" aria-hidden="true" /> : null}
                    {busy ? 'Booking' : 'Confirm appointment'}
                  </button>
                  <p ref={statusRef} tabIndex={-1} role="status" className="min-w-[14rem] flex-1">
                    {status === 'taken' ? (
                      <span className="flex items-start gap-2">
                        <AlertCircle className="mt-1 size-4 shrink-0 text-brand-gold" aria-hidden="true" />
                        That time was just taken. Please choose another time.
                      </span>
                    ) : null}
                    {status === 'error' ? (
                      <span className="flex items-start gap-2">
                        <AlertCircle className="mt-1 size-4 shrink-0 text-brand-gold" aria-hidden="true" />
                        <span>
                          Not booked: something went wrong.{' '}
                          <a className="underline underline-offset-4" href={`mailto:${site.email}`}>
                            Email us
                          </a>{' '}
                          or call {site.phone}.
                        </span>
                      </span>
                    ) : null}
                  </p>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
