import Link from "next/link";
import { BlurHeading } from "@/components/ui/BlurHeading";
import { mediaUrl } from "@/lib/media";

const services = [
  {
    title: "2D Explainers & SaaS",
    copy: "Make the product worth watching. Explainers, logo motion, and launch films.",
    items: ["2D Explainers", "SaaS Animations", "Logo Reveals", "Launch Films"],
    poster: "blueprint-of-life",
    loop: "hook-part",
  },
  {
    title: "Podcasts & Reels",
    copy: "Keep showing up with cuts made for the way people actually watch.",
    items: ["Podcast Trailers", "Talking-head Edits", "Vertical Reels", "Social Packages"],
    poster: "a16z-trailer",
    loop: "greylock",
  },
  {
    title: "AI Creatives",
    copy: "Concept films and commercial experiments that still feel crafted.",
    items: ["AI Ads", "Concept Films", "Motion Studies", "Show Identities"],
    poster: "coke-ad",
    loop: "coke-ad",
  },
];

export function Services() {
  return (
    <section id="services" className="bg-[var(--bg)] px-6 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <BlurHeading className="max-w-3xl text-5xl md:text-7xl">
          Everything you need to win <span className="italic">attention.</span>
        </BlurHeading>
        <p className="mt-4 max-w-xl text-neutral-600">
          Move faster with motion, edit, and content craft built to ship.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="flex flex-col">
              <div className="overflow-hidden rounded-[24px] bg-[var(--card)]">
                <video
                  className="aspect-[4/3] w-full object-cover"
                  src={mediaUrl("loops", service.loop)}
                  poster={mediaUrl("posters", service.poster)}
                  muted
                  loop
                  playsInline
                  autoPlay
                  preload="metadata"
                />
              </div>
              <h3 className="mt-5 text-2xl">{service.title}</h3>
              <p className="mt-2 text-neutral-600">{service.copy}</p>
              <ul className="mt-4 space-y-1 text-sm text-neutral-500">
                {service.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link
                href="/works"
                className="mt-5 inline-flex w-fit rounded-full border border-black/10 bg-white px-4 py-2 text-sm"
              >
                Learn more
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
