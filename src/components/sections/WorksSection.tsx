"use client";

import { useMemo, useState } from "react";
import { graphicPosters } from "@/data/graphics";
import { categories, worksByCategory, workMedia, type Category } from "@/data/works";
import { VideoCard } from "@/components/ui/VideoCard";

export function WorksSection() {
  const [active, setActive] = useState<Category | "All">("All");

  const visibleCategories = useMemo(() => {
    if (active === "All") return categories;
    return categories.filter((category) => category === active);
  }, [active]);

  return (
    <section id="works" className="bg-[var(--bg)] px-6 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="serif text-5xl md:text-7xl">
          Work that <span className="italic">defines</span> brands.
        </h2>
        <p className="mt-4 max-w-xl text-neutral-600">
          Split by category: explainers, SaaS films, podcasts, documentaries, AI videos,
          reels, and graphic design.
        </p>

        <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
          <button
            type="button"
            onClick={() => setActive("All")}
            className={`shrink-0 rounded-full px-4 py-2 text-sm ${
              active === "All" ? "bg-[var(--brand)] text-white" : "bg-white text-neutral-700"
            }`}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm ${
                active === category ? "bg-[var(--brand)] text-white" : "bg-white text-neutral-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-14 space-y-20">
          {visibleCategories.map((category) => {
            const items = worksByCategory(category);
            const posters = category === "Graphic Designs" ? graphicPosters : [];
            const count = category === "Graphic Designs" ? posters.length : items.length;
            return (
              <section key={category} id={category.toLowerCase().replace(/\s+/g, "-")}>
                <div className="flex items-end justify-between gap-4">
                  <h3 className="serif text-4xl md:text-5xl">{category}</h3>
                  <p className="text-sm text-neutral-500">
                    {count} {count === 1 ? "work" : "works"}
                  </p>
                </div>
                {category === "Graphic Designs" ? (
                  <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {posters.map((poster) => (
                      <figure
                        key={poster.slug}
                        className="overflow-hidden rounded-[24px] bg-white shadow-[0_12px_30px_rgba(0,0,0,0.06)]"
                      >
                        <img
                          src={poster.src}
                          alt={poster.title}
                          className="aspect-square w-full object-cover"
                        />
                        <figcaption className="px-4 py-3 text-sm text-neutral-600">
                          {poster.title}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                ) : items.length === 0 ? (
                  <p className="mt-6 rounded-[24px] border border-dashed border-black/10 bg-white px-6 py-10 text-neutral-500">
                    New {category.toLowerCase()} will land here soon.
                  </p>
                ) : (
                  <div className="mt-8 grid gap-8 md:grid-cols-2">
                    {items.map((work) => {
                      const media = workMedia(work);
                      return (
                        <article key={work.slug}>
                          <VideoCard
                            src={media.src}
                            poster={media.poster}
                            title={work.title}
                            mutedDefault
                            className={`overflow-hidden rounded-[24px] ${
                              work.vertical ? "aspect-[9/16] max-h-[720px]" : "aspect-video"
                            }`}
                          />
                          <p className="mt-4 text-sm text-neutral-500">{work.category}</p>
                          <h4 className="mt-1 text-2xl">{work.title}</h4>
                          <p className="mt-2 text-neutral-600">{work.description}</p>
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
