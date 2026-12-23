import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from '../components/SectionHeading';
import { experiences } from '../data/resume';
import type { ExperienceEntry } from '../types';

gsap.registerPlugin(ScrollTrigger);

function CompanyLogo({ entry }: { entry: ExperienceEntry }) {
  if (entry.logoStyle === 'mark') {
    // Transparent artwork (dark strokes): invert to white so it sits directly
    // on the dark background, no chip needed.
    return (
      <img
        src={entry.logo}
        alt={`${entry.organization} logo`}
        className="h-16 w-16 shrink-0 object-contain invert"
        loading="lazy"
      />
    );
  }
  if (entry.logoStyle === 'wordmark') {
    // Tightly trimmed wordmark on a fully opaque white tile (same size and
    // radius as the chip), centred at ~68% of the tile width so there's no
    // visible inner box.
    return (
      <span className="flex h-16 w-28 shrink-0 items-center justify-center rounded-xl bg-white">
        <img
          src={entry.logo}
          alt={`${entry.organization} logo`}
          className="h-auto w-[68%] object-contain"
          loading="lazy"
        />
      </span>
    );
  }
  return (
    <span className="flex h-16 w-28 shrink-0 items-center justify-center rounded-xl bg-white/95 p-2.5">
      <img
        src={entry.logo}
        alt={`${entry.organization} logo`}
        className="max-h-full max-w-full object-contain"
        loading="lazy"
      />
    </span>
  );
}

/** Renders a highlight, turning **marked** phrases into subtly brighter, heavier text. */
function HighlightText({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <span>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-white">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </span>
  );
}

function TimelineEntry({ entry, index }: { entry: ExperienceEntry; index: number }) {
  const isEmerald = entry.accent === 'emerald';
  // Alternate sides down the spine: even entries read content-left/stats-right,
  // odd entries mirror to stats-left/content-right.
  const contentFirst = index % 2 === 0;
  return (
    <article className="timeline-entry relative pl-10 md:pl-0">
      <div className="flex flex-col md:grid md:grid-cols-2 md:gap-16">
        {/* Timeline node */}
        <span
          className={`absolute left-0 top-2 h-3.5 w-3.5 rounded-full md:left-1/2 md:-translate-x-1/2 ${
            isEmerald ? 'bg-neon-emerald shadow-neon-emerald' : 'bg-neon-aqua shadow-neon-aqua'
          }`}
          aria-hidden
        />

        {/* Impact stats fill the column opposite the content */}
        <div
          className={`order-2 mt-10 flex flex-row flex-wrap gap-4 md:mt-0 md:flex-col md:justify-center md:gap-8 ${
            contentFirst
              ? 'md:order-2 md:pl-8 md:text-left'
              : 'md:order-1 md:pr-8 md:text-right'
          }`}
        >
          {entry.stats.map((stat) => (
            <div key={stat.label} className="min-w-[140px] flex-1 md:flex-none">
              <p
                className={`font-display text-4xl font-bold md:text-6xl ${
                  isEmerald ? 'neon-text-emerald' : 'neon-text-aqua'
                }`}
              >
                {stat.value}
              </p>
              <p
                className={`mt-1 text-xs uppercase tracking-widest text-mist md:max-w-[240px] ${
                  contentFirst ? '' : 'md:ml-auto'
                }`}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Role details */}
        <div className={`order-1 ${contentFirst ? 'md:order-1 md:pr-8' : 'md:order-2'}`}>
          <p
            className={`font-display text-xs font-semibold uppercase tracking-widest ${
              isEmerald ? 'text-neon-emerald' : 'text-neon-aqua'
            }`}
          >
            {entry.period}
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold text-white md:text-3xl">
            {entry.role}
          </h3>

          <div className="mt-5 flex items-center gap-5">
            <CompanyLogo entry={entry} />
            <span>
              <span className="block font-medium text-white/90">{entry.organization}</span>
              <span className="block text-sm text-mist">{entry.location}</span>
            </span>
          </div>

          <ul className="mt-6 space-y-4">
            {entry.highlights.map((highlight) => (
              <li key={highlight.slice(0, 40)} className="flex gap-3 text-sm leading-relaxed text-white/75">
                <span
                  className={`mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 ${
                    isEmerald ? 'bg-neon-emerald' : 'bg-neon-aqua'
                  }`}
                  aria-hidden
                />
                <HighlightText text={highlight} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section || !line) return;

    const ctx = gsap.context(() => {
      // The spine draws itself as you scroll through the timeline.
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            end: 'bottom 70%',
            scrub: 0.6,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>('.timeline-entry').forEach((entry) => {
        gsap.fromTo(
          entry,
          { autoAlpha: 0, y: 60 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: entry, start: 'top 80%' },
          },
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="relative bg-void py-28 md:py-40">
      <div className="section-shell">
        <SectionHeading index="02" kicker="Experience" title="Field Notes" accent="aqua" />

        <div className="relative">
          {/* Timeline spine */}
          <div
            ref={lineRef}
            className="absolute left-[6px] top-0 h-full w-px origin-top bg-gradient-to-b from-neon-emerald via-white/30 to-neon-aqua md:left-1/2"
            aria-hidden
          />
          <div className="space-y-20 md:space-y-28">
            {experiences.map((entry, index) => (
              <TimelineEntry key={entry.id} entry={entry} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
