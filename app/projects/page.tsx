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
import MoreToCome from "@/components/projectSection/moretocome";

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
        className=" outer relative min-h-[110svh] overflow-hidden pt-[11svh]  "
      >
        <div data-speed="0.4" className="h-full  inner">
          <Analogizing />
        </div>
      </section>
      {/* ------------------------esther ----------------------------------- */}
      <section
        id="esther_portfolio"
        className=" outer min-h-[100svh] overflow-hidden bg-auto lg:bg-black   "
      >
        <div data-speed="0.4" className=" min-h-[100svh] inner">
          <Esther />
        </div>
      </section>
      {/*  --------------------------------BEANCES----------------------------- */}
      {/* Reserve the 63svh end offset of the 110svh inner at speed 0.4. */}
      <section
        id="beances"
        className="outer relative  h-[110svh] overflow-hidden bg-[#E5E5E5]"
      >
        <div data-speed="0.4" className="inner h-[110svh] ">
          <BeancesProject />
        </div>
      </section>
      <section className="outer relative  h-[110svh] overflow-hidden pt-[10svh] ">
        <div data-speed="0.4">
          <MoreToCome />
        </div>
      </section>
    </div>
  );
}
