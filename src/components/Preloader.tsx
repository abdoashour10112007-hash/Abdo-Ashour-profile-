import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { getUiCopy } from '../i18n/uiCopy';

export function Preloader() {
  const { locale } = usePortfolio();
  const copy = getUiCopy(locale);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => setVisible(false), prefersReduced ? 120 : 520);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-50 text-slate-950 dark:bg-[#050914] dark:text-white"
          role="status"
          aria-label={copy.loader.label}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/30 bg-white shadow-lg dark:bg-[#0B1224] dark:shadow-blue-950/40">
              <span className="font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                AA
              </span>
            </div>
            <div className="h-0.5 w-28 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full bg-gradient-to-r from-blue-600 to-violet-600"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
