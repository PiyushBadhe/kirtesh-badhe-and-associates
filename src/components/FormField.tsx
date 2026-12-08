import type { ReactNode } from 'react';
import { AlertCircle } from 'lucide-react';
import { FOCUS } from '../lib/ui';

export const CONTROL = `${FOCUS} mt-2 min-h-[48px] w-full rounded-xl border border-brand-silver bg-transparent px-4 py-3 text-brand-mist aria-[invalid=true]:border-dashed aria-[invalid=true]:border-brand-gold`;

interface FormFieldProps {
  readonly id: string;
  readonly label: string;
  readonly required: boolean;
  readonly error?: string;
  readonly children: ReactNode;
}

export default function FormField({ id, label, required, error, children }: FormFieldProps) {
  return (
    <div>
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
