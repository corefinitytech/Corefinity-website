import { Button } from "./ui";
import { productCta } from "@/lib/products";

/** Closing call to action: a rounded navy card, like the hero. */
export default function CtaBand({ name }: { name: string }) {
  return (
    <section className="px-3 pb-6 pt-10 sm:px-6">
      <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[32px] bg-[linear-gradient(120deg,#0a2140_0%,#0d2b4e_50%,#1d5b99_100%)] px-6 py-14 text-white sm:rounded-[40px] sm:px-14 sm:py-16">
        <div className="relative flex flex-wrap items-end justify-between gap-8">
          <h2 className="max-w-2xl font-display text-[clamp(2rem,3.8vw,3.2rem)] font-semibold leading-[1.08]">
            Try {name} on one real drawing before you{" "}
            <em className="text-sky">decide anything.</em>
          </h2>
          <Button href="/contact" variant="light">{productCta}</Button>
        </div>
      </div>
    </section>
  );
}
