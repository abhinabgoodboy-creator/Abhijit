import { useState, useEffect } from 'react';

export const OFFICIAL_LAUNCH_ISO = '2026-12-16T00:00:00+05:30';
export const OFFICIAL_LAUNCH_TIMESTAMP_MS = Date.parse(OFFICIAL_LAUNCH_ISO);

export interface CountdownState {
  isLocked: boolean;
  totalMs: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function isSiteLocked(nowMs: number = Date.now()): boolean {
  return nowMs < OFFICIAL_LAUNCH_TIMESTAMP_MS;
}

export function getCountdownState(nowMs: number = Date.now()): CountdownState {
  const diff = OFFICIAL_LAUNCH_TIMESTAMP_MS - nowMs;
  if (diff <= 0) {
    return {
      isLocked: false,
      totalMs: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    isLocked: true,
    totalMs: diff,
    days,
    hours,
    minutes,
    seconds,
  };
}

export function useLaunchCountdown(): CountdownState {
  const [countdown, setCountdown] = useState<CountdownState>(() => getCountdownState());

  useEffect(() => {
    if (!countdown.isLocked) {
      return;
    }

    const syncCountdown = () => {
      const next = getCountdownState();
      setCountdown((prev) => {
        if (
          prev.isLocked === next.isLocked &&
          prev.days === next.days &&
          prev.hours === next.hours &&
          prev.minutes === next.minutes &&
          prev.seconds === next.seconds
        ) {
          return prev;
        }
        return next;
      });
    };

    syncCountdown();
    const timer = window.setInterval(syncCountdown, 250);
    window.addEventListener('focus', syncCountdown);
    document.addEventListener('visibilitychange', syncCountdown);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', syncCountdown);
      document.removeEventListener('visibilitychange', syncCountdown);
    };
  }, [countdown.isLocked]);

  return countdown;
}
