import type { Metadata } from "next";

import HeroDevices from "@/components/home/HeroDevices";
import AutomationExperts from "@/components/home/AutomationExperts";
import GuidesTeaser from "@/components/home/GuidesTeaser";
import StackStrip from "@/components/home/StackStrip";
import TheGap from "@/components/home/TheGap";
import SystemMap from "@/components/home/SystemMap";
import WhatSlowsYou from "@/components/home/WhatSlowsYou";
import BuildSteps from "@/components/home/BuildSteps";
import WhatWeAutomate from "@/components/home/WhatWeAutomate";
import InDevelopment from "@/components/home/InDevelopment";
import TeamFit from "@/components/home/TeamFit";
import HowToStart from "@/components/home/HowToStart";
import HowWeWork from "@/components/home/HowWeWork";
import NotOnTheList from "@/components/home/NotOnTheList";
import ClosingCta from "@/components/home/ClosingCta";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { faqSchema, graph, homePageSchema } from "@/lib/schema";
import { openGraphDefaults, site } from "@/lib/site";

export const metadata: Metadata = {
  // Absolute so the brand is not appended twice on the page that carries it.
  title: { absolute: site.title },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    ...openGraphDefaults,
    title: site.title,
    description: site.description,
    url: "/",
  },
};

export default function Home() {
  return (
    <main id="main">
      <HeroDevices />
      <StackStrip />
      <AutomationExperts />
      <TheGap />
      <WhatWeAutomate />
      <SystemMap />
      <WhatSlowsYou />
      <BuildSteps />
      <InDevelopment />
      <TeamFit />
      <HowToStart />
      <HowWeWork />
      <NotOnTheList />
      <GuidesTeaser />
      <Faq />
      <ClosingCta />
      <JsonLd schema={graph(homePageSchema(), faqSchema())} />
    </main>
  );
}
