import type { HTMLProps, ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface AuroraBackgroundProps extends HTMLProps<HTMLDivElement> {
  children: ReactNode;
  showRadialGradient?: boolean;
}

export function AuroraBackground({
  className,
  children,
  showRadialGradient = true,
  ...props
}: AuroraBackgroundProps) {
  return (
    <div
      className={cn(
        'relative flex flex-col bg-gradient-to-b from-[#04060B] via-[#070B14] to-[#060911] text-slate-100 transition-colors',
        className
      )}
      {...props}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className={cn(
            `[--dark-gradient:repeating-linear-gradient(100deg,#04060B_0%,#04060B_7%,transparent_10%,transparent_12%,#04060B_16%)]
            [--aurora:repeating-linear-gradient(100deg,rgba(34,211,238,0.22)_10%,rgba(59,130,246,0.18)_16%,rgba(139,92,246,0.14)_22%,rgba(56,189,248,0.18)_27%,rgba(34,211,238,0.22)_32%)]
            [background-image:var(--dark-gradient),var(--aurora)]
            [background-size:300%,_200%]
            [background-position:50%_50%,50%_50%]
            filter blur-[20px]
            after:content-[''] after:absolute after:inset-0
            after:[background-image:var(--dark-gradient),var(--aurora)]
            after:[background-size:200%,_100%]
            after:animate-aurora after:[background-attachment:fixed] after:mix-blend-screen
            pointer-events-none
            absolute -inset-[10px] opacity-45 will-change-transform`,
            showRadialGradient &&
              '[mask-image:radial-gradient(ellipse_at_75%_0%,black_15%,transparent_72%)]'
          )}
        />
      </div>
      {children}
    </div>
  );
}
