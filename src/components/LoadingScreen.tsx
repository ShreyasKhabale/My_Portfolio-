import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { profileConfig } from '../data/portfolioData';

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 380);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
          className="fixed inset-0 z-50 bg-[#06080C] flex flex-col items-center justify-center pointer-events-none no-print"
        >
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="text-center"
          >
            <p className="font-display text-lg font-semibold tracking-tight text-slate-100 mb-3">
              {profileConfig.shortName}
            </p>
            <div className="w-28 h-0.5 bg-white/[0.08] rounded-full overflow-hidden mx-auto">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full bg-cyan-400"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
