import Image from "next/image";
import { BlurHeading } from "@/components/ui/BlurHeading";

const notes = [
  {
    image: "/images/studio-2.jpeg",
    tag: "In the suite",
    title: "The edit starts on the timeline, then gets rebuilt until the rhythm feels inevitable.",
  },
  {
    image: "/images/studio-5.jpeg",
    tag: "AI + craft",
    title: "New tools help me explore faster. Taste still decides what stays in the cut.",
  },
  {
    image: "/images/studio-7.jpeg",
    tag: "Motion pass",
    title: "Type, timing, and transitions are treated as part of the story, not decoration.",
  },
  {
    image: "/images/banner.jpg",
    tag: "Studio setup",
    title: "A focused desk, a clear brief, and enough patience to finish the last 10 percent.",
  },
];

export function Notes() {
  return (
    <section id="notes" className="bg-[var(--bg)] px-6 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <BlurHeading className="text-5xl md:text-7xl">Notes from the studio.</BlurHeading>
        <p className="mt-4 max-w-xl text-neutral-600">
          Short looks at the process behind the films.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {notes.map((note) => (
            <article key={note.title} className="overflow-hidden rounded-[28px] bg-white">
              <div className="relative aspect-[16/10]">
                <Image src={note.image} alt={note.tag} fill className="object-cover" />
              </div>
              <div className="p-6">
                <p className="text-sm text-neutral-500">{note.tag}</p>
                <h3 className="mt-2 text-2xl leading-snug">{note.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
