interface SectionHeadingProps {
  index: string;
  kicker: string;
  title: string;
  accent?: 'emerald' | 'aqua';
}

/** Consistent brutalist section header: numbered kicker + oversized title. */
export default function SectionHeading({ index, kicker, title, accent = 'emerald' }: SectionHeadingProps) {
  return (
    <header className="mb-14 md:mb-20" data-reveal>
      <div className="mb-4 flex items-center gap-4">
        <span className={accent === 'emerald' ? 'kicker' : 'kicker text-neon-aqua'}>
          {index} / {kicker}
        </span>
        <span
          className={`h-px flex-1 animate-glow-line ${
            accent === 'emerald' ? 'bg-neon-emerald/40' : 'bg-neon-aqua/40'
          }`}
        />
      </div>
      <h2 className="display-heading text-4xl sm:text-5xl md:text-7xl">{title}</h2>
    </header>
  );
}
