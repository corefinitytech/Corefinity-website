import HeroBuilding from "./HeroBuilding";
import { Button } from "@/components/ui";
import { compatibility } from "@/lib/site";

/**
 * A rounded navy card inset in the white page. Text on the left, the building
 * assembling on the right: drawings in, a checked Revit model out.
 */
export default function Hero() {
  return (
    <section className="px-3 pb-4 pt-[84px] sm:px-6">
      <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[32px] bg-[linear-gradient(120deg,#0a2140_0%,#0d2b4e_42%,#1d5b99_100%)] text-white sm:rounded-[44px]">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-32 size-[560px] rounded-full bg-[radial-gradient(circle,rgba(142,193,238,0.32),transparent_70%)]"
        />
        <div className="relative grid items-center gap-8 px-6 py-12 sm:px-14 sm:py-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-6 lg:py-14">
          <div>
            <h1 className="load-title font-display text-[clamp(2.6rem,5.6vw,4.9rem)] font-semibold leading-[1.02] tracking-[-0.01em]">
              {/* The keyword line sits inside the H1, so the heading search
                  engines weigh reads "Revit and BIM automation in Islamabad:
                  Turn your drawings into native Revit models." */}
              <span className="mb-4 block font-sans text-[15px] font-normal leading-normal tracking-normal text-white/80">
                Revit and BIM automation in Islamabad:
              </span>
              Turn your drawings into <em className="text-sky">native Revit models.</em>
            </h1>
            <p className="load-1 mt-7 max-w-lg text-[16.5px] leading-relaxed text-white/75">
              A dedicated BIM automation partner for AEC firms. We turn
              drawings, sketches, scans and design data into Revit models
              built to your own families and standards, then maintain and
              improve the automation as your work changes.
            </p>
            <div className="load-2 mt-9 flex flex-wrap gap-3">
              <Button href="/contact" variant="light">{compatibility.cta}</Button>
              <Button href="/products" variant="glass">See the solutions</Button>
            </div>
          </div>

          <HeroBuilding />
        </div>
      </div>
    </section>
  );
}
