import HeroBuilding from "./HeroBuilding";
import { Button } from "@/components/ui";
import { compatibility } from "@/lib/site";

/**
 * Night hero. The headline is light and large; the building on the right is
 * the product in one picture: drawings in, a checked Revit model out.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-paper px-5 pb-44 pt-32 text-ink sm:px-8 sm:pb-52 sm:pt-40">
      {/* A low sunset behind the model, and a faint drawing grid. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_80%_85%,rgba(229,138,71,0.22),transparent_70%),radial-gradient(50%_50%_at_10%_0%,rgba(134,197,234,0.45),transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(#0f1722_1px,transparent_1px),linear-gradient(90deg,#0f1722_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />

      <div className="relative mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8">
        <div>
          <h1 className="font-display text-[clamp(2.6rem,6vw,5.2rem)] font-light leading-[1.02] tracking-[-0.03em]">
            {/* The keyword line sits inside the H1, so the heading search
                engines weigh reads "Revit and BIM automation in Islamabad:
                Your drawings, built as native Revit models." */}
            <span className="mb-5 block font-mono text-[12px] font-normal uppercase leading-normal tracking-[0.16em] text-copper-ink">
              Revit and BIM automation in Islamabad
            </span>
            <span className="sr-only">: </span>
            Your drawings, built as{" "}
            <span className="text-copper-ink">native Revit models.</span>
          </h1>
          <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-graphite">
            We turn a firm&rsquo;s drawings, sketches, scans and design data into
            Revit models built to its own families and standards.
            Deterministic and checked: every element is verified, and the
            engineer approves.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="/contact">{compatibility.cta}</Button>
            <Button href="/products" variant="quiet">
              See the products
            </Button>
          </div>
        </div>

        <HeroBuilding />
      </div>
    </section>
  );
}
