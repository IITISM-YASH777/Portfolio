import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { useSectionReveal } from '../hooks/useSectionReveal';
import { publication } from '../data/resume';

export default function Publication() {
  const ref = useSectionReveal<HTMLElement>();

  return (
    <section id="publication" ref={ref} className="relative bg-ink py-28 md:py-40">
      <div className="section-shell">
        <SectionHeading index="03" kicker="Publication" title="Research" />

        <motion.article
          data-reveal
          whileHover={{ y: -6 }}
          transition={{ type: 'spring', stiffness: 220, damping: 22 }}
          className="group relative overflow-hidden rounded-3xl border border-edge bg-panel p-8 md:p-14"
        >
          {/* Neon corner glows */}
          <div
            className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-neon-emerald/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-neon-aqua/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
            aria-hidden
          />

          <div className="relative">
            {publication.image && (
              <a
                href={publication.image}
                target="_blank"
                rel="noopener noreferrer"
                className="group/banner mb-10 block h-44 overflow-hidden rounded-2xl border border-edge md:h-56"
              >
                <img
                  src={publication.image}
                  alt="Greening AI or AI's Greenwashing — featured graphic"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover/banner:scale-[1.03]"
                  loading="lazy"
                />
              </a>
            )}
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-neon-emerald/40 px-4 py-1.5 font-display text-[11px] font-semibold uppercase tracking-widest text-neon-emerald">
                {publication.role}
              </span>
              <span className="rounded-full border border-neon-aqua/40 px-4 py-1.5 font-display text-[11px] font-semibold uppercase tracking-widest text-neon-aqua">
                {publication.venue}
              </span>
              {publication.presented && (
                <span className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/5 py-1 pl-1.5 pr-4 font-display text-[11px] font-semibold uppercase tracking-widest text-white">
                  {publication.presentedLogo && (
                    <span className="flex h-6 shrink-0 items-center rounded-full bg-white px-2">
                      <img
                        src={publication.presentedLogo}
                        alt="AI + Environment Summit logo"
                        className="h-3.5 w-auto"
                        loading="lazy"
                      />
                    </span>
                  )}
                  {publication.presented}
                </span>
              )}
            </div>

            <h3 className="font-display text-2xl font-bold leading-tight text-white md:text-4xl">
              “{publication.title}”
            </h3>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {publication.contributions.map((contribution) => (
                <p
                  key={contribution.slice(0, 40)}
                  className="border-l-2 border-neon-emerald/40 pl-5 text-sm leading-relaxed text-white/75 md:text-base"
                >
                  {contribution}
                </p>
              ))}
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
