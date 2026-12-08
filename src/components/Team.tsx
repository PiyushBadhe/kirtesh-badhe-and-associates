import SectionHeading from './SectionHeading';
import { team, type TeamMember } from '../data/team';
import { useReveal } from '../hooks/useReveal';
import { SECTION_PAD, WRAP } from '../lib/ui';

interface TeamRowProps {
  readonly member: TeamMember;
  readonly position: number;
}

function TeamRow({ member, position }: TeamRowProps) {
  const ref = useReveal<HTMLLIElement>();
  return (
    <li
      ref={ref}
      className="group relative -mx-4 grid items-center gap-x-8 gap-y-2 overflow-hidden border-b border-brand-forest px-4 py-7 transition-colors duration-500 hover:text-brand-mist motion-reduce:transition-none md:-mx-6 md:grid-cols-[1.3fr_1fr_1.3fr] md:px-6"
    >
      <span
        className="absolute inset-0 origin-left scale-x-0 bg-brand-forest transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
        aria-hidden="true"
      />
      <div className="relative flex items-center gap-5">
        <span
          className="grid size-14 shrink-0 place-items-center rounded-full bg-brand-green font-serif text-brand-gold transition-colors duration-500 group-hover:bg-brand-gold group-hover:text-brand-forest"
          aria-hidden="true"
        >
          {member.initials}
        </span>
        <span>
          <span className="block text-[0.7em] tracking-widest">0{position + 1}</span>
          <span className="block font-serif text-[clamp(1.7rem,2.8vw,5rem)] font-light leading-tight transition-transform duration-500 ease-out group-hover:translate-x-4 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
            {member.name}
          </span>
        </span>
      </div>
      <p className="relative font-medium text-brand-green transition-colors duration-500 group-hover:text-brand-gold">
        {member.role}
      </p>
      <p className="relative">{member.expertise}</p>
    </li>
  );
}

export default function Team() {
  return (
    <section id="team" className={SECTION_PAD}>
      <div className={WRAP}>
        <SectionHeading index="03" eyebrow="Core team members" title="The professionals behind the practice." tone="light" />
        <ul className="border-t border-brand-forest">
          {team.map((member, i) => (
            <TeamRow key={member.id} member={member} position={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
