"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CtaBtn } from "../Buttons";
import { useLanguage } from "../language/LangContext";

gsap.registerPlugin(ScrollTrigger);

export default function CollabHero() {
  const { dictionary } = useLanguage();
  const collab = dictionary.collaboration.hero;

  const heroRef = useRef<HTMLDivElement | null>(null);
  const brushRef = useRef<HTMLImageElement | null>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(brushRef.current, {
          rotation: -180,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      });

      return () => media.revert();
    },
    { scope: heroRef },
  );

  return (
    <div
      ref={heroRef}
      className="relative z-10 isolate min-h-[100svh] overflow-hidden bg-diphblack font-urbanistr text-wlite"
    >
      <Image
        ref={brushRef}
        src="/images/brushcirc.png"
        width={801}
        height={846}
        alt=""
        aria-hidden="true"
        priority
        className="pointer-events-none absolute -left-[60vw] top-[8svh] z-10 w-[140vw] max-w-none -rotate-[89deg] origin-center mix-blend-difference will-change-transform md:-left-[44vw] md:top-[4svh] md:w-[120vw] lg:-left-[18vw] lg:-top-[6svh] lg:w-[55vw] lg:-rotate-45"
      />

      <div className="relative flex min-h-[100svh] flex-col justify-around pagpadding md:justify-center lg:flex-row lg:justify-between">
        <section className="flex flex-col justify-center">
          <p
            data-speed="0.9"
            className="w-fit font-akira text-start text-8xl md:text-[160px] lg:text-[140px] xl:text-[160px] md:leading-[150px] 2xl:text-[200px] 2xl:leading-[200px]"
          >
            Diph <br />
            tong
          </p>
        </section>
        <section className="flex flex-col items-start justify-center gap-4 lg:items-end ">
          <h1 className="whitespace-pre-line text-xl md:text-3xl lg:text-[26px] xl:text-3xl lg:w-3/4 2xl:ml-auto 2xl:text-3xl">
            {collab.h1}
          </h1>
          <p className="font-urbanistl text-base md:text-2xl lg:text-[22px] xl:text-2xl lg:w-3/4 2xl:ml-auto">
            {collab.content}
          </p>
          <div className="relative z-20 flex flex-col items-start justify-start gap-4 pt-9 md:flex-row lg:w-3/4 xl:ml-auto 2xl:gap-8">
            <CtaBtn text={collab.collabbutton} href="/collaboration#steps" />
            <CtaBtn text={collab.contactbutton} href="/contact" />
          </div>
        </section>
      </div>
    </div>
  );
}
