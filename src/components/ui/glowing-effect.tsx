import { memo, useCallback, useEffect, useRef, type CSSProperties } from 'react';
import { cn } from '../../lib/utils';

export interface GlowingEffectProps {
  blur?: number;
  inactiveZone?: number;
  proximity?: number;
  spread?: number;
  variant?: 'cyan' | 'white';
  glow?: boolean;
  className?: string;
  disabled?: boolean;
  borderWidth?: number;
}

export const GlowingEffect = memo(
  ({
    blur = 0,
    inactiveZone = 0.7,
    proximity = 48,
    spread = 28,
    variant = 'cyan',
    glow = false,
    className,
    borderWidth = 1,
    disabled = false,
  }: GlowingEffectProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const animationFrameRef = useRef<number | null>(null);

    const handleMove = useCallback(
      (mouseX: number, mouseY: number) => {
        if (!containerRef.current || disabled) return;
        const element = containerRef.current;
        const { left, top, width, height } = element.getBoundingClientRect();

        const isNear =
          mouseX > left - proximity &&
          mouseX < left + width + proximity &&
          mouseY > top - proximity &&
          mouseY < top + height + proximity;

        if (!isNear) {
          element.style.setProperty('--active', '0');
          return;
        }

        const centerX = left + width / 2;
        const centerY = top + height / 2;
        const distanceFromCenter = Math.hypot(mouseX - centerX, mouseY - centerY);
        const inactiveRadius = 0.5 * Math.min(width, height) * inactiveZone;

        if (distanceFromCenter < inactiveRadius) {
          element.style.setProperty('--active', '0');
          return;
        }

        const angle = (Math.atan2(mouseY - centerY, mouseX - centerX) * 180) / Math.PI + 90;
        element.style.setProperty('--active', '1');
        element.style.setProperty('--start', String(angle));
        element.style.setProperty('--x', `${mouseX - left}px`);
        element.style.setProperty('--y', `${mouseY - top}px`);
      },
      [disabled, inactiveZone, proximity]
    );

    useEffect(() => {
      if (disabled) return;

      const onPointerMove = (e: PointerEvent) => {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
        animationFrameRef.current = requestAnimationFrame(() => {
          handleMove(e.clientX, e.clientY);
        });
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      return () => {
        window.removeEventListener('pointermove', onPointerMove);
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
      };
    }, [handleMove, disabled]);

    return (
      <div
        ref={containerRef}
        aria-hidden="true"
        style={
          {
            '--blur': `${blur}px`,
            '--spread': spread,
            '--start': '0',
            '--active': glow ? '1' : '0',
            '--border-width': `${borderWidth}px`,
            '--gradient':
              variant === 'white'
                ? 'radial-gradient(circle, #ffffff 10%, rgba(255,255,255,0) 20%), repeating-conic-gradient(from calc(var(--start) * 1deg) at 50% 50%, #ffffff 0%, #94a3b8 25%, #ffffff 50%)'
                : 'radial-gradient(circle at var(--x, 50%) var(--y, 50%), rgba(34,211,238,0.85) 0%, rgba(56,189,248,0.45) 30%, rgba(34,211,238,0) 65%)',
          } as CSSProperties
        }
        className={cn(
          'pointer-events-none absolute inset-0 rounded-[inherit] opacity-[var(--active)] transition-opacity duration-300',
          blur > 0 && 'blur-[var(--blur)]',
          disabled && 'hidden',
          className
        )}
      >
        <div
          className="absolute inset-0 rounded-[inherit]"
          style={{
            padding: 'var(--border-width)',
            background: 'var(--gradient)',
            WebkitMask:
              'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />
      </div>
    );
  }
);

GlowingEffect.displayName = 'GlowingEffect';
