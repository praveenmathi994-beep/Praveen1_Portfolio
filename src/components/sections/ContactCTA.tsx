import { BlurHeading } from "@/components/ui/BlurHeading";
import { contactEmail, contactPhone, contactPhoneHref } from "@/lib/contact";

export function ContactCTA() {
  return (
    <section id="contact" className="bg-[var(--bg)] px-6 py-24 md:px-10">
      <div className="relative mx-auto flex min-h-[420px] max-w-6xl flex-col items-center justify-center overflow-hidden rounded-[36px] bg-[radial-gradient(circle_at_center,#ffb15a_0%,#ff6a2a_38%,#ff3b12_72%,#1a0906_100%)] px-8 py-16 text-center text-white">
        <p className="display text-sm tracking-[0.38em] text-white/90 uppercase">
          Let&apos;s work together
        </p>
        <BlurHeading className="display mt-4 text-6xl tracking-[0.04em] text-white uppercase md:text-8xl">
          Get in touch
        </BlurHeading>
        <a
          href={`mailto:${contactEmail}`}
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-medium tracking-[0.16em] text-black uppercase"
        >
          Get in touch
          <span className="grid h-7 w-7 place-items-center rounded-full bg-[var(--brand)] text-white">
            →
          </span>
        </a>
        <p className="mt-6 text-sm text-white/90">
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          <span className="mx-3">·</span>
          <a href={contactPhoneHref}>{contactPhone}</a>
        </p>
      </div>
    </section>
  );
}
