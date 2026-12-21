"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "/#about", label: "About me" },
  { href: "/works", label: "Works" },
  { href: "/#contact", label: "Contact me" },
];

export function Navbar() {
  const [docked, setDocked] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setDocked(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          docked ? "pointer-events-none -translate-y-6 opacity-0" : "opacity-100"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 md:px-8">
          <Link href="/" className="serif text-2xl italic tracking-tight">
            praveen
          </Link>
          <nav className="hidden items-center gap-7 text-sm text-neutral-700 md:flex">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-black">
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/resume"
              className="rounded-full bg-[var(--brand)] px-4 py-2 text-sm font-medium text-white shadow-[0_8px_20px_rgba(255,77,28,0.28)]"
            >
              Resume
            </Link>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full border border-black/10 md:hidden"
              aria-label="Open menu"
              onClick={() => setOpen((value) => !value)}
            >
              ☰
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-x-0 bottom-5 z-50 flex justify-center transition-all duration-500 ${
          docked ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-8 opacity-0"
        }`}
      >
        <div className="flex items-center gap-3 rounded-full border border-white/50 bg-white/80 px-3 py-2 shadow-[0_10px_40px_rgba(0,0,0,0.12)] backdrop-blur-xl">
          <Link href="/" className="serif px-2 text-lg italic">
            praveen
          </Link>
          <Link
            href="/resume"
            className="rounded-full bg-[var(--brand)] px-4 py-2 text-sm font-medium text-white"
          >
            Resume
          </Link>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full bg-black text-white"
            aria-label="Open menu"
            onClick={() => setOpen((value) => !value)}
          >
            ⋮⋮
          </button>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-[60] bg-[#f6f4ef]/95 p-8 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <span className="serif text-2xl italic">praveen</span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu">
              Close
            </button>
          </div>
          <div className="mt-16 flex flex-col gap-6 text-3xl">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
            <Link
              href="/resume"
              onClick={() => setOpen(false)}
              className="text-[var(--brand)]"
            >
              Resume
            </Link>
          </div>
        </div>
      ) : null}
    </>
  );
}
