"use client";
import Image from "next/image";
import { useRef } from "react";
import { useLanguage } from "@/components/language/LangContext";
import { CtaBtn } from "../Buttons";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const { dictionary } = useLanguage();
  const hero = dictionary.homepage.hero;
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
      className="relative z-10 isolate min-h-[100svh]  bg-diphblack overflow-hidden "
    >
      <Image
        ref={brushRef}
        src="/images/brushcirc.png"
        width={801}
        height={846}
        alt=""
        aria-hidden="true"
        data-speed="0.8"
        priority
        className="pointer-events-none lg:-rotate-45 -rotate-[89deg] absolute -right-64 -top-16 md:right-64 md:-top-60 z-0 w-[120vw] max-w-none origin-center will-change-transform md:w-[803px] lg:-right-[12vw] lg:-top- lg:w-[48vw]"
      />

      <div className="relative flex min-h-[100svh] flex-col justify-around px-4 md:px-[32px] lg:flex-row lg:justify-between 2xl:px-[66px] w-[100svw]   ">
        <section className="flex flex-col justify-center ">
          <h1
            data-speed="0.9"
            className="w-fit font-akira text-8xl mix-blend-difference text-start  md:text-[160px] lg:text-[140px] xl:text-[160px] md:leading-[150px] 2xl:text-[200px] 2xl:leading-[200px] "
          >
            Diph <br />
            tong
            <span className="ml-auto block w-4/5 text-end text-sm leading-none md:w-full md:text-lg 2xl:text-lg">
              {hero.tagline}
            </span>
          </h1>
        </section>
        <section className="flex flex-col gap-8 text-start font-urbanistr md:text-end lg:min-h-[100svh] lg:justify-end 2xl:gap-[52px] md:pb-20 2xl:pb-[105px]  ">
          <div className="flex flex-col gap-3 lg:w-4/5 2xl:w-4/5 lg:ml-auto bg-gradient-to-br from-transparent from-20% to-diphblack to-80% -mx-6 px-6">
            <p className="font-urbanistl text-base md:text-2xl lg:text-[22px] xl:text-2xl">
              {hero.textone}{" "}
            </p>
            <p className="text-lg font-urbanistr  md:text-3xl lg:text-[26px] xl:text-3xl">
              {hero.texttwo}{" "}
            </p>
          </div>
          <div className="mx-auto flex flex-col justify-end gap-4 md:mx-0 md:flex-row 2xl:gap-8">
            <CtaBtn text={hero.collabbutton} href="/collaboration#agencies" />
            <CtaBtn text={hero.contactbutton} href="/contact" />
          </div>
        </section>
      </div>
    </div>
  );
}
