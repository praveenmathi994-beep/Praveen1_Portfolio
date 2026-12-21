"use client";

import { useEffect, useRef, useState } from "react";

type VideoCardProps = {
  src: string;
  loopSrc?: string;
  poster: string;
  title: string;
  className?: string;
  mutedDefault?: boolean;
  showUnmute?: boolean;
  playFullOnClick?: boolean;
  audioOnScroll?: boolean;
};

function MuteIcon({ muted }: { muted: boolean }) {
  return muted ? (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 10v4h3l4 3V7L7 10H4Z" fill="currentColor" />
      <path d="m16 10 4 4m0-4-4 4" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  ) : (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 10v4h3l4 3V7L7 10H4Z" fill="currentColor" />
      <path d="M16 9.5a4 4 0 0 1 0 5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M18.5 7a7 7 0 0 1 0 10" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M8 5.5v13l11-6.5L8 5.5Z" />
    </svg>
  );
}

export function VideoCard({
  src,
  loopSrc,
  poster,
  title,
  className = "",
  mutedDefault = false,
  showUnmute = true,
  playFullOnClick = false,
}: VideoCardProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(mutedDefault);
  const [playing, setPlaying] = useState(false);
  const [playingFull, setPlayingFull] = useState(false);
  const currentSrc = playingFull || !loopSrc ? src : loopSrc;

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const syncPlaying = () => setPlaying(!video.paused);
    const syncMute = () => setMuted(video.muted);
    video.addEventListener("play", syncPlaying);
    video.addEventListener("pause", syncPlaying);
    video.addEventListener("volumechange", syncMute);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
      },
      { threshold: 0.15 },
    );
    observer.observe(video);

    return () => {
      observer.disconnect();
      video.removeEventListener("play", syncPlaying);
      video.removeEventListener("pause", syncPlaying);
      video.removeEventListener("volumechange", syncMute);
    };
  }, [currentSrc]);

  const startPlayback = () => {
    const video = ref.current;
    if (!video) return;
    if (playFullOnClick) setPlayingFull(true);
    video.dataset.userPlayed = "true";
    const userMuted = video.dataset.userMuted === "true";
    video.muted = userMuted;
    setMuted(userMuted);
    void video.play().catch(() => {
      video.muted = true;
      setMuted(true);
      void video.play().catch(() => undefined);
    });
  };

  return (
    <div className={`relative overflow-hidden bg-black ${className}`}>
      <video
        ref={ref}
        key={currentSrc}
        className="h-full w-full object-cover"
        src={currentSrc}
        poster={poster}
        muted={muted}
        loop
        playsInline
        preload="metadata"
        aria-label={title}
        data-click-play=""
        onClick={() => {
          const video = ref.current;
          if (!video || video.paused) return;
          video.pause();
        }}
      />
      {!playing ? (
        <button
          type="button"
          className="absolute inset-0 grid place-items-center bg-black/20"
          aria-label={`Play ${title}`}
          onClick={startPlayback}
        >
          <span className="grid h-16 w-16 place-items-center rounded-full bg-white text-black shadow-[0_10px_30px_rgba(0,0,0,0.28)]">
            <PlayIcon />
          </span>
        </button>
      ) : null}
      {showUnmute && playing ? (
        <button
          type="button"
          className="absolute right-3 bottom-3 grid h-10 w-10 place-items-center rounded-full bg-black/70 text-white"
          aria-label={muted ? `Unmute ${title}` : `Mute ${title}`}
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            const video = ref.current;
            if (!video) return;
            const nextMuted = !video.muted;
            video.muted = nextMuted;
            video.dataset.userMuted = nextMuted ? "true" : "false";
            setMuted(nextMuted);
          }}
        >
          <MuteIcon muted={muted} />
        </button>
      ) : null}
    </div>
  );
}
