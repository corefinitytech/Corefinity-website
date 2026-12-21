import FaqAccordion from "./FaqAccordion";
import { faqs as homeFaqs, type Faq as FaqItem } from "@/lib/faqs";

export default function Faq({
  items = homeFaqs,
  tone = "white",
}: {
  items?: readonly FaqItem[];
  tone?: "white" | "mist";
}) {
  return (
    <section
      id="faq"
      className={`px-5 py-20 sm:px-8 sm:py-28 ${tone === "mist" ? "bg-mist" : ""}`}
    >
      <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-copper-ink">
            Questions
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-light leading-[1.06] tracking-[-0.025em] text-ink">
            Questions we get asked most
          </h2>
        </div>
        <FaqAccordion items={items} />
      </div>
    </section>
  );
}
