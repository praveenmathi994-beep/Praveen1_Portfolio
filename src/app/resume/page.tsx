import Link from "next/link";
import { categories } from "@/data/works";
import {
  contactEmail,
  contactPhone,
  contactPhoneHref,
  resumeFileName,
  resumeHref,
} from "@/lib/contact";

export default function ResumePage() {
  return (
    <main className="bg-[var(--bg)] pt-16">
      <section className="mx-auto max-w-3xl px-6 pb-20 md:px-10">
        <p className="text-sm tracking-[0.22em] text-[var(--brand)] uppercase">Resume</p>
        <h1 className="serif mt-4 text-5xl md:text-7xl">Praveen Raj M</h1>
        <p className="mt-3 text-xl text-neutral-700">
          Motion designer and video editor
        </p>
        <p className="mt-6 text-lg leading-relaxed text-neutral-700">
          A self-taught motion designer and video editor creating visually engaging
          content for brands and individuals.
        </p>
        <p className="serif mt-8 text-3xl italic text-[var(--brand)]">
          Design taught me form. Motion taught me strong storytelling.
        </p>

        <h2 className="mt-12 text-sm tracking-[0.18em] text-neutral-500 uppercase">
          What I make
        </h2>
        <ul className="mt-4 grid gap-2 text-lg md:grid-cols-2">
          {categories.map((category) => (
            <li key={category}>{category}</li>
          ))}
        </ul>

        <div className="mt-12 flex flex-wrap gap-3">
          <a
            href={resumeHref}
            download={resumeFileName}
            className="rounded-full bg-[var(--brand)] px-5 py-3 text-white"
          >
            Download resume
          </a>
          <a
            href={`mailto:${contactEmail}`}
            className="rounded-full border border-black/10 bg-white px-5 py-3"
          >
            {contactEmail}
          </a>
          <a href={contactPhoneHref} className="rounded-full border border-black/10 bg-white px-5 py-3">
            {contactPhone}
          </a>
          <Link href="/#works" className="rounded-full border border-black/10 bg-white px-5 py-3">
            View works
          </Link>
        </div>
      </section>
    </main>
  );
}
