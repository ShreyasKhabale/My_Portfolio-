import type { CSSProperties, ElementType } from 'react';
import { cn } from '../../lib/utils';

export interface TextShimmerProps {
  children: string;
  as?: ElementType;
  className?: string;
  duration?: number;
  spread?: number;
}

export function TextShimmer({
  children,
  as: Component = 'span',
  className,
  duration = 2.6,
  spread = 2,
}: TextShimmerProps) {
  return (
    <Component
      className={cn(
        'relative inline-block bg-[length:250%_100%,auto] bg-clip-text text-transparent',
        '[background-position:0_0]',
        '[--base-color:#67E8F9] [--base-gradient-color:#FFFFFF]',
        'bg-[linear-gradient(90deg,var(--base-color)_0%,var(--base-gradient-color)_var(--spread),var(--base-color)_calc(var(--spread)*2))]',
        'animate-shimmer',
        className
      )}
      style={
        {
          '--spread': `${spread}em`,
          animationDuration: `${duration}s`,
        } as CSSProperties
      }
    >
      {children}
    </Component>
  );
}
