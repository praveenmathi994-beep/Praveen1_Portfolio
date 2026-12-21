"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function reelVideo() {
  return document.querySelector<HTMLVideoElement>("video[data-reel-video]");
}

function reelBox(video: HTMLVideoElement) {
  return video.closest<HTMLElement>("[data-reel]");
}

function reelInFocus(video: HTMLVideoElement) {
  const box = reelBox(video);
  if (!box) return false;
  if (Number(getComputedStyle(box).opacity) < 0.35) return false;

  const rect = box.getBoundingClientRect();
  const visibleH = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
  const visibleW = Math.min(rect.right, window.innerWidth) - Math.max(rect.left, 0);
  return visibleH > window.innerHeight * 0.28 && visibleW > window.innerWidth * 0.35;
}

function syncReelAudio(fromGesture: boolean) {
  const video = reelVideo();
  if (!video) return;

  const inFocus = reelInFocus(video);
  const userMuted = video.dataset.userMuted === "true";

  if (!inFocus) {
    video.muted = true;
    return;
  }

  if (video.paused) {
    video.muted = true;
    void video.play().catch(() => undefined);
  }

  if (!fromGesture || userMuted) return;

  video.volume = 1;
  video.muted = false;
  if (video.paused) {
    void video.play().catch(() => {
      video.muted = true;
      void video.play().catch(() => undefined);
    });
  }
}

export function ScrollAudio() {
  const pathname = usePathname();

  useEffect(() => {
    const onGesture = () => syncReelAudio(true);
    const onScroll = () => syncReelAudio(true);
    const onPassiveCheck = () => syncReelAudio(false);

    syncReelAudio(false);

    window.addEventListener("wheel", onGesture, { passive: true, capture: true });
    window.addEventListener("touchstart", onGesture, { passive: true, capture: true });
    window.addEventListener("touchmove", onGesture, { passive: true, capture: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onPassiveCheck);

    const video = reelVideo();
    const box = video ? reelBox(video) : null;
    const observer = box
      ? new IntersectionObserver(() => onPassiveCheck(), { threshold: [0, 0.25, 0.5, 0.75, 1] })
      : null;
    if (box && observer) observer.observe(box);

    return () => {
      window.removeEventListener("wheel", onGesture, true);
      window.removeEventListener("touchstart", onGesture, true);
      window.removeEventListener("touchmove", onGesture, true);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onPassiveCheck);
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}
