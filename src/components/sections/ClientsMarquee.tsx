import { clients } from "@/data/works";

export function ClientsMarquee() {
  const row = [...clients, ...clients];

  return (
    <section className="overflow-hidden border-y border-[var(--line)] bg-[var(--bg)] py-10" aria-label="Clients">
      <div className="marquee-track gap-6 px-6">
        {row.map((client, index) => (
          <div
            key={`${client}-${index}`}
            className="grid h-24 w-24 shrink-0 place-items-center rounded-full border border-black/8 bg-white text-center text-xs font-medium tracking-wide text-neutral-700 shadow-sm"
          >
            {client}
          </div>
        ))}
      </div>
    </section>
  );
}
