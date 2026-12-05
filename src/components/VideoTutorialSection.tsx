import React, { useRef, useState } from 'react';
import { Play, Pause, Video, Volume2, VolumeX, Smartphone } from 'lucide-react';

const TUTORIAL_VIDEO_SRC =
  '/assets/aistudio/WhatsApp_Video_2026-12-05_at_10.50.20_PM_dac8af68.mp4';

export const VideoTutorialSection: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const togglePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <section
      id="video-tutorial-section"
      aria-labelledby="video-tutorial-heading"
      className="py-6 sm:py-10 px-4 scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto">
        <div className="apple-glass-card rounded-3xl p-6 sm:p-8 border border-amber-500/25 shadow-xl space-y-6">
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 text-xs font-mono font-medium border border-amber-500/20">
              <Video className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Official Step-by-Step Video Tutorial</span>
            </div>
            <h2
              id="video-tutorial-heading"
              className="font-cinzel text-2xl sm:text-3xl font-bold gold-gradient-text"
            >
              Learn How to Download by Video
            </h2>
            <p className="text-xs sm:text-sm text-zinc-300 max-w-xl mx-auto font-light">
              Watch this short screen recording directly on this page to see how to download and install the{' '}
              <strong className="text-amber-200 font-medium">NAXALBLOUSE</strong> APK on your Android phone.
            </p>
          </div>

          {/* Responsive Video Player Frame (Mobile & Desktop friendly) */}
          <div className="flex flex-col items-center gap-4">
            <div className="w-full max-w-[300px] sm:max-w-[340px] mx-auto rounded-3xl p-2 apple-glass border border-amber-400/35 shadow-2xl bg-black/90">
              <div className="relative w-full aspect-[392/850] max-h-[72vh] rounded-2xl overflow-hidden bg-black">
                <video
                  ref={videoRef}
                  src={TUTORIAL_VIDEO_SRC}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label="Learn How to Download NAXALBLOUSE APK by Video"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                  className="w-full h-full object-contain bg-black"
                >
                  Your browser does not support HTML5 video playback.
                </video>
              </div>
            </div>

            {/* Quick Play/Pause & Mute Controls */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                id="tutorial-video-play-pause-btn"
                type="button"
                onClick={togglePlayPause}
                className="gold-button px-5 py-2.5 rounded-xl text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4" aria-hidden="true" />
                    <span>Pause Video</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" aria-hidden="true" />
                    <span>Play Tutorial Video</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={toggleMute}
                className="px-4 py-2.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-zinc-200 text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                {isMuted ? (
                  <>
                    <VolumeX className="w-4 h-4 text-zinc-400" aria-hidden="true" />
                    <span>Unmute</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4 text-amber-300" aria-hidden="true" />
                    <span>Sound On</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-zinc-400">
              <Smartphone className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
              <span>Plays directly inside this webpage on mobile and desktop browsers.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
