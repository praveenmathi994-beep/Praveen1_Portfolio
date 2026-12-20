"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const lines = [
  {
    kicker: "01  Motion",
    text: "I cut motion, stories, and social films for brands that need to be watched, remembered, and shared.",
  },
  {
    kicker: "02  Attention",
    text: "Every frame has to earn the next second, whether it is a 2D explainer, a podcast trailer, or a vertical reel.",
  },
  {
    kicker: "03  Craft",
    text: "Concept, edit, animation, and finish stay in one pass, so the work can move at the speed the feed demands.",
  },
];

export function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const cards = section.querySelectorAll<HTMLElement>("[data-line]");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 48, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "bottom 55%",
            scrub: true,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="bg-[var(--bg)] px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm tracking-[0.22em] text-neutral-500 uppercase">The brief</p>
        <h2 className="serif mt-4 max-w-3xl text-5xl leading-[0.95] md:text-7xl">
          Attention is the work.
          <span className="mt-2 block italic">Make every second count.</span>
        </h2>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {lines.map((line) => (
            <article
              key={line.kicker}
              data-line
              className="rounded-[28px] border border-black/6 bg-white p-7 shadow-[0_16px_40px_rgba(0,0,0,0.04)]"
            >
              <p className="text-xs tracking-[0.18em] text-[#d85a32] uppercase">{line.kicker}</p>
              <p className="serif mt-5 text-2xl leading-snug text-black md:text-[1.7rem]">
                {line.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
