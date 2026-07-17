import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Boots a global Lenis instance, drives it from GSAP's ticker, and keeps
 * ScrollTrigger in sync so scroll-driven animations track the smoothed scroll.
 */
export function useLenis(): void {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);
}

/** Smoothly scrolls to an element id, respecting Lenis if mounted. */
export function scrollToSection(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  // Lenis intercepts native scrollIntoView smoothly since it drives scrollTop.
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
