import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

export interface TubelightNavItem {
  label: string;
  href: string;
}

interface TubelightNavProps {
  items: TubelightNavItem[];
  activeHref: string;
  onItemClick: (href: string) => void;
  className?: string;
}

export function TubelightNav({
  items,
  activeHref,
  onItemClick,
  className,
}: TubelightNavProps) {
  return (
    <nav
      aria-label="Primary Navigation"
      className={cn(
        'hidden md:flex items-center gap-1 bg-white/[0.03] border border-white/[0.08] backdrop-blur-md p-1 rounded-full',
        className
      )}
    >
      {items.map((item) => {
        const isActive = activeHref === item.href;
        return (
          <a
            key={item.href}
            href={item.href}
            onClick={(e) => {
              e.preventDefault();
              onItemClick(item.href);
            }}
            className={cn(
              'relative px-4 py-1.5 text-sm font-medium rounded-full transition-colors whitespace-nowrap shrink-0',
              isActive ? 'text-cyan-300' : 'text-slate-400 hover:text-slate-100'
            )}
          >
            <span className="relative z-10">{item.label}</span>
            {isActive && (
              <motion.span
                layoutId="tubelight-lamp"
                transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-cyan-400/[0.08] border border-cyan-400/25 -z-0"
              >
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-7 h-0.5 bg-cyan-400 rounded-full">
                  <span className="absolute w-10 h-3 bg-cyan-400/30 rounded-full blur-sm -top-1 -left-1.5" />
                </span>
              </motion.span>
            )}
          </a>
        );
      })}
    </nav>
  );
}
