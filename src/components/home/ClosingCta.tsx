import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui";
import { compatibility, site, whatsapp } from "@/lib/site";

export default function ClosingCta() {
  return (
    <Reveal as="section" className="px-3 pb-6 pt-6 sm:px-6">
      <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[32px] bg-[linear-gradient(120deg,#0a2140_0%,#0d2b4e_50%,#1d5b99_100%)] px-6 py-16 text-white sm:rounded-[44px] sm:px-14 sm:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 -right-24 size-[520px] rounded-full bg-[radial-gradient(circle,rgba(142,193,238,0.3),transparent_70%)]"
        />
        <div className="relative">
          <h2 data-reveal="title" className="max-w-3xl font-display text-[clamp(2.4rem,5vw,4.2rem)] font-semibold leading-[1.04]">
            Find out what your team can <em className="text-sky">stop repeating.</em>
          </h2>
          <p data-reveal="up" className="mt-6 max-w-xl text-[16.5px] leading-relaxed text-white/75">
            Start with a free assessment, then a scoped pilot on your own
            sample. You measure it, then decide. {compatibility.revit}.{" "}
            {compatibility.support}.
          </p>
          <div data-reveal="up" className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href="/contact" variant="light">{compatibility.cta}</Button>
            <a href={`mailto:${site.email}`} className="text-[15px] text-white/80 underline-offset-4 hover:text-white hover:underline">
              {site.email}
            </a>
            <a href={whatsapp.href} className="text-[15px] text-white/80 underline-offset-4 hover:text-white hover:underline">
              WhatsApp {whatsapp.display}
            </a>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
