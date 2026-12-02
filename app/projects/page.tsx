"use client";

import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { scrollToHashOnLoad } from "@/components/HelperFunctions";
import Analogizing from "@/components/projectSection/analogizing";
import BeancesProject from "@/components/projectSection/beances";
import Esther from "@/components/projectSection/esther";

import Plt from "@/components/projectSection/plt";
import Ccl from "@/components/projectSection/ccl";

export default function ProjectsPage() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const raf = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      scrollToHashOnLoad();
    });

    return () => {
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="flex flex-col bg-diphblack ">
      {/*  --------------------------------PLT----------------------------- */}

      <section id="plt" data-speed="1" className=" outer relative   ">
        <div data-speed="1" className="h-full inner">
          <Plt />
        </div>
      </section>
      {/*  --------------------------------CCL----------------------------- */}

      <section
        id="ccl"
        data-speed="1"
        className="outer relative overflow-hidden"
      >
        <div data-speed="1" className="h-full inner">
          <Ccl />
        </div>
      </section>
      {/*  --------------------------------ANALOG----------------------------- */}

      <section
        id="analogizing"
        data-speed="1"
        className=" outer relative min-h-[120svh] overflow-hidden pt-[10svh] -mb-[10svh] "
      >
        <div data-speed="0.5" className="h-full  inner">
          <Analogizing />
        </div>
      </section>
      {/*  --------------------------------BEANCES----------------------------- */}
      <section
        id="beances"
        data-speed="1"
        className="outer relative min-h-[120svh] bg-beancesprojmobile overflow-hidden pt-[10svh] -mb-[10svh] lg:pt-0 lg:-mb-0"
      >
        <div data-speed="0.5" className="inner h-full">
          <BeancesProject />
        </div>
      </section>

      {/* ------------------------esther ----------------------------------- */}
      <section
        id="esther_portfolio"
        className=" outer min-h-[120svh] overflow-hidden bg-auto lg:bg-black pt-[10svh] -mb-[10svh]  lg:pt-0 lg:-mb-0"
        data-speed="1"
      >
        <div data-speed="0.5" className=" h-full inner">
          <Esther />
        </div>
      </section>
    </div>
  );
}
