import { EYEBROW, H2 } from '../lib/ui';

interface SectionHeadingProps {
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly tone: 'light' | 'dark';
  readonly titleWidth?: string;
}

export default function SectionHeading({ index, eyebrow, title, tone, titleWidth = 'max-w-[18ch]' }: SectionHeadingProps) {
  const dark = tone === 'dark';
  return (
    <div className="mb-12">
      <p className={`${EYEBROW} flex items-center gap-4 ${dark ? 'text-brand-gold' : 'text-brand-forest'}`}>
        <span>{index}</span>
        <span className={`h-px w-16 ${dark ? 'bg-brand-gold' : 'bg-brand-forest'}`} aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className={`${H2} mt-5 ${titleWidth}`}>{title}</h2>
    </div>
  );
}
