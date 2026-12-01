"use client";

import HeroSection from "@/components/homeSections/HeroSection";
import ReachOutSection from "@/components/homeSections/ReachOutSection";
import Projects from "@/components/homeSections/Projects";
import InterversionSect from "@/components/homeSections/InterversionSect";
import HowCollab from "@/components/homeSections/HowCollab";

export default function HomePage() {
  return (
    <div>
      <div className="relative">
        <div className="">
          <HeroSection />
          <div aria-hidden="true" className="h-[100svh] bg-wlite" />
          <InterversionSect />
          <div className="  z-10 relative lg:-mt-2 ">
            <Projects />
            <HowCollab />
          </div>
        </div>
        <ReachOutSection />
      </div>
    </div>
  );
}
