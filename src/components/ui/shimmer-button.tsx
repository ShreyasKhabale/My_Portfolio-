import { forwardRef, type ComponentPropsWithoutRef, type CSSProperties, type ReactNode } from 'react';
import { cn } from '../../lib/utils';

export interface ShimmerButtonProps extends ComponentPropsWithoutRef<'button'> {
  shimmerColor?: string;
  shimmerSize?: string;
  borderRadius?: string;
  shimmerDuration?: string;
  background?: string;
  className?: string;
  children?: ReactNode;
}

export const ShimmerButton = forwardRef<HTMLButtonElement, ShimmerButtonProps>(
  (
    {
      shimmerColor = '#22D3EE',
      shimmerSize = '0.08em',
      borderRadius = '0.5rem',
      shimmerDuration = '2.8s',
      background = 'linear-gradient(135deg, #0D1722 0%, #091018 100%)',
      className,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        style={
          {
            '--spread': '90deg',
            '--shimmer-color': shimmerColor,
            '--radius': borderRadius,
            '--speed': shimmerDuration,
            '--cut': shimmerSize,
            '--bg': background,
          } as CSSProperties
        }
        className={cn(
          'group relative z-0 inline-flex cursor-pointer items-center justify-center overflow-hidden whitespace-nowrap border border-cyan-400/35 px-5 py-3 text-sm font-semibold text-slate-100 [background:var(--bg)] [border-radius:var(--radius)]',
          'transform-gpu transition-transform duration-200 ease-out hover:border-cyan-300/70 active:translate-y-px',
          className
        )}
        {...props}
      >
        {/* Shimmer perimeter track */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden [container-type:size]"
        >
          <div className="absolute inset-0 h-full w-full animate-shimmer-slide [aspect-ratio:1]">
            <div className="absolute -inset-full w-auto rotate-0 animate-spin-around [background:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,var(--shimmer-color)_var(--spread),transparent_var(--spread))]" />
          </div>
        </div>

        {/* Inner backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute [background:var(--bg)] [border-radius:var(--radius)] [inset:var(--cut)]"
        />

        <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      </button>
    );
  }
);

ShimmerButton.displayName = 'ShimmerButton';
