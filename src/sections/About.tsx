import SectionHeading from '../components/SectionHeading';
import { useSectionReveal } from '../hooks/useSectionReveal';
import {
  academicMetrics,
  education,
  environmentalCoursework,
  managementCoursework,
} from '../data/resume';

export default function About() {
  const ref = useSectionReveal<HTMLElement>();

  return (
    <section id="about" ref={ref} className="relative bg-ink py-28 md:py-40">
      <div className="section-shell">
        <SectionHeading index="01" kicker="About" title="Engineer of Two Worlds" />

        <div className="grid gap-16 lg:grid-cols-5">
          {/* Narrative */}
          <div className="lg:col-span-3" data-reveal>
            <p className="text-lg leading-relaxed text-white/85 md:text-xl">
              I'm an environmental engineer powered by{' '}
              <span className="neon-text-emerald">passion</span>. From{' '}
              <span className="font-medium text-white">ESG and sustainability</span> to{' '}
              <span className="neon-text-aqua">applied AI</span>, I don't just study problems, I
              build the tools that solve them.
            </p>
            <p className="mt-6 leading-relaxed text-mist">
              Climate tech evaluation at Eternal, emission analysis at Volvo, clearance analytics
              at ONGC, two live AI apps, and a paper on AI's own carbon claims presented in Zurich.
              I take work end to end, from field data to final decision.
            </p>

            <div className="mt-10" data-reveal>
              <h3 className="kicker mb-4">Environmental Engineering · B.Tech, IIT (ISM)</h3>
              <ul className="flex flex-wrap gap-3">
                {environmentalCoursework.map((course) => (
                  <li
                    key={course}
                    className="neon-border rounded-full px-4 py-2 text-sm text-white/80"
                  >
                    {course}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8" data-reveal>
              <h3 className="kicker kicker-aqua mb-4">Management · MBA (SM), IIM Mumbai</h3>
              <ul className="flex flex-wrap gap-3">
                {managementCoursework.map((course) => (
                  <li
                    key={course}
                    className="neon-border neon-border-aqua rounded-full px-4 py-2 text-sm text-white/80"
                  >
                    {course}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Education & metrics */}
          <div className="space-y-6 lg:col-span-2">
            {education.map((entry) => (
              <article key={entry.institution} className="glass-panel rounded-2xl p-6" data-reveal>
                <div className="flex items-start gap-4">
                  {entry.logo && (
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1">
                      <img
                        src={entry.logo}
                        alt={`${entry.institution} logo`}
                        className="h-full w-full object-contain"
                        loading="lazy"
                      />
                    </span>
                  )}
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {entry.institution}
                    </h3>
                    <p className="mt-1 text-sm text-white/80">{entry.degree}</p>
                    {entry.detail && (
                      <p className="mt-2 text-sm neon-text-emerald">{entry.detail}</p>
                    )}
                    <p className="mt-2 font-display text-xs uppercase tracking-widest text-mist">
                      {entry.timeline}
                    </p>
                  </div>
                </div>
              </article>
            ))}

            <div className="grid grid-cols-2 gap-4" data-reveal>
              {academicMetrics.map((metric) => (
                <div key={metric.label} className="glass-panel rounded-2xl p-5 text-center">
                  <p className="font-display text-xl font-bold gradient-text">{metric.value}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-widest text-mist">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
