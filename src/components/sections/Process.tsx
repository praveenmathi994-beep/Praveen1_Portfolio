import { BlurHeading } from "@/components/ui/BlurHeading";

const steps = [
  {
    n: "01",
    title: "Send a brief",
    copy: "Share the goal, references, and the format you need. I turn that into a clear cut list.",
  },
  {
    n: "02",
    title: "Make the work",
    copy: "Edit, animation, type, and sound come together in one pass so the story stays tight.",
  },
  {
    n: "03",
    title: "Review and ship",
    copy: "You leave notes, I lock the film, and the final files are ready for launch or the feed.",
  },
];

export function Process() {
  return (
    <section id="process" className="bg-[var(--bg)] px-6 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <BlurHeading className="text-5xl md:text-7xl">
          One process. Every <span className="italic">creative need.</span>
        </BlurHeading>
        <p className="mt-4 max-w-xl text-neutral-600">
          A simple path from first note to finished film.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <article key={step.n} className="rounded-[28px] bg-white p-8 shadow-sm">
              <p className="text-sm text-neutral-400">{step.n}</p>
              <h3 className="serif mt-6 text-3xl">{step.title}</h3>
              <p className="mt-3 text-neutral-600">{step.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
