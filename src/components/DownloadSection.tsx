import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Download,
  HardDrive,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  Check,
  Smartphone,
  Info,
  AppWindow,
  Tag,
  Layers,
} from 'lucide-react';
import { ApkPackage, RoutePath } from '../types';
import { triggerApkDownload } from '../utils/apkStorage';
import { BrandLogo } from './BrandLogo';

interface DownloadSectionProps {
  activeApk: ApkPackage;
  onCardClick: () => void;
  onDirectDownload: () => void;
  onNavigate?: (path: RoutePath) => void;
  showMainHeadingAsH1?: boolean;
  isLocked?: boolean;
}

export const DownloadSection: React.FC<DownloadSectionProps> = ({
  activeApk,
  onCardClick,
  onDirectDownload,
  onNavigate,
  showMainHeadingAsH1 = false,
  isLocked = false,
}) => {
  const [downloadStarted, setDownloadStarted] = useState(false);

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isLocked) return;
    setDownloadStarted(true);
    triggerApkDownload(activeApk);
    onDirectDownload();
    setTimeout(() => setDownloadStarted(false), 4000);
  };

  const HeadingTag = showMainHeadingAsH1 ? 'h1' : 'h2';

  return (
    <section
      id="apk-download-section"
      aria-labelledby="download-naxalblouse-heading"
      className="py-6 sm:py-10 px-4 scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Section Header: Download Naxal Blouse APK */}
        <div className="text-center space-y-2">
          <span className="text-xs uppercase tracking-widest text-amber-400 font-mono">
            Official Android Application Package
          </span>
          <HeadingTag
            id="download-naxalblouse-heading"
            className="font-cinzel text-2xl sm:text-4xl font-bold gold-gradient-text"
          >
            Download Naxal Blouse APK
          </HeadingTag>
          <p className="text-xs sm:text-sm text-zinc-300 max-w-2xl mx-auto leading-relaxed">
            Tap <strong className="text-amber-200 font-medium">Download App</strong> below to download the latest official{' '}
            <strong className="text-amber-200 font-medium">NAXALBLOUSE</strong> Android APK ({activeApk.filename}) for blouse designs, sarees, kurtis, kurtas, shirts, jeans, and WhatsApp ordering in Naxalbari, West Bengal.
          </p>
        </div>

        {/* PRIMARY HORIZONTAL APK DOWNLOAD CARD */}
        <motion.div
          id="naxal-blouse-apk-card"
          whileHover={isLocked ? undefined : { scale: 1.015, y: -2 }}
          whileTap={isLocked ? undefined : { scale: 0.99 }}
          onClick={isLocked ? undefined : onCardClick}
          role={isLocked ? undefined : 'button'}
          tabIndex={isLocked ? -1 : 0}
          aria-disabled={isLocked || undefined}
          onKeyDown={
            isLocked
              ? undefined
              : (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onCardClick();
                  }
                }
          }
          aria-label="NAXALBLOUSE APK download card. Click to choose between learning about the app or downloading the APK."
          className={`relative group apple-glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-amber-500/30 transition-all shadow-2xl overflow-hidden ${
            isLocked ? 'cursor-not-allowed opacity-75' : 'hover:border-amber-400/60 cursor-pointer'
          }`}
        >
          <div className="absolute -right-20 -top-20 w-60 h-60 bg-amber-500/10 rounded-full blur-3xl group-hover:bg-amber-500/20 transition-all pointer-events-none" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-6 relative z-10">
            {/* Left Side: Logo + Info */}
            <div className="flex items-center gap-4 sm:gap-5 w-full sm:w-auto">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border border-amber-400/40 bg-black/80 shadow-md shrink-0 flex items-center justify-center p-0.5 group-hover:border-amber-400 transition-colors">
                <BrandLogo
                  alt="NAXALBLOUSE Official Android App Logo"
                  size="sm"
                  className="w-full h-full object-cover rounded-xl"
                />
                <div className="absolute -bottom-1 -right-1 bg-amber-500 text-black text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-tighter">
                  APK
                </div>
              </div>

              <div className="min-w-0 text-left flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-cinzel text-xl sm:text-2xl font-bold tracking-wide text-zinc-100 group-hover:text-amber-200 transition-colors">
                    {activeApk.name}
                  </h3>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-amber-400/20 text-amber-300 border border-amber-400/30">
                    {activeApk.version}
                  </span>
                </div>

                {/* APK filename */}
                <p className="text-xs sm:text-sm font-mono text-amber-300/90 tracking-wide mt-1 flex items-center gap-1.5 truncate">
                  <HardDrive className="w-3.5 h-3.5 text-zinc-400 shrink-0" aria-hidden="true" />
                  <span className="font-semibold underline decoration-amber-500/40">{activeApk.filename}</span>
                </p>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-[11px] text-zinc-300">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-emerald-400" aria-hidden="true" />
                    <span>Official Release</span>
                  </span>
                  <span aria-hidden="true">•</span>
                  <span className="flex items-center gap-1">
                    <Smartphone className="w-3 h-3 text-amber-400" aria-hidden="true" />
                    <span>Android 8.0–15</span>
                  </span>
                  {activeApk.isCustomUpload && (
                    <>
                      <span aria-hidden="true">•</span>
                      <span>{activeApk.fileSize}</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Right Side: Download App Button */}
            <div className="flex items-center gap-3 w-full sm:w-auto justify-end pt-2 sm:pt-0 border-t sm:border-t-0 border-white/5">
              <button
                id="apk-card-direct-download-btn"
                type="button"
                disabled={isLocked}
                aria-disabled={isLocked}
                onClick={isLocked ? undefined : handleDownload}
                className={`w-full sm:w-auto px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-lg transition-all whitespace-nowrap ${
                  isLocked
                    ? 'bg-zinc-800 text-zinc-400 border border-zinc-700 cursor-not-allowed'
                    : 'gold-button hover:shadow-amber-500/20 cursor-pointer'
                }`}
                title={
                  isLocked
                    ? 'APK download opens on 16 December 2026'
                    : `Download ${activeApk.filename} from official MediaFire link`
                }
              >
                {isLocked ? (
                  <>
                    <Download className="w-4 h-4 text-zinc-500" aria-hidden="true" />
                    <span>Opens 16 Dec 2026</span>
                  </>
                ) : downloadStarted ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-950 stroke-[3]" aria-hidden="true" />
                    <span>Opening MediaFire...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 text-zinc-950" aria-hidden="true" />
                    <span>Download App</span>
                  </>
                )}
              </button>

              <div className="hidden sm:flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-zinc-400 group-hover:text-amber-300 group-hover:bg-amber-400/10 transition-colors">
                <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between text-[11px] text-zinc-400 gap-2">
            <span className="flex items-center gap-1.5 text-amber-200/80">
              <Sparkles className="w-3 h-3 text-amber-400" aria-hidden="true" />
              <span>Click anywhere on card for quick choices (Learn about app / Download app)</span>
            </span>
            <span className="text-zinc-400">Official MediaFire Cloud Mirror • Google Chrome Ready</span>
          </div>
        </motion.div>

        {/* 3. Official App Information (Directly below APK download section) */}
        <div
          id="official-app-information"
          aria-labelledby="official-app-info-heading"
          className="apple-glass rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-amber-500/20 space-y-4"
        >
          <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
            <h3 id="official-app-info-heading" className="font-cinzel text-base sm:text-lg font-bold text-amber-200">
              Official App Information
            </h3>
            <span className="text-[11px] font-mono text-zinc-400">{activeApk.filename}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-1">
              <div className="text-zinc-400 uppercase font-mono text-[10px] flex items-center gap-1.5">
                <AppWindow className="w-3 h-3 text-amber-400" aria-hidden="true" />
                <span>Official App Name</span>
              </div>
              <div className="text-zinc-100 font-semibold text-sm">Naxal Blouse</div>
            </div>

            <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-1">
              <div className="text-zinc-400 uppercase font-mono text-[10px] flex items-center gap-1.5">
                <Tag className="w-3 h-3 text-amber-400" aria-hidden="true" />
                <span>App Version</span>
              </div>
              <div className="text-amber-300 font-mono font-semibold text-sm">{activeApk.version}</div>
            </div>

            <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-1">
              <div className="text-zinc-400 uppercase font-mono text-[10px] flex items-center gap-1.5">
                <Layers className="w-3 h-3 text-amber-400" aria-hidden="true" />
                <span>App Type</span>
              </div>
              <div className="text-zinc-100 font-medium text-sm">Official Android Application</div>
            </div>

            <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-1">
              <div className="text-zinc-400 uppercase font-mono text-[10px] flex items-center gap-1.5">
                <ShieldCheck className="w-3 h-3 text-emerald-400" aria-hidden="true" />
                <span>Download</span>
              </div>
              <div className="text-emerald-300 font-medium text-sm">Official APK Download</div>
            </div>
          </div>
        </div>

        {/* Helpful Internal Links */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-zinc-300">
          <a
            href="#video-tutorial-section"
            className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200 underline underline-offset-4"
          >
            <Info className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Watch how to download by video</span>
          </a>
          <a
            href="/install-guide"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate('/install-guide');
              }
            }}
            className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-amber-200 underline underline-offset-4"
          >
            <span>Open Step-by-Step Download Guide</span>
          </a>
        </div>
      </div>
    </section>
  );
};
