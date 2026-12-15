import { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

// Content is visible by default (no scroll-gated opacity) so nothing appears
// blank on browsers where IntersectionObserver callbacks are delayed.
export function Reveal({ children, className = '' }: RevealProps) {
  return <div className={className}>{children}</div>;
}
