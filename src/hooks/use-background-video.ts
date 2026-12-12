import { useEffect, useRef, useState } from 'react';

function playCoverVideo(video: HTMLVideoElement, source: string) {
  if (video.getAttribute('src') !== source) video.src = source;
  video.muted = true;
  void video.play().catch(() => {});
}

export function useBackgroundVideo(coverVideo: string) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const allowPlayback = useRef(true);
  const fallback = useRef<{ controller: AbortController; url?: string } | null>(null);
  const [source, setSource] = useState(coverVideo);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => () => {
    const attempt = fallback.current;
    if (!attempt) return;
    attempt.controller.abort();
    if (attempt.url) URL.revokeObjectURL(attempt.url);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || unavailable) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const syncPlayback = () => {
      if (visible && !document.hidden && !reducedMotion.matches && allowPlayback.current) {
        playCoverVideo(video, source);
      } else {
        video.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .15;
      syncPlayback();
    }, { threshold: .15 });
    observer.observe(video);
    reducedMotion.addEventListener('change', syncPlayback);
    document.addEventListener('visibilitychange', syncPlayback);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener('change', syncPlayback);
      document.removeEventListener('visibilitychange', syncPlayback);
      video.pause();
    };
  }, [source, unavailable]);

  async function recoverPlayback() {
    setPlaying(false);
    const previousAttempt = fallback.current;
    if (previousAttempt) {
      if (previousAttempt.url && previousAttempt.url === videoRef.current?.getAttribute('src')) setUnavailable(true);
      return;
    }

    // Safari can reject a video if the server ignores its byte-range request.
    const attempt: { controller: AbortController; url?: string } = { controller: new AbortController() };
    fallback.current = attempt;
    const { signal } = attempt.controller;
    try {
      const response = await fetch(coverVideo, { signal });
      if (!response.ok) throw new Error('Could not load the cover video');
      const file = await response.blob();
      if (signal.aborted) return;
      attempt.url = URL.createObjectURL(file);
      setSource(attempt.url);
    } catch {
      if (!signal.aborted) setUnavailable(true);
    }
  }

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    allowPlayback.current = video.paused;
    if (allowPlayback.current) playCoverVideo(video, source);
    else video.pause();
  }

  return {
    videoProps: {
      ref: videoRef,
      loop: true,
      muted: true,
      playsInline: true,
      preload: 'none' as const,
      onPlay: () => setPlaying(true),
      onPause: () => setPlaying(false),
      onError: recoverPlayback,
    },
    playing,
    unavailable,
    togglePlayback,
  };
}
