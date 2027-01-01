import Reveal from "./Reveal";
import { Button } from "./ui";
import { productCta } from "@/lib/products";

/** Closing call to action: a rounded navy card, like the hero. */
export default function CtaBand({
  name,
  solution,
}: {
  name?: string;
  /** Product slug, carried into the contact form so it arrives preselected. */
  solution?: string;
}) {
  return (
    <Reveal as="section" className="px-3 pb-6 pt-10 sm:px-6">
      <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[32px] bg-[linear-gradient(120deg,#0a2140_0%,#0d2b4e_50%,#1d5b99_100%)] px-6 py-14 text-white sm:rounded-[40px] sm:px-14 sm:py-16">
        <div className="relative flex flex-wrap items-end justify-between gap-8">
          <h2 data-reveal="title" className="max-w-2xl font-display text-[clamp(2rem,3.8vw,3.2rem)] font-semibold leading-[1.08]">
            {solution && name ? (
              <>
                Find out what {name} can take off your{" "}
                <em className="text-sky">team&rsquo;s workload.</em>
              </>
            ) : (
              <>
                Let&rsquo;s identify what your BIM team{" "}
                <em className="text-sky">can automate.</em>
              </>
            )}
          </h2>
          <div data-reveal="up">
            <Button href={solution ? `/contact?solution=${solution}` : "/contact"} variant="light">{productCta}</Button>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
