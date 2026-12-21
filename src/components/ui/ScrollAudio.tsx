"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function visibleScore(video: HTMLVideoElement) {
  const rect = video.getBoundingClientRect();
  if (rect.height < 8 || rect.width < 8) return 0;
  const style = window.getComputedStyle(video);
  if (style.visibility === "hidden" || Number(style.opacity) < 0.15) return 0;
  const parent = video.parentElement;
  if (parent) {
    const parentStyle = window.getComputedStyle(parent);
    if (Number(parentStyle.opacity) < 0.15) return 0;
  }
  const visible =
    Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
  return Math.max(0, visible) / Math.min(rect.height, window.innerHeight);
}

export function ScrollAudio() {
  const pathname = usePathname();

  useEffect(() => {
    let unlocked = false;
    let audioBlocked = false;

    const videos = () =>
      Array.from(document.querySelectorAll<HTMLVideoElement>("video[data-audio-video]"));

    const playShowreel = (video: HTMLVideoElement) => {
      if (video.dataset.userMuted === "true") {
        video.muted = true;
        if (video.paused) void video.play().catch(() => undefined);
        return;
      }

      const allowAudio = unlocked || !audioBlocked;
      video.muted = !allowAudio;
      void video.play().catch(() => {
        audioBlocked = true;
        video.muted = true;
        void video.play().catch(() => undefined);
      });
    };

    const sync = () => {
      const list = videos();
      let best: HTMLVideoElement | null = null;
      let bestScore = 0.42;

      for (const video of list) {
        const score = visibleScore(video);
        if (score > bestScore) {
          bestScore = score;
          best = video;
        }
      }

      for (const video of list) {
        if (video !== best) {
          video.muted = true;
          continue;
        }
        playShowreel(video);
      }
    };

    const unlock = () => {
      unlocked = true;
      audioBlocked = false;
      sync();
    };

    sync();
    window.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", unlock);
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    const id = window.setInterval(sync, 220);

    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      window.clearInterval(id);
    };
  }, [pathname]);

  return null;
}
