import { stack } from "@/lib/revit";

/**
 * What an engineer pattern matches on: the tools the work is written in.
 * Names only. These are the technologies the services are built with, not a
 * claim about any client.
 */
export default function StackStrip() {
  return (
    <section
      aria-label="Tools the work is written in"
      className="px-4 pb-20 pt-6 sm:px-6 sm:pb-24"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 border-b border-black/[0.07] pb-8">
        <p className="mr-2 text-[11px] uppercase tracking-[0.2em] text-ink/60">
          ( Written in )
        </p>
        <ul role="list" className="flex flex-wrap gap-2">
          {stack.map((t) => (
            <li
              key={t}
              className="inline-flex items-center whitespace-nowrap rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-[13px] font-medium text-ink/80"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
