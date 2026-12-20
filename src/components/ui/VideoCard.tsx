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

export function VideoCard({
  src,
  loopSrc,
  poster,
  title,
  className = "",
  mutedDefault = true,
  showUnmute = true,
  playFullOnClick = false,
}: VideoCardProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(mutedDefault);
  const [playingFull, setPlayingFull] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [playingFull]);

  const currentSrc = playingFull || !loopSrc ? src : loopSrc;

  return (
    <div className={`relative overflow-hidden bg-black ${className}`}>
      <video
        ref={ref}
        key={currentSrc}
        className="h-full w-full object-cover"
        src={currentSrc}
        poster={poster}
        muted={muted}
        loop={!playingFull}
        playsInline
        preload="metadata"
        aria-label={title}
        onClick={() => {
          if (playFullOnClick) setPlayingFull(true);
        }}
      />
      {showUnmute ? (
        <button
          type="button"
          className="absolute right-3 bottom-3 grid h-10 w-10 place-items-center rounded-full bg-black/70 text-white"
          aria-label={muted ? `Unmute ${title}` : `Mute ${title}`}
          onClick={() => setMuted((value) => !value)}
        >
          <MuteIcon muted={muted} />
        </button>
      ) : null}
    </div>
  );
}
