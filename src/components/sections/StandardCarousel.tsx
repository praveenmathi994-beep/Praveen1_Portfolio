"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { featuredWorks, workMedia } from "@/data/works";
import { BlurHeading } from "@/components/ui/BlurHeading";
import { VideoCard } from "@/components/ui/VideoCard";

export function StandardCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const work = featuredWorks[index];
  const media = workMedia(work);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setIndex((value) => (value + 1) % featuredWorks.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <section className="bg-[var(--bg)] px-6 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <BlurHeading className="text-5xl md:text-7xl">The Standard</BlurHeading>
        <p className="mt-4 max-w-xl text-neutral-600">
          A collection of selected work. Some built for today, some built to last.
        </p>
        <Link
          href="/works"
          className="mt-6 inline-flex rounded-full border border-black/10 bg-white px-4 py-2 text-sm"
        >
          View all work
        </Link>

        <div className="mt-10 overflow-hidden rounded-[28px]">
          <VideoCard
            src={media.src}
            poster={media.poster}
            title={work.title}
            className="aspect-video w-full"
          />
        </div>

        <div className="mt-5 flex items-end justify-between gap-4">
          <div>
            <h3 className="text-2xl">{work.title}</h3>
            <p className="mt-1 max-w-xl text-neutral-600">{work.description}</p>
            <p className="mt-2 text-sm text-neutral-500">{work.client}</p>
          </div>
          <p className="text-sm text-neutral-500">
            {index + 1} / {featuredWorks.length}
          </p>
        </div>

        <div className="mt-6 flex items-center gap-2">
          {featuredWorks.map((item, itemIndex) => (
            <button
              key={item.slug}
              type="button"
              aria-label={`Show ${item.title}`}
              onClick={() => {
                setIndex(itemIndex);
                setPaused(true);
              }}
              className={`h-1.5 flex-1 rounded-full ${
                itemIndex === index ? "bg-black" : "bg-black/15"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
