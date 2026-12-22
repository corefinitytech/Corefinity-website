import { Button } from "@/components/ui";
import { compatibility, site, whatsapp } from "@/lib/site";

export default function ClosingCta() {
  return (
    <section className="relative overflow-hidden bg-night px-5 py-24 text-white sm:px-8 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_90%_at_50%_120%,rgba(229,138,71,0.3),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-[1200px]">
        <h2 className="max-w-3xl font-display text-[clamp(2rem,4.6vw,3.8rem)] font-light leading-[1.04] tracking-[-0.025em]">
          Send one drawing. See it built in Revit.
        </h2>
        <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-white/70">
          A pilot runs on a real drawing of yours, in your template, with an
          engineer. You measure it, then decide. {compatibility.revit}.{" "}
          {compatibility.support}.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <Button href="/contact">{compatibility.cta}</Button>
          <a href={`mailto:${site.email}`} className="text-[15px] text-white/80 underline-offset-4 hover:text-white hover:underline">
            {site.email}
          </a>
          <a href={whatsapp.href} className="text-[15px] text-white/80 underline-offset-4 hover:text-white hover:underline">
            WhatsApp {whatsapp.display}
          </a>
        </div>
      </div>
    </section>
  );
}
