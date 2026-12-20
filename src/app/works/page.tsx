"use client";

import { useMemo, useState } from "react";
import { categories, works, workMedia, type Category } from "@/data/works";
import { VideoCard } from "@/components/ui/VideoCard";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Footer } from "@/components/sections/Footer";

export default function WorksPage() {
  const [active, setActive] = useState<Category>("Featured");

  const visible = useMemo(() => {
    if (active === "Featured") return works.filter((work) => work.featured);
    return works.filter((work) => work.category === active);
  }, [active]);

  return (
    <main className="bg-[var(--bg)] pt-28">
      <section className="mx-auto max-w-6xl px-6 md:px-10">
        <h1 className="serif text-5xl md:text-7xl">
          Work that <span className="italic">defines</span> brands.
        </h1>
        <p className="mt-4 max-w-xl text-neutral-600">
          Explainers, reels, podcast edits, and motion films with something to say.
        </p>

        <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm ${
                active === category ? "bg-black text-white" : "bg-white text-neutral-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {visible.map((work) => {
            const media = workMedia(work);
            return (
              <article key={work.slug}>
                <VideoCard
                  src={media.src}
                  poster={media.poster}
                  title={work.title}
                  className={`overflow-hidden rounded-[24px] ${
                    work.vertical ? "aspect-[9/16] max-h-[720px]" : "aspect-video"
                  }`}
                />
                <p className="mt-4 text-sm text-neutral-500">{work.category}</p>
                <h2 className="mt-1 text-2xl">{work.title}</h2>
                <p className="mt-2 text-neutral-600">{work.description}</p>
              </article>
            );
          })}
        </div>
      </section>
      <ContactCTA />
      <Footer />
    </main>
  );
}
