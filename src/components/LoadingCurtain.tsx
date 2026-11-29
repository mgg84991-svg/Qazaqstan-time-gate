import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface LoadingCurtainProps {
  onComplete: () => void;
}

export const LoadingCurtain: React.FC<LoadingCurtainProps> = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 1500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  const handleSkip = () => {
    setVisible(false);
    onComplete();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45 } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#060A14] text-[#F4EFE6] px-6"
          role="dialog"
          aria-label="Мұражай кіріспесі"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center max-w-md"
          >
            {/* Қошқар мүйіз қазақ ою-өрнегінің анимациясы */}
            <svg viewBox="0 0 180 120" className="w-40 h-28 mb-6" aria-hidden="true">
              <motion.path
                d="M90 16 C70 16, 62 34, 62 48 C62 66, 36 74, 24 58 C16 48, 22 34, 34 36 C44 38, 46 50, 38 54 M90 16 C110 16, 118 34, 118 48 C118 66, 144 74, 156 58 C164 48, 158 34, 146 36 C136 38, 134 50, 142 54 M90 16 L90 104 M62 84 C74 72, 106 72, 118 84"
                fill="none"
                stroke="#C9A45C"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, ease: 'easeInOut' }}
              />
            </svg>

            <p className="text-xs tracking-[0.3em] uppercase text-[#C9A45C] mb-3">
              ЦИФРЛЫҚ ТАРИХИ МҰРАЖАЙ
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-wide text-[#F4EFE6] mb-3">
              QAZAQSTAN — TIME GATE
            </h1>
            <p className="text-sm text-[#C7BFA9] mb-8">
              Қазақстан тарихының уақыт қақпасы ашылуда...
            </p>

            <button
              type="button"
              onClick={handleSkip}
              className="px-5 py-2 text-xs font-medium tracking-wider text-[#E2BE74] border border-[#C9A45C]/40 rounded-md hover:bg-[#C9A45C]/15 transition-colors cursor-pointer"
            >
              Бірден өту
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
