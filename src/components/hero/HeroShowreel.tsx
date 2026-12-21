"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { heroThumbs } from "@/data/works";
import { resumeFileName, resumeHref } from "@/lib/contact";
import { mediaUrl } from "@/lib/media";

gsap.registerPlugin(ScrollTrigger);

const thumbLayout = [
  { top: "14%", left: "4%", rotate: -8, size: 92 },
  { top: "28%", left: "9%", rotate: 6, size: 78 },
  { top: "46%", left: "3%", rotate: -4, size: 86 },
  { top: "62%", left: "10%", rotate: 9, size: 74 },
  { top: "76%", left: "5%", rotate: -7, size: 80 },
  { top: "18%", left: "18%", rotate: 5, size: 70 },
  { top: "70%", left: "18%", rotate: -3, size: 68 },
  { top: "13%", right: "5%", rotate: 7, size: 88 },
  { top: "27%", right: "11%", rotate: -6, size: 76 },
  { top: "44%", right: "4%", rotate: 4, size: 90 },
  { top: "60%", right: "10%", rotate: -9, size: 72 },
  { top: "75%", right: "5%", rotate: 8, size: 82 },
  { top: "20%", right: "20%", rotate: -5, size: 66 },
  { top: "68%", right: "19%", rotate: 3, size: 70 },
];

const heroRoles = ["Motion", "Multi Media", "Graphics"];

const sparks = [
  { top: "22%", left: "28%" },
  { top: "38%", left: "22%" },
  { top: "58%", left: "30%" },
  { top: "24%", right: "28%" },
  { top: "48%", right: "24%" },
  { top: "66%", right: "30%" },
];

