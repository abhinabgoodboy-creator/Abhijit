import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Lock, CalendarClock } from 'lucide-react';
import { CountdownState } from '../utils/launchLock';
import { BrandLogo } from './BrandLogo';

interface OpeningSoonModalProps {
  countdown: CountdownState;
}

export const OpeningSoonModal: React.FC<OpeningSoonModalProps> = ({ countdown }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!countdown.isLocked) return;

    containerRef.current?.focus();

    const preventEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    window.addEventListener('keydown', preventEscape, true);
    return () => window.removeEventListener('keydown', preventEscape, true);
  }, [countdown.isLocked]);

  if (!countdown.isLocked) {
    return null;
  }

  const pad = (val: number) => String(val).padStart(2, '0');

  const timeUnits = [
    { label: 'Days', value: pad(countdown.days) },
    { label: 'Hours', value: pad(countdown.hours) },
    { label: 'Minutes', value: pad(countdown.minutes) },
    { label: 'Seconds', value: pad(countdown.seconds) },
  ];

  return (
    <motion.div
      id="opening-soon-lock-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="opening-soon-badge"
      aria-describedby="opening-soon-description"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl overscroll-none touch-none overflow-y-auto"
    >
      <motion.div
        ref={containerRef}
        tabIndex={-1}
        initial={{ opacity: 0, scale: 0.94, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-lg apple-glass-modal rounded-3xl p-6 sm:p-10 text-center border border-amber-500/40 shadow-2xl outline-none overflow-hidden my-auto"
      >
        {/* Ambient Gold Glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-44 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Top Badge: OPENING SOON */}
        <div className="relative z-10 flex flex-col items-center space-y-5">
          <div
            id="opening-soon-badge"
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/45 text-amber-300 text-xs sm:text-sm font-mono font-bold tracking-[0.2em] uppercase shadow-md"
          >
            <Lock className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
            <span>OPENING SOON</span>
          </div>

          {/* Official NAXALBLOUSE Logo */}
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl p-1 apple-glass border border-amber-400/45 shadow-xl overflow-hidden bg-black">
            <BrandLogo
              alt="NAXALBLOUSE Official Logo"
              size="sm"
              priority
              className="w-full h-full object-cover rounded-xl"
            />
          </div>

          {/* Brand Name & Message */}
          <div className="space-y-3">
            <h2 className="font-cinzel text-2xl sm:text-3xl font-black tracking-wider gold-gradient-text">
              NAXALBLOUSE
            </h2>
            <p
              id="opening-soon-description"
              className="text-sm sm:text-base text-zinc-200 leading-relaxed font-light max-w-md mx-auto"
            >
              This website and official Android app download will officially open on{' '}
              <strong className="text-amber-300 font-semibold">16 December 2026</strong>. Please come back then to explore NAXALBLOUSE and download the APK.
            </p>
          </div>

          {/* Live Ticking Countdown Timer */}
          <div
            aria-live="off"
            aria-label="Countdown to official launch on 16 December 2026"
            className="w-full grid grid-cols-4 gap-2.5 sm:gap-3.5 pt-2"
          >
            {timeUnits.map((unit) => (
              <div
                key={unit.label}
                className="apple-glass-card rounded-2xl py-3.5 px-2 sm:py-4 sm:px-3 border border-amber-500/30 flex flex-col items-center justify-center"
              >
                <span className="font-cinzel text-2xl sm:text-4xl font-bold gold-gradient-text tabular-nums leading-none">
                  {unit.value}
                </span>
                <span className="mt-2 text-[10px] sm:text-xs font-mono uppercase tracking-widest text-zinc-400">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          {/* Launch Timestamp Notice */}
          <div className="w-full pt-3 border-t border-white/10 flex items-center justify-center gap-2 text-xs text-zinc-400">
            <CalendarClock className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
            <span>Official Launch: 16 December 2026 at 00:00:00 IST • Unlocks automatically</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
