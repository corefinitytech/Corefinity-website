import { Button } from "./ui";
import { productCta } from "@/lib/products";

/** The closing call to action on a product page. One button, one sentence. */
export default function CtaBand({
  name,
  solution,
}: {
  name?: string;
  /** Product slug, carried into the contact form so it arrives preselected. */
  solution?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-night px-5 py-20 text-white sm:px-8 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_90%_at_50%_130%,rgba(229,138,71,0.3),transparent_70%)]"
      />
      <div className="relative mx-auto flex max-w-[1200px] flex-wrap items-end justify-between gap-8">
        <h2 className="max-w-2xl font-display text-[clamp(1.8rem,3.6vw,3rem)] font-light leading-[1.06] tracking-[-0.025em]">
          {solution && name
            ? `Find out what ${name} can take off your team's workload.`
            : "Let's identify what your BIM team can automate."}
        </h2>
        <Button href={solution ? `/contact?solution=${solution}` : "/contact"}>
          {productCta}
        </Button>
      </div>
    </section>
  );
}
