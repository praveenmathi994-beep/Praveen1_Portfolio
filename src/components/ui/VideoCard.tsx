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

export function VideoCard({
  src,
  loopSrc,
  poster,
  title,
  className = "",
  mutedDefault = true,
  showUnmute = true,
  playFullOnClick = false,
  audioOnScroll = false,
}: VideoCardProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(audioOnScroll ? false : mutedDefault);
  const [playingFull, setPlayingFull] = useState(false);
  const currentSrc = playingFull || !loopSrc ? src : loopSrc;

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const playSafe = () => {
      void video.play().catch(() => {
        video.muted = true;
        setMuted(true);
        void video.play().catch(() => undefined);
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) playSafe();
        else video.pause();
      },
      { threshold: 0.15 },
    );

    const syncMute = () => setMuted(video.muted);
    video.addEventListener("volumechange", syncMute);
    video.addEventListener("loadeddata", playSafe);
    observer.observe(video);
    playSafe();
    return () => {
      observer.disconnect();
      video.removeEventListener("volumechange", syncMute);
      video.removeEventListener("loadeddata", playSafe);
    };
  }, [playingFull, currentSrc]);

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
        autoPlay
        preload="metadata"
        aria-label={title}
        data-audio-video={audioOnScroll ? "" : undefined}
        onClick={() => {
          if (playFullOnClick) setPlayingFull(true);
        }}
      />
      {showUnmute ? (
        <button
          type="button"
          className="absolute right-3 bottom-3 grid h-10 w-10 place-items-center rounded-full bg-black/70 text-white"
          aria-label={muted ? `Unmute ${title}` : `Mute ${title}`}
          onClick={() => {
            const video = ref.current;
            if (!video) return;
            const nextMuted = !video.muted;
            video.muted = nextMuted;
            video.dataset.userMuted = nextMuted ? "true" : "false";
            setMuted(nextMuted);
            if (!nextMuted) void video.play().catch(() => undefined);
          }}
        >
          <MuteIcon muted={muted} />
        </button>
      ) : null}
    </div>
  );
}
