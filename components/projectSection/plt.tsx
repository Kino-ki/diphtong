"use client";
import gsap from "gsap";
import ScrollSmoother from "gsap/dist/ScrollSmoother";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { useLanguage } from "../language/LangContext";
import { VisitWebsite } from "../Buttons";
import { useState } from "react";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export default function Plt() {
  const { dictionary } = useLanguage();
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const {
    projectsPage: { PltProject },
  } = dictionary;
  const contributionItems = PltProject.content3.items;
  const contributionRows = [
    contributionItems.slice(0, 1),
    contributionItems.slice(1, 3),
    contributionItems.slice(3),
  ].filter((row) => row.length > 0);

  return (
    <div className="h-full bg-diphblack  ">
      <section
        className="lg:h-[100svh] font-urbanistr flex flex-col lg:flex-row text-wlite "
      >
        <div className="flex flex-col justify-center gap-4 lg:justify-evenly lg:h-full lg:w-2/3 px-8 md:px-[32px] 2xl:px-[66px] mt-8 lg:mt-0 ">
          <div className="   flex justify-center lg:justify-start items-end md:items-center lg:h-auto  ">
            <div>
              <h1 className="text-6xl md:text-8xl lg:text-7xl 2xl:text-8xl text-wlite font-urbanistr ">
                {PltProject.h1}
              </h1>
              <ul className="flex  text-graytext capitalize gap-6 md:text-xl justify-start  ">
                {PltProject.services.map((s, i) => (
                  <li key={i}>{s} </li>
                ))}
              </ul>
              <p className="mt-3 text-graytext md:text-lg">
                {PltProject.subtitle}
              </p>
            </div>
          </div>

          <div className="  pt-10 md:pt-0  ">
            <div className="space-y-6 md:text-xl 2xl:text-2xl/10 lg:pb-12">
              <p>{PltProject.content1}</p>
              <p>{PltProject.content2}</p>
            </div>
          </div>
        </div>
        <div className=" lg:w-1/2  bg-bgplt bg-left bg-cover bg-no-repeat" />
      </section>
      <section className="mx-auto mt-4 flex w-full justify-center px-5 md:px-8 md:pt-10 lg:pt-0">
        <video
          src="/images/projectsPage/pltabout.webm"
          autoPlay
          loop
          muted
          playsInline
          aria-label="Plein la tête project video"
          className="block aspect-video w-full max-w-6xl object-cover"
        />
      </section>
      <section className="w-full bg-diphblack px-5 py-14 font-urbanistr text-wlite md:px-8 md:py-20 2xl:px-[66px]">
        <div className="grid w-full grid-cols-1 items-start gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-12 2xl:gap-[5vw]">
          <div className="min-w-0">
            <h2 className="mb-5 font-akira text-3xl uppercase leading-tight md:text-4xl 2xl:text-5xl">
              {PltProject.content3.title}
            </h2>
            <div className="border border-wlite/70">
              {contributionRows.map((row, index) => (
                <div
                  key={index}
                  className={`space-y-1 px-4 py-4 text-base leading-snug md:px-5 md:py-5 md:text-xl 2xl:text-2xl ${
                    index > 0 ? "border-t border-wlite/70" : ""
                  }`}
                >
                  {row.map((item) => (
                    <p key={item}>{item}</p>
                  ))}
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-3 md:mt-9 md:flex-row items-center md:items-baseline md:gap-6">
              <h3 className="font-akira text-sm uppercase md:text-base">
                {PltProject.technologies.title}
              </h3>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-graytext md:text-base">
                {PltProject.technologies.items.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>
          </div>

          <video
            src="/images/projectsPage/pltMenu.webm"
            autoPlay
            loop
            muted
            playsInline
            aria-label="Plein la tête project menu video"
            className="block aspect-video w-full object-cover my-auto"
          />
        </div>

        <div className="mt-12 flex justify-center">
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="bg-transparent"
          >
            <VisitWebsite
              href={PltProject.href}
              isHovered={isHovered}
              divClass="shadow-2xl"
              hoverborder="border-graytext"
              border="border-diphblack"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
