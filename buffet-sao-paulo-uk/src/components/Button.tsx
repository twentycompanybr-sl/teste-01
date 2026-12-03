import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from './Icons';

type Variant = 'accent' | 'ink' | 'outline-light' | 'outline-dark';

const variants: Record<Variant, string> = {
  accent: 'bg-accent text-offwhite hover:bg-accent-dark border border-accent hover:border-accent-dark',
  ink: 'bg-ink text-offwhite hover:bg-ink-deep border border-ink hover:border-ink-deep',
  'outline-light': 'border border-offwhite/50 text-offwhite hover:bg-offwhite hover:text-ink hover:border-offwhite',
  'outline-dark': 'border border-ink/40 text-ink hover:bg-ink hover:text-offwhite hover:border-ink',
};

export const buttonClass = (variant: Variant = 'accent', extra = '') =>
  `group inline-flex min-h-[52px] items-center justify-center gap-3 px-7 py-4 text-[0.7rem] font-medium uppercase tracking-wide2 transition-all duration-500 ease-lux focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${variants[variant]} ${extra}`;

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
}

export function ButtonLink({ to, children, variant, className, arrow }: BaseProps & { to: string }) {
  return (
    <Link to={to} className={buttonClass(variant, className)}>
      {children}
      {arrow && <ArrowRight className="h-4 w-4 transition-transform duration-500 ease-lux group-hover:translate-x-1" />}
    </Link>
  );
}

export function ButtonAnchor({ href, children, variant, className, arrow }: BaseProps & { href: string }) {
  const external = /^https?:/.test(href);
  return (
    <a href={href} className={buttonClass(variant, className)} {...(external && { target: '_blank', rel: 'noopener noreferrer' })}>
      {children}
      {arrow && <ArrowRight className="h-4 w-4 transition-transform duration-500 ease-lux group-hover:translate-x-1" />}
    </a>
  );
}

/** Link textual com sublinhado animado. */
export function TextLink({ to, children, light = false, className = '' }: { to: string; children: ReactNode; light?: boolean; className?: string }) {
  return (
    <Link
      to={to}
      className={`group inline-flex items-center gap-3 py-2 text-[0.7rem] font-medium uppercase tracking-wide2 ${light ? 'text-offwhite' : 'text-ink'} ${className}`}
    >
      <span className="relative">
        {children}
        <span className="absolute -bottom-1 left-0 h-px w-full origin-left bg-accent transition-transform duration-500 ease-lux group-hover:scale-x-0" />
      </span>
      <ArrowRight className="h-4 w-4 text-accent transition-transform duration-500 ease-lux group-hover:translate-x-1" />
    </Link>
  );
}
