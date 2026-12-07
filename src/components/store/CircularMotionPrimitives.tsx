import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BrandLogo } from './BrandLogo';

/**
 * Circular ("Gol Gol") Radial Page Portal wrapper:
 * Expansively morphs each screen open from a central circle with spring scale & blur settle,
 * paired with a brief concentric liquid-glass ring ripple on enter.
 */
export const CircularPortalPage: React.FC<{
  pageKey: string;
  children: React.ReactNode;
}> = ({ pageKey, children }) => {
  return (
    <motion.div
      key={pageKey}
      initial={{
        opacity: 0,
        scale: 0.91,
        clipPath: 'circle(6% at 50% 38%)',
        filter: 'blur(6px)',
      }}
      animate={{
        opacity: 1,
        scale: 1,
        clipPath: 'circle(155% at 50% 38%)',
        filter: 'blur(0px)',
      }}
      exit={{
        opacity: 0,
        scale: 0.95,
        clipPath: 'circle(10% at 50% 38%)',
        filter: 'blur(4px)',
      }}
      transition={{
        duration: 0.52,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="relative will-change-transform"
    >
      {/* Expanding Concentric Liquid-Glass Shockwave Ring on Page Open */}
      <motion.span
        key={`ring-${pageKey}`}
        aria-hidden="true"
        initial={{ opacity: 0.55, scale: 0.35 }}
        animate={{ opacity: 0, scale: 2.15 }}
        transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none fixed left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full border border-white/30 dark:border-white/25 shadow-[0_0_48px_rgba(255,255,255,0.18)] -z-10"
      />
      {children}
    </motion.div>
  );
};

/**
 * Non-blocking Dashboard V22 Opening Concentric Portal (0.75s):
 * Mimics the 0:00 -> 0:01 circular emblem zoom-out into the pure black liquid-glass workspace.
 * Always pointer-events-none so user interaction is never blocked.
 */
export const CircularIntroSplash: React.FC = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => setVisible(false), reduced ? 10 : 780);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="v22-circular-intro"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.08 }}
          transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-2xl"
        >
          <div className="relative flex items-center justify-center">
            <motion.span
              initial={{ scale: 0.4, opacity: 0.7 }}
              animate={{ scale: 2.8, opacity: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="absolute w-36 h-36 rounded-full border border-white/30"
            />
            <motion.span
              initial={{ scale: 0.55, opacity: 0.85 }}
              animate={{ scale: 2.0, opacity: 0 }}
              transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="absolute w-28 h-28 rounded-full border border-white/40 shadow-[0_0_50px_rgba(255,255,255,0.22)]"
            />
            <motion.div
              initial={{ scale: 0.68, opacity: 0, rotate: -10 }}
              animate={{ scale: 1.04, opacity: 1, rotate: 0 }}
              exit={{ scale: 1.25, opacity: 0 }}
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="relative px-6 py-4 rounded-full bg-white/[0.06] border border-white/25 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_20px_60px_rgba(0,0,0,0.9)]"
            >
              <BrandLogo inverted size="md" />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
