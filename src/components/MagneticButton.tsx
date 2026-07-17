import type { ReactNode } from 'react';
import { useMagnetic } from '../hooks/useMagnetic';

interface MagneticButtonProps {
  href: string;
  children: ReactNode;
  variant?: 'emerald' | 'aqua' | 'ghost';
  external?: boolean;
  className?: string;
}

const variantClasses: Record<NonNullable<MagneticButtonProps['variant']>, string> = {
  emerald: 'border-neon-emerald/50 text-neon-emerald hover:bg-neon-emerald hover:text-black hover:shadow-neon-emerald',
  aqua:
    'border-neon-aqua/50 text-neon-aqua hover:bg-neon-aqua hover:text-black hover:shadow-neon-aqua',
  ghost: 'border-edge text-white hover:border-white/60',
};

/** Primary action button with magnetic hover pull and neon fill on hover. */
export default function MagneticButton({
  href,
  children,
  variant = 'emerald',
  external = false,
  className = '',
}: MagneticButtonProps) {
  const { ref, onMouseMove, onMouseLeave } = useMagnetic<HTMLAnchorElement>(0.3);

  return (
    <a
      ref={ref}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`inline-flex items-center gap-3 rounded-full border px-7 py-3.5 font-display text-sm font-semibold uppercase tracking-widest transition-colors duration-300 ${variantClasses[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
