import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { useSectionReveal } from '../hooks/useSectionReveal';
import { certifications, skillCategories, skillItemIcons } from '../data/resume';

const ALL = 'all';

export default function Skills() {
  const ref = useSectionReveal<HTMLElement>();
  const [activeFilter, setActiveFilter] = useState<string>(ALL);

  const visibleCategories =
    activeFilter === ALL
      ? skillCategories
      : skillCategories.filter((category) => category.id === activeFilter);

  return (
    <section id="skills" ref={ref} className="relative bg-ink py-28 md:py-40">
      <div className="section-shell">
        <SectionHeading index="05" kicker="Skills" title="Capability Map" />

        {/* Filter tabs */}
        <div className="mb-12 flex flex-wrap gap-3" data-reveal>
          {[{ id: ALL, label: 'All' }, ...skillCategories].map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`rounded-full border px-5 py-2 font-display text-xs font-semibold uppercase tracking-widest transition-all duration-300 ${
                  isActive
                    ? 'border-neon-emerald bg-neon-emerald text-black shadow-neon-emerald'
                    : 'border-edge text-mist hover:border-white/40 hover:text-white'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="glass-panel rounded-3xl p-8"
              >
                <h3
                  className={`font-display text-sm font-semibold uppercase tracking-widest ${
                    category.accent === 'emerald' ? 'text-neon-emerald' : 'text-neon-aqua'
                  }`}
                >
                  {category.label}
                </h3>
                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {category.items.map((item) => {
                    const icon = skillItemIcons[item];
                    return (
                      <motion.li
                        key={item}
                        whileHover={{ scale: 1.06 }}
                        className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm text-white/85 transition-colors duration-300 ${
                          icon ? 'pl-2' : ''
                        } ${
                          category.accent === 'emerald'
                            ? 'border-neon-emerald/25 hover:border-neon-emerald/70 hover:bg-neon-emerald/10'
                            : 'border-neon-aqua/25 hover:border-neon-aqua/70 hover:bg-neon-aqua/10'
                        }`}
                      >
                        {icon && (
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/10 p-1 ${icon.bg}`}
                          >
                            <img
                              src={icon.src}
                              alt=""
                              aria-hidden
                              className="h-full w-full object-contain"
                              loading="lazy"
                            />
                          </span>
                        )}
                        {item}
                      </motion.li>
                    );
                  })}
                </ul>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Certifications — each with a small preview of the actual certificate */}
        <div className="mt-16" data-reveal>
          <h3 className="kicker mb-6">Certifications</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert) => (
              <motion.a
                key={cert.name}
                href={cert.pdf}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className="glass-panel group flex items-center gap-4 rounded-2xl p-4 transition-colors duration-300 hover:border-neon-emerald/50"
              >
                <img
                  src={cert.image}
                  alt={`${cert.name} certificate`}
                  className="h-16 w-24 shrink-0 rounded-lg border border-edge object-cover object-top"
                  loading="lazy"
                />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-white/90 group-hover:text-neon-emerald">
                    {cert.name}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-mist">
                    {cert.issuer}
                  </span>
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
