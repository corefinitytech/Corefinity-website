import type { Metadata } from "next";

import HeroDevices from "@/components/home/HeroDevices";
import StackStrip from "@/components/home/StackStrip";
import HomeServices from "@/components/home/HomeServices";
import AutomationExperts from "@/components/home/AutomationExperts";
import TheGap from "@/components/home/TheGap";
import SystemMap from "@/components/home/SystemMap";
import BuildSteps from "@/components/home/BuildSteps";
import FuelSec from "@/components/home/FuelSec";
import OtherWork from "@/components/home/OtherWork";
import TeamFit from "@/components/home/TeamFit";
import HowToStart from "@/components/home/HowToStart";
import HowWeWork from "@/components/home/HowWeWork";
import NotOnTheList from "@/components/home/NotOnTheList";
import ClosingCta from "@/components/home/ClosingCta";
import BlogTeaser from "@/components/BlogTeaser";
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
      <HomeServices />
      <AutomationExperts />
      <TheGap />
      <SystemMap />
      <BuildSteps />
      <FuelSec />
      <OtherWork />
      <TeamFit />
      <HowToStart />
      <HowWeWork />
      <NotOnTheList />
      <BlogTeaser />
      <Faq />
      <ClosingCta />
      <JsonLd schema={graph(homePageSchema(), faqSchema())} />
    </main>
  );
}
