import { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import Loader from '../components/Loader';
import MagneticButton from '../components/MagneticButton';
import { scrollToSection } from '../hooks/useLenis';

// Code-split the entire three.js bundle out of the critical path.
const ParticleScene = lazy(() => import('../components/ParticleScene'));

const headingContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } },
};

const headingWord = {
  hidden: { y: '110%', opacity: 0 },
  visible: {
    y: '0%',
    opacity: 1,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function Hero() {
  return (
    <section id="hero" className="relative flex min-h-screen items-center overflow-hidden bg-void">
      <div className="absolute inset-0">
        <Suspense fallback={<Loader />}>
          <ParticleScene />
        </Suspense>
        {/* Vignette so text stays readable over the particle field */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.85)_100%)]" />
        {/* Soft hand-off into the next section so the starfield doesn't cut off sharply */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent via-ink/70 to-ink" />
      </div>

      <div className="section-shell relative z-10 py-32">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.8 }}
          className="kicker mb-6"
        >
          Portfolio — 2026
        </motion.p>

        <motion.h1
          variants={headingContainer}
          initial="hidden"
          animate="visible"
          className="display-heading text-[16vw] leading-[0.9] sm:text-[13vw] lg:text-[10rem]"
          aria-label="Yash Saxena"
        >
          <span className="block overflow-hidden">
            <motion.span variants={headingWord} className="block">
              Yash
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span variants={headingWord} className="block gradient-text pb-2">
              Saxena
            </motion.span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-8 max-w-xl font-display text-lg font-medium uppercase tracking-[0.25em] text-mist md:text-xl"
        >
          Environmental Engineer <span className="neon-text-emerald">×</span> Applied AI
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.8 }}
          className="mt-12 flex flex-wrap gap-4"
        >
          <MagneticButton href="#projects" variant="emerald">
            View Work
          </MagneticButton>
          <MagneticButton href="#contact" variant="ghost">
            Get in Touch
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll-down prompt */}
      <motion.button
        type="button"
        onClick={() => scrollToSection('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
        aria-label="Scroll to About section"
      >
        <span className="font-display text-[10px] uppercase tracking-mega text-mist">Scroll</span>
        <span className="flex h-12 w-7 items-start justify-center rounded-full border border-white/25 p-1.5">
          <span className="h-2 w-1 animate-scrollDot rounded-full bg-neon-emerald" />
        </span>
      </motion.button>
    </section>
  );
}
