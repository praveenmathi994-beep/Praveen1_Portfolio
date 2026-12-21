"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function reelIsVisible(video: HTMLVideoElement) {
  const parent = video.parentElement;
  if (!parent) return false;
  if (Number(getComputedStyle(parent).opacity) < 0.35) return false;
  const rect = video.getBoundingClientRect();
  const visible =
    Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
  return visible > 80;
}

export function ScrollAudio() {
  const pathname = usePathname();

  useEffect(() => {
    const videos = () =>
      Array.from(document.querySelectorAll<HTMLVideoElement>("video[data-audio-video]"));

    const sync = () => {
      for (const video of videos()) {
        const visible = reelIsVisible(video);
        const userMuted = video.dataset.userMuted === "true";

        if (!visible) {
          video.muted = true;
          continue;
        }

        video.volume = 1;
        video.muted = userMuted;
        void video.play().catch(() => {
          video.muted = true;
          void video.play().catch(() => undefined);
        });
      }
    };

    sync();
    window.addEventListener("pointerdown", sync);
    window.addEventListener("keydown", sync);
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("wheel", sync, { passive: true });
    window.addEventListener("touchmove", sync, { passive: true });
    window.addEventListener("resize", sync);
    const id = window.setInterval(sync, 180);

    return () => {
      window.removeEventListener("pointerdown", sync);
      window.removeEventListener("keydown", sync);
      window.removeEventListener("scroll", sync);
      window.removeEventListener("wheel", sync);
      window.removeEventListener("touchmove", sync);
      window.removeEventListener("resize", sync);
      window.clearInterval(id);
    };
  }, [pathname]);

  return null;
}
