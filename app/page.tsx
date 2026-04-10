import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Services from "@/components/sections/Services";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import WhyUs from "@/components/sections/WhyUs";
import TeamPreview from "@/components/sections/TeamPreview";
import Testimonials from "@/components/sections/Testimonials";
import TechStack from "@/components/sections/TechStack";
import CTABanner from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Kawaii Advanced Technology & Solution Ltd. — Quality Innovation is the Key",
  description:
    "Professional software development company based in Dhaka, Bangladesh. We build custom software, mobile apps, AI solutions, and more for global clients.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <FeaturedProjects />
      <WhyUs />
      <TeamPreview />
      <Testimonials />
      <TechStack />
      <CTABanner />
    </>
  );
}
