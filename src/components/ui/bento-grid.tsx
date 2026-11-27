import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';
import { GlowingEffect } from './glowing-effect';

export function BentoGrid({
  className,
  children,
}: {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn('grid grid-cols-1 lg:grid-cols-2 gap-6', className)}>
      {children}
    </div>
  );
}

export function BentoGridItem({
  className,
  children,
  delay = 0,
}: {
  className?: string;
  children: ReactNode;
  delay?: number;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'group relative rounded-2xl bg-[#0B0F16] border border-white/[0.08] hover:border-cyan-400/35 transition-colors',
        className
      )}
    >
      <GlowingEffect proximity={64} inactiveZone={0.45} spread={32} borderWidth={1} />
      <div className="relative z-10 h-full overflow-hidden rounded-[inherit] flex flex-col">
        {children}
      </div>
    </motion.article>
  );
}
