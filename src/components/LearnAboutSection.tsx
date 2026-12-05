import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, ArrowRight, Sparkles, Scissors, ShoppingBag, MessageCircle } from 'lucide-react';
import { RoutePath } from '../types';

interface LearnAboutSectionProps {
  onOpenAboutModal: () => void;
  onNavigate: (path: RoutePath) => void;
}

export const LearnAboutSection: React.FC<LearnAboutSectionProps> = ({
  onOpenAboutModal,
  onNavigate,
}) => {
  return (
    <section
      id="learn-about-naxal-blouse"
      aria-labelledby="learn-about-heading"
      className="py-5 sm:py-8 px-4 scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="apple-glass-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-amber-500/25 shadow-xl space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-amber-400 font-mono">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Official App Overview</span>
              </span>
              <h2
                id="learn-about-heading"
                className="font-cinzel text-2xl sm:text-3xl font-bold gold-gradient-text"
              >
                Learn About Naxal Blouse
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                id="learn-about-naxal-blouse-btn"
                type="button"
                onClick={onOpenAboutModal}
                className="px-5 py-2.5 rounded-xl border border-amber-400/45 bg-amber-400/15 hover:bg-amber-400/25 text-amber-200 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-all cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-amber-300" aria-hidden="true" />
                <span>Learn About App</span>
              </button>

              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/about');
                }}
                className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Full Details</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-light">
            <strong className="text-amber-200 font-medium">NAXALBLOUSE</strong> is a clothing-related Android
            application built around clothing designs, custom blouse stitching, and clothing delivery services in{' '}
            <strong className="text-zinc-100 font-medium">Naxalbari, West Bengal, India (PIN 734429)</strong>. Browse
            blouse designs, sarees, kurtis, kurtas, shirts, and jeans, inspect product details, and place orders directly
            via WhatsApp.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 flex items-center gap-3">
              <Scissors className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
              <span className="text-xs text-zinc-200">Blouse Designs &amp; Custom Stitching</span>
            </div>
            <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 flex items-center gap-3">
              <ShoppingBag className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
              <span className="text-xs text-zinc-200">Sarees, Kurtis, Kurtas, Shirts &amp; Jeans</span>
            </div>
            <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 flex items-center gap-3">
              <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
              <span className="text-xs text-zinc-200">Direct WhatsApp Ordering</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
