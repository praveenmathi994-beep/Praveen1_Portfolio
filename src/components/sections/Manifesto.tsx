"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const quotes = section.querySelectorAll<HTMLElement>("[data-quote]");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        quotes,
        { y: 36, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.16,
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
    <section id="about" ref={root} className="bg-[var(--bg)] px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-sm tracking-[0.22em] text-[var(--brand)] uppercase">About me</p>
        <blockquote
          data-quote
          className="serif mt-8 text-[clamp(2.2rem,6vw,4.8rem)] leading-[1.05] tracking-tight text-black"
        >
          Design taught me form.
          <span className="mt-2 block italic text-[var(--brand)]">
            Motion taught me strong storytelling
          </span>
        </blockquote>
        <p
          data-quote
          className="mx-auto mt-10 max-w-3xl text-xl leading-relaxed text-neutral-700 md:text-2xl"
        >
          A self-taught motion designer and video editor creating visually engaging
          content for brands and individuals.
        </p>
      </div>
    </section>
  );
}
