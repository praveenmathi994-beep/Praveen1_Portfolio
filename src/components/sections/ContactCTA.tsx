import Image from "next/image";
import { BlurHeading } from "@/components/ui/BlurHeading";

export function ContactCTA() {
  return (
    <section id="contact" className="bg-[var(--bg)] px-6 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-10 rounded-[36px] bg-[var(--green)] px-8 py-14 text-white md:grid-cols-[1.2fr_0.8fr] md:px-14">
        <div>
          <BlurHeading className="text-5xl text-white md:text-7xl">
            Got a thing? Say Hi!
          </BlurHeading>
          <p className="mt-4 text-white/75">Twenty minutes, no deck.</p>
          <a
            href="mailto:hello@praveen.studio"
            className="mt-8 inline-flex rounded-full bg-[var(--mint)] px-5 py-3 text-[var(--green)]"
          >
            hello@praveen.studio
          </a>
        </div>
        <div className="flex items-center gap-4 md:justify-end">
          <Image
            src="/images/profile.png"
            alt="Praveen"
            width={96}
            height={96}
            className="rounded-full bg-white"
          />
          <div>
            <p className="text-lg">Praveen</p>
            <p className="text-white/70">Creative Designer</p>
          </div>
        </div>
      </div>
    </section>
  );
}
