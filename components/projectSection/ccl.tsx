"use client";
import gsap from "gsap";
import ScrollSmoother from "gsap/dist/ScrollSmoother";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { useLanguage } from "../language/LangContext";
import { VisitWebsite } from "../Buttons";
import { useState } from "react";
import Image from "next/image";
import capture from "@/public/images/projectsPage/cclcaption.png";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export default function Ccl() {
  const { dictionary } = useLanguage();
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const {
    projectsPage: { CclProject },
  } = dictionary;
  const contributionItems = CclProject.content3.items;
  return (
    <div className="h-full bg-diphblack  ">
      <section
        className="lg:h-[100svh] font-urbanistr flex flex-col lg:flex-row text-wlite "
      >
        <div className="flex flex-col justify-center gap-4 lg:justify-evenly lg:h-full lg:w-2/3 px-8 md:px-[32px] 2xl:px-[66px] mt-8 lg:mt-0 ">
          <div className="   flex justify-center lg:justify-start items-end md:items-center lg:h-auto  ">
            <div>
              <h1 className="text-6xl md:text-8xl lg:text-7xl 2xl:text-8xl text-wlite font-urbanistr ">
                {CclProject.h1}
              </h1>
              <ul className="flex  text-graytext capitalize gap-6 md:text-xl justify-start  ">
                {CclProject.services.map((s, i) => (
                  <li key={i}>{s} </li>
                ))}
              </ul>
              <p className="mt-3 text-graytext md:text-lg">
                {CclProject.subtitle}
              </p>
            </div>
          </div>

          <div className="  pt-10 md:pt-0  ">
            <div className="space-y-6 md:text-xl 2xl:text-2xl/10 lg:pb-12">
              <p>{CclProject.content1}</p>
              <p>{CclProject.content2}</p>
            </div>
          </div>
        </div>
        <div className=" lg:w-1/2 bg-cclprojbg bg-left bg-cover bg-no-repeat" />
      </section>
      <section className="mx-auto mt-4 flex w-full justify-center px-5 md:px-8 md:pt-10 lg:pt-0">
        <video
          src="/images/projectsPage/cclhome.webm"
          autoPlay
          loop
          muted
          playsInline
          aria-label="Chambre de commerce de Lotbinière website video"
          className="block aspect-video w-full max-w-6xl object-cover"
        />
      </section>
      <section className="w-full bg-diphblack px-5 py-14 font-urbanistr text-wlite md:px-8 md:py-20 2xl:px-[66px]">
        <div className="grid w-full grid-cols-1 items-start gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-12 2xl:gap-[5vw]">
          <div className="min-w-0">
            <h2 className="mb-5 font-akira text-3xl uppercase leading-tight md:text-4xl 2xl:text-5xl">
              {CclProject.content3.title}
            </h2>
            <div className="border border-wlite/70">
              {contributionItems.map((item, index) => (
                <div
                  key={item}
                  className={`px-4 py-4 text-base leading-snug md:px-5 md:py-5 md:text-xl 2xl:text-2xl ${
                    index > 0 ? "border-t border-wlite/70" : ""
                  }`}
                >
                  <p>{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-3 md:mt-9 md:flex-row items-center md:items-baseline md:gap-6">
              <h3 className="font-akira text-sm uppercase md:text-base">
                {CclProject.technologies.title}
              </h3>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-graytext md:text-base">
                {CclProject.technologies.items.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>
          </div>

          <Image
            width={400}
            height={200}
            alt="Screenshot of the Chambre de commerce de Lotbinière website menu"
            src={capture}
            className="block aspect-video w-full object-cover my-auto pointer-events-none"
          />
        </div>

        <div className="mt-12 flex justify-center">
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="bg-transparent"
          >
            <VisitWebsite
              href={CclProject.href}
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
