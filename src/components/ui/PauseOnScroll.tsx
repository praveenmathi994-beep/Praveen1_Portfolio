"use client";

import { useEffect } from "react";

export function PauseOnScroll() {
  useEffect(() => {
    let idleId = 0;

    const pauseAll = () => {
      document.querySelectorAll("video").forEach((video) => {
        if (video.hasAttribute("data-reel-video")) return;
        if (!video.paused) video.pause();
      });
    };

    const resumeIdleHero = () => {
      const hero = document.querySelector("section.grain");
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const heroVisible = rect.bottom > 80 && rect.top < window.innerHeight - 80;
      if (!heroVisible) return;

      hero.querySelectorAll<HTMLVideoElement>("[data-hero-loop]").forEach((loop) => {
        void loop.play().catch(() => undefined);
      });

      const reel = hero.querySelector<HTMLVideoElement>("[data-reel-video]");
      const reelBox = reel?.parentElement;
      if (reel && reelBox && Number(getComputedStyle(reelBox).opacity) > 0.35) {
        reel.volume = 1;
        reel.muted = reel.dataset.userMuted === "true";
        void reel.play().catch(() => {
          reel.muted = true;
          void reel.play().catch(() => undefined);
        });
      }
    };

    const onScroll = () => {
      pauseAll();
      window.clearTimeout(idleId);
      idleId = window.setTimeout(resumeIdleHero, 220);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onScroll, { passive: true });
    window.addEventListener("touchmove", onScroll, { passive: true });

    return () => {
      window.clearTimeout(idleId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onScroll);
      window.removeEventListener("touchmove", onScroll);
    };
  }, []);

  return null;
}
