import React, { useState } from 'react';
import {
  ShieldAlert,
  ExternalLink,
  CloudDownload,
  CheckCircle2,
  Languages,
  Copy,
  Check,
  Globe,
  ListChecks,
} from 'lucide-react';
import { Language } from '../types';
import { OFFICIAL_MEDIAFIRE_URL } from '../utils/apkStorage';

interface InstallationGuideProps {
  showMainHeadingAsH1?: boolean;
  isLocked?: boolean;
}

export const InstallationGuide: React.FC<InstallationGuideProps> = ({
  showMainHeadingAsH1 = false,
  isLocked = false,
}) => {
  const [activeLang, setActiveLang] = useState<Language>('en');
  const [copiedLink, setCopiedLink] = useState(false);
  const HeadingTag = showMainHeadingAsH1 ? 'h1' : 'h2';

  const handleCopyLink = () => {
    if (isLocked) return;
    navigator.clipboard.writeText(OFFICIAL_MEDIAFIRE_URL);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const sevenSteps = [
    {
      num: '1',
      title: 'Open the official Naxal Blouse download website.',
      desc: 'Visit this official NAXALBLOUSE website in Google Chrome on your Android phone.',
    },
    {
      num: '2',
      title: 'Scroll down to the Download Naxal Blouse APK section.',
      desc: 'Locate the horizontal NAXALBLOUSE APK card showing NAXALBLOUSE-LATEST-7.apk (BUILD-DEBUG-RR4).',
    },
    {
      num: '3',
      title: 'Tap the Download App button.',
      desc: 'Tap Download App to open our official MediaFire download page and tap the blue Download button.',
    },
    {
      num: '4',
      title: 'Wait for the APK file to download.',
      desc: 'If Chrome asks for confirmation ("Download anyway"), allow it and wait until NAXALBLOUSE-LATEST-7.apk finishes downloading.',
    },
    {
      num: '5',
      title: 'Open the downloaded APK file.',
      desc: 'Tap Open from the notification bar, or go to Chrome menu (⋮) → Downloads and tap NAXALBLOUSE-LATEST-7.apk.',
    },
    {
      num: '6',
      title: "Follow Android's installation instructions.",
      desc: 'If prompted, allow Chrome to install apps from this source, then tap Install (or Update if an older version is installed).',
    },
    {
      num: '7',
      title: 'Once installation is complete, open Naxal Blouse.',
      desc: 'Tap Open after installation finishes to start browsing blouse designs, sarees, kurtis, kurtas, shirts, and jeans.',
    },
  ];

  const multilingualNotes: Record<
    Language,
    { langName: string; badge: string; summary: string; warning: string; quickMirrorText: string; openButton: string }
  > = {
    en: {
      langName: 'English',
      badge: 'Official Android APK Guide',
      summary:
        'Click the "Download App" button above to open the official MediaFire page for NAXALBLOUSE-LATEST-7.apk (BUILD-DEBUG-RR4). Tap the blue Download button on MediaFire, confirm in Chrome if asked, open the downloaded APK from Chrome Downloads (⋮), and tap Install.',
      warning:
        'Download NAXALBLOUSE-LATEST-7.apk only from this official website and its verified MediaFire link. Never install APK files from unknown third-party websites.',
      quickMirrorText: 'Official MediaFire Download Link',
      openButton: 'Open MediaFire Page',
    },
    hi: {
      langName: 'हिंदी',
      badge: 'आधिकारिक Android APK गाइड',
      summary:
        'ऊपर दिए गए "Download App" बटन पर टैप करें। आप NAXALBLOUSE-LATEST-7.apk (BUILD-DEBUG-RR4) के आधिकारिक MediaFire पेज पर पहुंच जाएंगे। वहां नीले Download बटन पर क्लिक करें, Chrome में अनुमति दें, और Downloads (⋮) से APK फ़ाइल खोलकर Install करें।',
      warning:
        'NAXALBLOUSE-LATEST-7.apk केवल इसी आधिकारिक वेबसाइट और इसके MediaFire लिंक से डाउनलोड करें। किसी अज्ञात वेबसाइट से फ़ाइल डाउनलोड न करें।',
      quickMirrorText: 'आधिकारिक MediaFire डाउनलोड लिंक',
      openButton: 'MediaFire लिंक खोलें',
    },
    bn: {
      langName: 'বাংলা',
      badge: 'অফিসিয়াল Android APK গাইড',
      summary:
        'উপরের "Download App" বাটনে ট্যাপ করুন। এটি আপনাকে NAXALBLOUSE-LATEST-7.apk (BUILD-DEBUG-RR4)-এর অফিসিয়াল MediaFire পেজে নিয়ে যাবে। সেখানে নীল Download বাটনে চাপুন, Chrome-এ অনুমতি দিন এবং Downloads (⋮) থেকে ফাইলটি খুলে Install করুন।',
      warning:
        'NAXALBLOUSE-LATEST-7.apk শুধুমাত্র এই অফিসিয়াল ওয়েবসাইট এবং এর MediaFire লিংক থেকেই ডাউনলোড করুন। কোনো অজানা ওয়েবসাইট থেকে ফাইল নেবেন না।',
      quickMirrorText: 'অফিসিয়াল MediaFire ডাউনলোড লিংক',
      openButton: 'MediaFire পেজ খুলুন',
    },
  };

  const current = multilingualNotes[activeLang];

  return (
    <section
      id="installation-guide"
      aria-labelledby="install-guide-heading"
      className="py-8 sm:py-12 px-4 scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="apple-glass rounded-3xl p-6 sm:p-8 border border-amber-500/25 shadow-xl relative overflow-hidden space-y-6">
          {/* Header & Language Switcher */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 text-xs font-mono font-medium border border-amber-500/20">
                <ListChecks className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{current.badge}</span>
              </div>
              <HeadingTag
                id="install-guide-heading"
                className="font-cinzel text-2xl sm:text-3xl font-bold gold-gradient-text"
              >
                Step-by-Step Download Guide
              </HeadingTag>
            </div>

            <div className="flex items-center p-1 rounded-xl bg-black/60 border border-white/10 text-xs">
              <span className="px-2 text-zinc-500 hidden sm:flex items-center gap-1 text-[11px]">
                <Languages className="w-3 h-3" aria-hidden="true" />
                <span>Lang:</span>
              </span>
              {(['en', 'hi', 'bn'] as Language[]).map((langKey) => (
                <button
                  key={langKey}
                  type="button"
                  onClick={() => setActiveLang(langKey)}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                    activeLang === langKey
                      ? 'bg-amber-400 text-black font-semibold shadow-sm'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {multilingualNotes[langKey].langName}
                </button>
              ))}
            </div>
          </div>

          {/* 7 Exact Simple Steps */}
          <ol className="space-y-3">
            {sevenSteps.map((step) => (
              <li
                key={step.num}
                className="apple-glass-card rounded-2xl p-4 sm:p-5 border border-white/10 hover:border-amber-400/35 transition-colors flex items-start gap-4"
              >
                <span className="w-8 h-8 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-sm font-bold font-mono flex items-center justify-center shrink-0">
                  {step.num}
                </span>
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-semibold text-zinc-100">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          {/* Multilingual Quick Note */}
          <div className="p-4 sm:p-5 rounded-2xl bg-amber-500/5 border border-amber-400/20 text-xs sm:text-sm text-zinc-200 leading-relaxed font-light flex items-start gap-3">
            <Globe className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
            <p>{current.summary}</p>
          </div>

          {/* MediaFire Direct Link Box */}
          <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
                <CloudDownload className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-semibold text-zinc-200">{current.quickMirrorText}</span>
                  <span className="px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono text-[10px]">
                    MediaFire Official
                  </span>
                </div>
                <p className="text-[11px] text-zinc-400 font-mono truncate max-w-md">
                  NAXALBLOUSE-LATEST-7.apk • BUILD-DEBUG-RR4
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <button
                type="button"
                disabled={isLocked}
                aria-disabled={isLocked}
                onClick={isLocked ? undefined : handleCopyLink}
                className={`px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-colors ${
                  isLocked
                    ? 'bg-zinc-900 text-zinc-500 border border-zinc-800 cursor-not-allowed'
                    : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200 cursor-pointer'
                }`}
                title={isLocked ? 'Available on 16 December 2026' : 'Copy MediaFire Link'}
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>

              {isLocked ? (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-400 border border-zinc-700 text-xs font-semibold flex items-center gap-1.5 cursor-not-allowed whitespace-nowrap"
                >
                  <span>Opens 16 Dec 2026</span>
                </button>
              ) : (
                <a
                  href={OFFICIAL_MEDIAFIRE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>{current.openButton}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Security Notice Warning */}
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-950/40 via-red-950/30 to-amber-950/40 border border-amber-500/40 text-xs sm:text-sm text-amber-100 flex items-start gap-3.5 shadow-inner">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-300 shrink-0 mt-0.5 border border-amber-500/30">
              <ShieldAlert className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <div className="font-bold text-amber-300 uppercase tracking-wide text-xs flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download Safety Information</span>
              </div>
              <p className="text-zinc-200 font-medium">{current.warning}</p>
              <div className="text-[11px] text-zinc-400 pt-1 font-mono">
                Official File: NAXALBLOUSE-LATEST-7.apk • Build: BUILD-DEBUG-RR4
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
