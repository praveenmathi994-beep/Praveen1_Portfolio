"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { featuredWorks, workMedia } from "@/data/works";
import { BlurHeading } from "@/components/ui/BlurHeading";
import { VideoCard } from "@/components/ui/VideoCard";

export function StandardCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = featuredWorks.length;

  const frames = useMemo(() => {
    const left = featuredWorks[(index - 1 + total) % total];
    const center = featuredWorks[index];
    const right = featuredWorks[(index + 1) % total];
    return { left, center, right };
  }, [index, total]);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setIndex((value) => (value + 1) % total);
    }, 2000);
    return () => window.clearInterval(id);
  }, [paused, total]);

  const go = (direction: number) => {
    setIndex((value) => (value + direction + total) % total);
    setPaused(true);
  };

  return (
    <section
      className="bg-[var(--bg)] px-4 py-24 md:px-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <BlurHeading className="text-5xl md:text-7xl">The Standard</BlurHeading>
            <p className="mt-4 max-w-xl text-neutral-600">
              A collection of selected work. Some built for today, some built to last.
            </p>
          </div>
          <Link
            href="/works"
            className="serif ml-auto inline-flex w-fit rounded-full bg-[var(--brand)] px-6 py-3 text-lg text-white shadow-[0_10px_24px_rgba(255,77,28,0.28)] md:mb-1"
          >
            View all works
          </Link>
        </div>

        <div className="relative mt-12">
          <button
            type="button"
            aria-label="Previous work"
            onClick={() => go(-1)}
            className="absolute top-1/2 left-0 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-[var(--brand)] text-white shadow-[0_10px_24px_rgba(255,77,28,0.28)] md:-left-2"
          >
            <Arrow dir="left" />
          </button>
          <button
            type="button"
            aria-label="Next work"
            onClick={() => go(1)}
            className="absolute top-1/2 right-0 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-[var(--brand)] text-white shadow-[0_10px_24px_rgba(255,77,28,0.28)] md:-right-2"
          >
            <Arrow dir="right" />
          </button>

          <div className="flex items-center justify-center gap-2 overflow-hidden px-8 md:gap-5 md:px-14">
            <Frame work={frames.left} size="left" />
            <Frame work={frames.center} size="center" />
            <Frame work={frames.right} size="right" />
          </div>
        </div>

        <div className="mt-6 text-center">
          <h3 className="text-2xl">{frames.center.title}</h3>
          <p className="mt-1 text-neutral-600">{frames.center.description}</p>
          <p className="mt-2 text-sm text-neutral-500">
            {index + 1} / {total}
          </p>
        </div>
      </div>
    </section>
  );
}

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d={dir === "left" ? "M15 5 8 12l7 7" : "M9 5l7 7-7 7"}
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Frame({
  work,
  size,
}: {
  work: (typeof featuredWorks)[number];
  size: "left" | "center" | "right";
}) {
  const media = workMedia(work);
  const sizeClass =
    size === "center"
      ? "z-10 w-[48%] scale-100 opacity-100 md:w-[48%]"
      : size === "right"
        ? "w-[26%] opacity-80 md:w-[24%] md:scale-[0.9]"
        : "w-[24%] opacity-70 md:w-[20%] md:scale-[0.78]";

  return (
    <div
      className={`shrink-0 overflow-hidden rounded-[22px] shadow-[0_18px_40px_rgba(0,0,0,0.12)] transition-all duration-500 ${sizeClass}`}
    >
      <VideoCard
        src={media.src}
        poster={media.poster}
        title={work.title}
        className="aspect-video w-full"
        audioOnScroll={size === "center"}
        showUnmute={size === "center"}
        mutedDefault={size !== "center"}
      />
    </div>
  );
}
