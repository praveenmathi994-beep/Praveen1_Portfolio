"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import {
  contactEmail,
  contactPhone,
  contactPhoneHref,
  resumeFileName,
  resumeHref,
} from "@/lib/contact";

export function Footer() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--bg)] px-6 py-16 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-4">
        <div>
          <p className="serif text-3xl italic">praveen</p>
          <p className="mt-3 text-sm text-neutral-500">Motion, edit, and visual stories.</p>
        </div>
        <div>
          <h2 className="text-sm font-medium">Services</h2>
          <ul className="mt-3 space-y-2 text-sm text-neutral-600">
            <li>
              <Link href="/#works">2D Explainers & SaaS</Link>
            </li>
            <li>
              <Link href="/#works">Podcasts & Reels</Link>
            </li>
            <li>
              <Link href="/#works">AI Creatives</Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-medium">Company</h2>
          <ul className="mt-3 space-y-2 text-sm text-neutral-600">
            <li>
              <Link href="/#about">About me</Link>
            </li>
            <li>
              <Link href="/#works">Works</Link>
            </li>
            <li>
              <Link href="/#contact">Contact me</Link>
            </li>
            <li>
              <a href={resumeHref} download={resumeFileName}>
                Resume
              </a>
            </li>
            <li>
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            </li>
            <li>
              <a href={contactPhoneHref}>{contactPhone}</a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-medium">Notes from the studio</h2>
          <p className="mt-3 text-sm text-neutral-500">Occasional emails. Never noise.</p>
          <form onSubmit={onSubmit} className="mt-4 flex gap-2">
            <input
              required
              type="email"
              name="email"
              placeholder="you@company.com"
              className="w-full rounded-full border border-black/10 bg-white px-4 py-2 text-sm"
            />
            <button type="submit" className="rounded-full bg-black px-4 py-2 text-sm text-white">
              {sent ? "Saved" : "Subscribe"}
            </button>
          </form>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-6xl text-sm text-neutral-400">© 2026 Praveen</p>
    </footer>
  );
}
