import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * Fluid-motion custom cursor: a solid emerald dot tracks the pointer tightly
 * while a trailing ring eases behind it. The native cursor stays visible
 * until the custom one is actually positioned (first mousemove), so there is
 * never a moment without a visible pointer. Fine-pointer devices only.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // GSAP owns the transform: center both elements on the tracked point.
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, autoAlpha: 0 });

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.06, ease: 'power3.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.06, ease: 'power3.out' });
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.4, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.4, ease: 'power3.out' });

    let tracking = false;

    const onMove = (e: MouseEvent) => {
      if (!tracking) {
        // First movement: snap into place, fade in, then hide the native cursor.
        tracking = true;
        gsap.set([dot, ring], { x: e.clientX, y: e.clientY });
        gsap.to([dot, ring], { autoAlpha: 1, duration: 0.25 });
        document.body.classList.add('custom-cursor');
        return;
      }
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const interactive = (e.target as HTMLElement).closest('a, button, [data-cursor-grow]');
      gsap.to(ring, {
        scale: interactive ? 2 : 1,
        borderColor: interactive ? 'rgba(102, 217, 255, 0.9)' : 'rgba(0, 229, 160, 0.8)',
        duration: 0.3,
      });
    };

    const onLeaveWindow = () => {
      // Pointer left the window: restore native cursor behavior gracefully.
      gsap.to([dot, ring], { autoAlpha: 0, duration: 0.2 });
      tracking = false;
      document.body.classList.remove('custom-cursor');
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    document.documentElement.addEventListener('mouseleave', onLeaveWindow);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      document.documentElement.removeEventListener('mouseleave', onLeaveWindow);
      document.body.classList.remove('custom-cursor');
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] h-2.5 w-2.5 rounded-full bg-neon-emerald shadow-neon-emerald"
      />
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] h-9 w-9 rounded-full border-2 border-neon-emerald/80"
      />
    </>
  );
}
