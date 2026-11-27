import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { cn } from '../../lib/utils';

interface FlipWordsProps {
  words: readonly string[];
  duration?: number;
  className?: string;
}

export function FlipWords({
  words,
  duration = 2800,
  className,
}: FlipWordsProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, duration);
    return () => window.clearInterval(timer);
  }, [words.length, duration]);

  const currentWord = words[index];

  return (
    <span className="relative inline-flex overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={currentWord}
          initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className={cn('inline-block', className)}
        >
          {currentWord}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
