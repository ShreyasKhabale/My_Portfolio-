import type { CSSProperties } from 'react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

interface BorderBeamProps {
  className?: string;
  size?: number;
  duration?: number;
  delay?: number;
  colorFrom?: string;
  colorTo?: string;
  reverse?: boolean;
  borderWidth?: number;
}

export function BorderBeam({
  className,
  size = 110,
  duration = 8,
  delay = 0,
  colorFrom = '#22D3EE',
  colorTo = '#8B5CF6',
  reverse = false,
  borderWidth = 1.5,
}: BorderBeamProps) {
  return (
    <div
      aria-hidden="true"
      style={
        {
          '--size': size,
          '--border-width': borderWidth,
        } as CSSProperties
      }
      className={cn(
        'pointer-events-none absolute inset-0 rounded-[inherit] [border:calc(var(--border-width)*1px)_solid_transparent]',
        '![mask-clip:padding-box,border-box] ![mask-composite:intersect] [mask:linear-gradient(transparent,transparent),linear-gradient(#fff,#fff)]',
        className
      )}
    >
      <motion.div
        className="absolute aspect-square"
        style={{
          width: `${size}px`,
          offsetPath: `rect(0 auto auto 0 round ${size}px)`,
          background: `linear-gradient(135deg, ${colorFrom}, #3B82F6, ${colorTo}, transparent)`,
        }}
        initial={{ offsetDistance: reverse ? '100%' : '0%' }}
        animate={{
          offsetDistance: reverse ? ['100%', '0%'] : ['0%', '100%'],
        }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration,
          delay,
        }}
      />
    </div>
  );
}
