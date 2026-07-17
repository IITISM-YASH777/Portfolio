import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { useSectionReveal } from '../hooks/useSectionReveal';
import { projects } from '../data/resume';
import type { Project } from '../types';

function ProjectCard({ project }: { project: Project }) {
  const isEmerald = project.accent === 'emerald';

  return (
    <motion.article
      layout
      data-reveal
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-edge bg-panel transition-colors duration-300 ${
        isEmerald ? 'hover:border-neon-emerald/60' : 'hover:border-neon-aqua/60'
      }`}
    >
      {/* Report/app preview — the visual credibility layer */}
      {project.thumb && (
        <a
          href={project.app ?? project.pdf ?? project.thumb}
          target="_blank"
          rel="noopener noreferrer"
          className="relative block h-44 overflow-hidden border-b border-edge"
          aria-label={project.app ? `Launch ${project.title}` : `Open ${project.title} report`}
        >
          <img
            src={project.thumb}
            alt={project.app ? `${project.title} app preview` : `${project.title} report cover`}
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-panel/80 via-transparent to-transparent" />
          {project.app && (
            <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full border border-neon-emerald/40 bg-black/70 px-3 py-1 font-display text-[10px] font-semibold uppercase tracking-widest text-neon-emerald backdrop-blur">
              <span className="h-1.5 w-1.5 animate-pulse-slow rounded-full bg-neon-emerald" aria-hidden />
              Live
            </span>
          )}
        </a>
      )}

      <div className="relative flex flex-1 flex-col p-8">
        <div
          className={`pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${
            isEmerald ? 'bg-neon-emerald/15' : 'bg-neon-aqua/15'
          }`}
          aria-hidden
        />

        <p
          className={`font-display text-[11px] font-semibold uppercase tracking-widest ${
            isEmerald ? 'text-neon-emerald' : 'text-neon-aqua'
          }`}
        >
          {project.tag}
        </p>

        <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-white">
          {project.title}
        </h3>

        <p className="mt-4 flex-1 text-sm leading-relaxed text-white/70">{project.description}</p>

        {project.metric && (
          <p className="mt-5 font-display text-sm font-semibold gradient-text">{project.metric}</p>
        )}

        <ul className="mt-6 flex flex-wrap gap-2">
          {project.tools.map((tool) => (
            <li
              key={tool}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-wider text-mist"
            >
              {tool}
            </li>
          ))}
        </ul>

        {(project.app || project.pdf) && (
          <div className="mt-6 flex flex-wrap gap-5">
            {project.app && (
              <a
                href={project.app}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-widest transition-colors duration-300 ${
                  isEmerald
                    ? 'text-neon-emerald hover:text-white'
                    : 'text-neon-aqua hover:text-white'
                }`}
              >
                Launch App
                <span aria-hidden>↗</span>
              </a>
            )}
            {project.pdf && (
              <a
                href={project.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-widest transition-colors duration-300 ${
                  isEmerald
                    ? 'text-neon-emerald hover:text-white'
                    : 'text-neon-aqua hover:text-white'
                }`}
              >
                View Full Report
                <span aria-hidden>↗</span>
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const ref = useSectionReveal<HTMLElement>();
  const envProjects = projects.filter((project) => !project.app);
  const aiProjects = projects.filter((project) => project.app);

  return (
    <section id="projects" ref={ref} className="relative bg-void py-28 md:py-40">
      <div className="section-shell">
        <SectionHeading index="04" kicker="Projects" title="Selected Work" accent="aqua" />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {envProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Live AI apps — centered row beneath the engineering work */}
        <div className="mt-6 flex flex-wrap justify-center gap-6">
          {aiProjects.map((project) => (
            <div
              key={project.id}
              className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
