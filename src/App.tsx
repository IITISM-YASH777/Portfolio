import Cursor from './components/Cursor';
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Publication from './sections/Publication';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Contact from './sections/Contact';
import { Analytics } from '@vercel/analytics/react';
import { useLenis } from './hooks/useLenis';

export default function App() {
  useLenis();

  return (
    <>
      <Cursor />
      <main>
        <Hero />
        <About />
        <Experience />
        <Publication />
        <Projects />
        <Skills />
        <Contact />
      </main>
      {/* Vercel Web Analytics — counts visits from deploy onward */}
      <Analytics />
    </>
  );
}
