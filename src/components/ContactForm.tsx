import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { services } from '../data/services';
import { site } from '../data/site';
import { FOCUS } from '../lib/ui';

const ENDPOINT = 'https://api.web3forms.com/submit';
const REQUIRED = ['name', 'email', 'subject', 'message'] as const;

type RequiredField = (typeof REQUIRED)[number];
type FormKey = RequiredField | 'phone';
type Values = Record<FormKey, string>;
type Errors = Partial<Record<RequiredField, string>>;
type Status = 'idle' | 'validating' | 'submitting' | 'success' | 'error';
type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const EMPTY: Values = { name: '', email: '', phone: '', subject: '', message: '' };

const validators: Record<RequiredField, (value: string) => string> = {
  name: (v) => (v.trim() ? '' : 'Error: enter your full name.'),
  email: (v) => (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) ? '' : 'Error: enter a valid email address.'),
  subject: (v) => (v ? '' : 'Error: choose a service.'),
  message: (v) => (v.trim().length >= 10 ? '' : 'Error: write at least 10 characters.'),
};

const CONTROL = `${FOCUS} mt-2 min-h-[48px] w-full rounded-xl border border-brand-silver bg-transparent px-4 py-3 text-brand-mist aria-[invalid=true]:border-dashed aria-[invalid=true]:border-brand-gold`;

interface FieldProps {
  readonly id: FormKey;
  readonly label: string;
  readonly required: boolean;
  readonly error?: string;
  readonly wide?: boolean;
  readonly children: ReactNode;
}

function Field({ id, label, required, error, wide = false, children }: FieldProps) {
  return (
    <div className={wide ? 'sm:col-span-2' : ''}>
      <div className="flex justify-between">
        <label htmlFor={id} className="font-medium">
          {label}
        </label>
        <span className="text-[0.8em] text-brand-gold">{required ? 'Required' : 'Optional'}</span>
      </div>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1 flex items-start gap-2 text-brand-gold">
          <AlertCircle className="mt-1 size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [trap, setTrap] = useState('');
  const statusRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (status === 'success' || status === 'error') {
      statusRef.current?.focus();
    }
  }, [status]);

  const onChange = (event: ChangeEvent<Control>): void => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const validateField = (name: RequiredField): string => {
    const message = validators[name](values[name]);
    setErrors((prev) => ({ ...prev, [name]: message || undefined }));
    return message;
  };

  const props = (name: FormKey) => {
    const error = name === 'phone' ? undefined : errors[name];
    return {
      id: name,
      name,
      value: values[name],
      onChange,
      'aria-invalid': error ? true : undefined,
      'aria-describedby': error ? `${name}-error` : undefined,
    };
  };

  const onBlur = (name: RequiredField) => (): void => {
    validateField(name);
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    if (status === 'submitting') {
      return;
    }
    setStatus('validating');
    const found: Errors = {};
    REQUIRED.forEach((name) => {
      const message = validators[name](values[name]);
      if (message) {
        found[name] = message;
      }
    });
    setErrors(found);
    const first = REQUIRED.find((name) => found[name]);
    if (first) {
      setStatus('idle');
      document.getElementById(first)?.focus();
      return;
    }
    if (trap) {
      setValues(EMPTY);
      setStatus('success');
      return;
    }
    setStatus('submitting');
    try {
      const key = import.meta.env.VITE_WEB3FORMS_KEY;
      if (!key) {
        throw new Error('Missing VITE_WEB3FORMS_KEY');
      }
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: key,
          subject: `New enquiry: ${values.subject}`,
          from_name: site.name,
          name: values.name,
          email: values.email,
          phone: values.phone,
          service: values.subject,
          message: values.message,
        }),
      });
      const result = (await response.json()) as { success?: boolean };
      if (!response.ok || !result.success) {
        throw new Error('Submission failed');
      }
      setValues(EMPTY);
      setErrors({});
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const busy = status === 'submitting';

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="grid gap-5 rounded-[2rem] bg-brand-forest p-[clamp(1.5rem,3.5vw,5rem)] text-brand-mist sm:grid-cols-2"
    >
      <input
        type="text"
        name="botcheck"
        value={trap}
        onChange={(e) => setTrap(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <Field id="name" label="Full name" required error={errors.name}>
        <input {...props('name')} type="text" autoComplete="name" required onBlur={onBlur('name')} className={CONTROL} />
      </Field>
      <Field id="email" label="Email" required error={errors.email}>
        <input
          {...props('email')}
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          onBlur={onBlur('email')}
          className={CONTROL}
        />
      </Field>
      <Field id="phone" label="Phone" required={false}>
        <input {...props('phone')} type="tel" inputMode="tel" autoComplete="tel" className={CONTROL} />
      </Field>
      <Field id="subject" label="Service of interest" required error={errors.subject}>
        <select
          {...props('subject')}
          required
          onBlur={onBlur('subject')}
          className={`${CONTROL} [&>option]:bg-brand-mist [&>option]:text-brand-forest`}
        >
          <option value="">Select a service</option>
          {services.map((service) => (
            <option key={service.id} value={service.title}>
              {service.title}
            </option>
          ))}
        </select>
      </Field>
      <Field id="message" label="Message" required error={errors.message} wide>
        <textarea {...props('message')} rows={5} required onBlur={onBlur('message')} className={`${CONTROL} rounded-2xl`} />
      </Field>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          disabled={busy}
          className={`${FOCUS} inline-flex min-h-[52px] items-center gap-2 rounded-full bg-brand-gold px-8 font-medium text-brand-forest transition-colors hover:bg-brand-mist disabled:cursor-wait disabled:bg-brand-silver disabled:text-brand-forest`}
        >
          {busy ? <Loader2 className="size-4 animate-spin motion-reduce:animate-none" aria-hidden="true" /> : null}
          {busy ? 'Sending' : 'Send message'}
        </button>
        <p ref={statusRef} tabIndex={-1} role="status" className="min-w-[14rem] flex-1">
          {status === 'success' ? (
            <span className="flex items-start gap-2">
              <CheckCircle2 className="mt-1 size-4 shrink-0 text-brand-gold" aria-hidden="true" />
              Sent: thank you, we will reply by email.
            </span>
          ) : null}
          {status === 'error' ? (
            <span className="flex items-start gap-2">
              <AlertCircle className="mt-1 size-4 shrink-0 text-brand-gold" aria-hidden="true" />
              <span>
                Not sent: something went wrong.{' '}
                <a className="underline underline-offset-4" href={`mailto:${site.email}`}>
                  Email us directly
                </a>
                .
              </span>
            </span>
          ) : null}
        </p>
      </div>
      <p className="max-w-[70ch] text-[0.85em] sm:col-span-2">{site.privacyNote}</p>
    </form>
  );
}
