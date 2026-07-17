import SectionHeading from '../components/SectionHeading';
import MagneticButton from '../components/MagneticButton';
import { useSectionReveal } from '../hooks/useSectionReveal';
import { socialLinks } from '../data/resume';

export default function Contact() {
  const ref = useSectionReveal<HTMLElement>();

  return (
    <section id="contact" ref={ref} className="relative bg-void pt-28 md:pt-40">
      <div className="section-shell">
        <SectionHeading index="06" kicker="Contact" title="Let's Build" accent="aqua" />

        <div className="pb-24 md:pb-32" data-reveal>
          <p className="max-w-2xl text-lg leading-relaxed text-mist md:text-xl">
            Open to internships, research collaborations, and conversations at the edge of{' '}
            <span className="text-white">environment</span> and{' '}
            <span className="text-white">intelligence</span>.
          </p>

          <div className="mt-12 flex flex-wrap gap-5">
            <MagneticButton href="mailto:yashsaxena37779@gmail.com" variant="emerald">
              Email Me
            </MagneticButton>
            <MagneticButton href="https://linkedin.com/in/yashsaxena" variant="aqua" external>
              LinkedIn
            </MagneticButton>
            <MagneticButton href="https://github.com/IITISM-YASH777" variant="ghost" external>
              GitHub
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-edge py-10">
        <div className="section-shell flex flex-col items-center justify-between gap-6 md:flex-row">
          <p className="font-display text-xs uppercase tracking-mega text-mist">
            © {new Date().getFullYear()} Yash Saxena
          </p>
          <nav aria-label="Social links">
            <ul className="flex gap-8">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="text-sm text-mist transition-colors duration-300 hover:text-neon-emerald"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <p className="font-display text-xs uppercase tracking-widest text-mist/60">
            IIT (ISM) Dhanbad — Environmental Engineering
          </p>
        </div>
      </footer>
    </section>
  );
}
