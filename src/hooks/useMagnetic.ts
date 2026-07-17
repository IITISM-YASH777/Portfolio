import { useCallback, useRef } from 'react';
import gsap from 'gsap';

interface MagneticHandlers<T extends HTMLElement> {
  ref: React.RefObject<T>;
  onMouseMove: (event: React.MouseEvent<T>) => void;
  onMouseLeave: () => void;
}

/**
 * Magnetic hover effect: the element is gently pulled toward the cursor
 * while hovered and springs back on leave. Strength is the max offset ratio.
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.35): MagneticHandlers<T> {
  const ref = useRef<T>(null);

  const onMouseMove = useCallback(
    (event: React.MouseEvent<T>) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = event.clientX - (rect.left + rect.width / 2);
      const y = event.clientY - (rect.top + rect.height / 2);
      gsap.to(el, {
        x: x * strength,
        y: y * strength,
        duration: 0.4,
        ease: 'power3.out',
      });
    },
    [strength],
  );

  const onMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    gsap.to(el, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: 'elastic.out(1, 0.4)',
    });
  }, []);

  return { ref, onMouseMove, onMouseLeave };
}