export function HeroShowreel() {
  const root = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [reelMuted, setReelMuted] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const id = window.setInterval(() => {
      setRoleIndex((value) => (value + 1) % heroRoles.length);
    }, 2000);

    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const section = root.current;
    if (!section) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const thumbs = section.querySelectorAll<HTMLElement>("[data-thumb]");
    const copy = section.querySelector<HTMLElement>("[data-hero-copy]");
    const bar = section.querySelector<HTMLElement>("[data-hero-bar]");
    const glow = section.querySelector<HTMLElement>("[data-glow]");
    const reel = section.querySelector<HTMLElement>("[data-reel]");
    const sparksEls = section.querySelectorAll<HTMLElement>("[data-spark]");
    const portrait = section.querySelector<HTMLElement>("[data-portrait]");
    const cue = section.querySelector<HTMLElement>("[data-scroll-cue]");
    const video = section.querySelector<HTMLVideoElement>("[data-reel-video]");

    const reelVisible = () =>
      Boolean(reel && Number(getComputedStyle(reel).opacity) > 0.35);

    const playReel = () => {
      if (!video) return;
      const userMuted = video.dataset.userMuted === "true";
      const shouldUnmute = reelVisible() && !userMuted;
      video.volume = 1;
      video.muted = !shouldUnmute;
      setReelMuted((current) => (current === video.muted ? current : video.muted));
      void video.play().catch(() => {
        video.muted = true;
        setReelMuted(true);
        void video.play().catch(() => undefined);
      });
    };

    const inset = () => (window.innerWidth < 768 ? 10 : 16);
    const fullWidth = () => document.documentElement.clientWidth - inset() * 2;
    const fullHeight = () => document.documentElement.clientHeight - inset() * 2;

    if (reduced) {
      gsap.set(reel, {
        width: fullWidth(),
        height: fullHeight(),
        borderRadius: 20,
        y: 0,
        autoAlpha: 1,
      });
      playReel();
      return;
    }

    const ctx = gsap.context(() => {
      const mobile = window.innerWidth < 768;
      gsap.set(reel, {
        width: mobile ? "78vw" : "46vw",
        height: mobile ? "44vw" : "26vw",
        borderRadius: 28,
        y: window.innerHeight * 0.9,
        autoAlpha: 0,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: mobile ? "+=180%" : "+=260%",
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
        },
      });

      tl.to(copy, { y: -80, opacity: 0, duration: 0.24 }, 0.1)
        .to(bar, { autoAlpha: 0, duration: 0.16 }, 0.08)
        .to(cue, { opacity: 0, duration: 0.16 }, 0.08)
        .to(portrait, { opacity: 0, duration: 0.22 }, 0.1)
        .to(sparksEls, { opacity: 0, duration: 0.2 }, 0.1)
        .to(
          thumbs,
          {
            x: (index) => (index < 7 ? -180 - index * 18 : 180 + index * 12),
            y: (index) => (index % 2 === 0 ? -90 : 110),
            opacity: 0,
            rotate: (index) => (index < 7 ? -18 : 18),
            duration: 0.28,
            stagger: 0.01,
          },
          0.1,
        )
        .to(glow, { opacity: 0.15, scale: 1.2, duration: 0.28 }, 0.16)
        .to(
          reel,
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.32,
            ease: "none",
          },
          0.06,
        )
        .to(
          reel,
          {
            width: () => fullWidth(),
            height: () => fullHeight(),
            borderRadius: 20,
            duration: 0.42,
            ease: "none",
          },
          0.4,
        )
        .to({}, { duration: 0.18 });

      thumbs.forEach((thumb, index) => {
        gsap.to(thumb, {
          y: index % 2 === 0 ? -10 : 12,
          duration: 2.4 + (index % 4) * 0.3,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });
      });

      const onMove = (event: MouseEvent) => {
        const x = (event.clientX / window.innerWidth - 0.5) * 16;
        const y = (event.clientY / window.innerHeight - 0.5) * 12;
        thumbs.forEach((thumb, index) => {
          gsap.to(thumb, {
            rotate: thumbLayout[index].rotate + x * 0.15,
            x: x * (index % 2 === 0 ? 0.6 : -0.4),
            y: y * 0.5,
            duration: 0.6,
            overwrite: "auto",
          });
        });
      };

      window.addEventListener("mousemove", onMove);
      window.addEventListener("scroll", playReel, { passive: true });
      window.addEventListener("wheel", playReel, { passive: true });
      window.addEventListener("touchmove", playReel, { passive: true });
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=20%",
        onEnter: playReel,
        onEnterBack: playReel,
        onUpdate: playReel,
      });

      const loops = section.querySelectorAll<HTMLVideoElement>("[data-hero-loop]");
      const loopObserver = new IntersectionObserver(
        ([entry]) => {
          loops.forEach((loop) => {
            if (entry.isIntersecting) void loop.play().catch(() => undefined);
            else loop.pause();
          });
          if (entry.isIntersecting) playReel();
          else video?.pause();
        },
        { threshold: 0.15 },
      );
      loopObserver.observe(section);

      const syncMute = () => {
        if (video) setReelMuted(video.muted);
      };
      video?.addEventListener("volumechange", syncMute);

      return () => {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("scroll", playReel);
        window.removeEventListener("wheel", playReel);
        window.removeEventListener("touchmove", playReel);
        loopObserver.disconnect();
        video?.removeEventListener("volumechange", syncMute);
      };
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative h-screen overflow-hidden bg-[var(--bg-hero)] grain">
      <img
        data-portrait
        src="/images/profile-cutout.png"
        alt=""
        className="pointer-events-none absolute top-1/2 left-1/2 z-[1] h-[78vh] w-auto max-w-none -translate-x-1/2 -translate-y-[42%] object-contain opacity-[0.18] mix-blend-multiply"
      />

      <div className="absolute inset-0 z-[2]">
        {heroThumbs.map((slug, index) => {
          const layout = thumbLayout[index];
          return (
            <div
              key={slug}
              data-thumb
              className={`absolute overflow-hidden rounded-xl shadow-[0_12px_30px_rgba(0,0,0,0.12)] ${
                index > 8 || index === 2 ? "hidden md:block" : ""
              }`}
              style={{
                top: layout.top,
                left: "left" in layout ? layout.left : undefined,
                right: "right" in layout ? layout.right : undefined,
                width: layout.size,
                height: layout.size,
                transform: `rotate(${layout.rotate}deg)`,
              }}
            >
              <video
                className="h-full w-full object-cover"
                src={mediaUrl("loops", slug)}
                poster={mediaUrl("posters", slug)}
                muted
                loop
                playsInline
                preload="metadata"
                data-hero-loop
              />
            </div>
          );
        })}

        {sparks.map((spark, index) => (
          <span
            key={index}
            data-spark
            className="absolute text-lg text-black/70"
            style={spark}
          >
            {index % 2 === 0 ? "✦" : "✧"}
          </span>
        ))}
      </div>

      <div
        data-hero-bar
        className="absolute inset-x-0 top-0 z-30 flex items-center justify-end px-5 py-5 md:px-8"
      >
        <a
          href={resumeHref}
          download={resumeFileName}
          className="rounded-full bg-[var(--brand)] px-4 py-2 text-sm font-medium text-white shadow-[0_8px_20px_rgba(255,77,28,0.28)]"
        >
          Resume
        </a>
      </div>

      <div
        data-hero-copy
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
      >
        <h1 className="serif text-[clamp(2rem,6.2vw,5.6rem)] leading-[0.9] tracking-tight text-black">
          hi, I&apos;m Praveen
        </h1>
        <p className="serif mt-1 text-[clamp(1.9rem,6.8vw,6.1rem)] italic leading-[0.9] text-black">
          <span className="relative inline-grid justify-items-center" aria-live="polite">
            <span className="invisible col-start-1 row-start-1">Multi Media</span>
            <span className="col-start-1 row-start-1">
              <AnimatePresence mode="wait">
                <motion.span
                  key={heroRoles[roleIndex]}
                  className="inline-block text-[#c46a4a]"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  {heroRoles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </span>
          <br />
          Designer
        </p>
      </div>

      <div
        data-scroll-cue
        className="absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-2 text-sm tracking-[0.22em] text-neutral-600 uppercase"
      >
        <span>Scroll down</span>
        <span className="scroll-cue text-lg text-[var(--brand)]">↓</span>
      </div>

      <div
        data-glow
        className="pointer-events-none absolute inset-x-0 bottom-[-10%] h-[55%] bg-[radial-gradient(ellipse_at_center,rgba(255,92,48,0.85)_0%,rgba(255,120,70,0.35)_38%,transparent_70%)]"
      />

      <div className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center">
        <div
          data-reel
          className="pointer-events-auto relative overflow-hidden rounded-[28px] bg-black opacity-0 shadow-[0_30px_80px_rgba(0,0,0,0.25)]"
        >
          <video
            data-reel-video
            data-audio-video
            className="h-full w-full object-cover"
            src={mediaUrl("full", "main-showreel-2026")}
            poster={mediaUrl("posters", "main-showreel-2026")}
            muted={reelMuted}
            loop
            playsInline
            autoPlay
            preload="auto"
          />
          <button
            type="button"
            className="absolute top-4 right-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-black/70 text-white"
            aria-label={reelMuted ? "Unmute showreel" : "Mute showreel"}
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              const button = event.currentTarget;
              const reelVideo = button.parentElement?.querySelector("video");
              if (!reelVideo) return;
              const nextMuted = !reelVideo.muted;
              reelVideo.muted = nextMuted;
              reelVideo.dataset.userMuted = nextMuted ? "true" : "false";
              setReelMuted(nextMuted);
              if (!nextMuted) void reelVideo.play().catch(() => undefined);
            }}
          >
            {reelMuted ? (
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
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
