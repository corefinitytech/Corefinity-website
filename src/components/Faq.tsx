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
      className={`px-5 py-20 sm:px-8 sm:py-24 ${tone === "mist" ? "bg-mist" : ""}`}
    >
      <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-[15px] text-graphite">Questions:</p>
          <h2 className="mt-2 font-display text-[clamp(2.2rem,4vw,3.3rem)] font-semibold leading-[1.06]">
            Questions we get <em className="text-royal-ink">asked most</em>
          </h2>
        </div>
        <FaqAccordion items={items} />
      </div>
    </section>
  );
}
