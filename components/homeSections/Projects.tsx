"use client";
import { useLanguage } from "@/components/language/LangContext";
import Image from "next/image";
import gsap from "gsap";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { navigateWithScroll } from "../HelperFunctions";
import { useRouter } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);
export default function Projects() {
  const { dictionary, language } = useLanguage();
  const router = useRouter();
  const works = dictionary.homepage.projservSection;
  const len = works.works.length;
  const titleRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLDivElement | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const preloadedImagesRef = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    preloadedImagesRef.current = works.works.map((work) => {
      const img = new window.Image();
      img.src = work.imageSrc;
      return img;
    });

    return () => {
      preloadedImagesRef.current = [];
    };
  }, [language]);

  useGSAP(
    () => {
      if (!titleRef.current) return;
      const mm = gsap.matchMedia();

      mm.add(
        // Desktop
        "(min-width: 1024px)",
        () => {
          gsap.to(titleRef.current, {
            xPercent: 0,
            yPercent: 2,
            scale: 0.3,
            ease: "sine.inOut",
            transformOrigin: "left bottom",
            duration: 2,
            scrollTrigger: {
              trigger: titleRef.current,
              start: "top 80%",
              end: "top 10%",
              scrub: 1,
              // markers: true,
            },
          });
        },
      );
      mm.add(
        // Mobile
        "(max-width: 1023px)",
        () => {
          gsap.to(titleRef.current, {
            xPercent: 0,
            yPercent: 0,
            scale: 0.8,
            ease: "sine.inOut",
            duration: 2,
            scrollTrigger: {
              trigger: triggerRef.current,
              start: "top 20%",
              end: "bottom top",
              scrub: 1,
              // markers: true,
            },
          });
        },
      );
      return () => {
        mm.revert();
      };
    },
    { scope: triggerRef, dependencies: [language] },
  );

  return (
    <div
      ref={triggerRef}
      className=" flex flex-col bg-wlite text-diphblack overflow-hidden "
    >
      <div className="flex flex-col justify-center  relative ">
        <div className="w-full h-fit  my-10 lg:mt-20  lg:mb-10 2xl:mb-10 px-8 md:px-[32px] 2xl:px-[66px]">
          <h2
            ref={titleRef}
            className="text-3xl  md:text-6xl lg:pb-10 lg:text-[9svw] xl:text-[9svw] uppercase 2xl:text-[14vh] font-urbanistr font-semibold lg:underline text-start -mb-5 md:tracking-wider leading-10 text-[#999696]"
          >
            {works.workstitle}
          </h2>
        </div>
        {works.works.map((work, index) => (
          <section
            onMouseEnter={() => {
              setHoveredIndex(index);
            }}
            onMouseLeave={() => {
              setHoveredIndex(null);
            }}
            key={index}
            className={`flex gap-4 flex-row items-center  ${index !== len - 1 && "border-b border-[#999696]/30"} px-8 md:px-[32px] 2xl:px-[66px] w-full `}
          >
            {hoveredIndex === index && (
              <div className=" hidden md:flex md:w-[194px] md:h-[120px]  2xl:w-[200px] 2xl:h-[120px] relative border my-2 border-[#999696] ">
                <Image
                  src={work.imageSrc}
                  alt="image"
                  fill
                  sizes="(min-width: 1536px) 200px, 194px"
                  className="object-cover object-center pointer-events-none w-auto h-auto "
                />
              </div>
            )}
            <button
              onClick={() => {
                navigateWithScroll(router, "/projects", work.hash);
              }}
              className={` flex flex-col-reverse gap-5 py-4 md:py-6  2xl:py-8 min-w-[40vw]  `}
            >
              <div className="flex justify-start   ">
                <h3 className="font-menlob text-start font-semibold text-lg md:text-3xl lg:text-4xl 2xl:text-5xl uppercase tracking-[0.05rem] md:tracking-[0.15rem]  ">
                  {work.title}
                </h3>
              </div>
              <div className="md:flex hidden justify-center md:justify-between  ">
                <div className="flex gap-2 md:gap-4 :">
                  {work.serv?.length > 0 &&
                    work.serv.map((service) => (
                      <p
                        key={service}
                        className="capitalize text-sm  font-urbanistl md:font-figtree text-[#525252]  "
                      >
                        {service}
                      </p>
                    ))}
                </div>
                {hoveredIndex === index && (
                  <div className="flex ">
                    {work.stack?.length > 0 &&
                      work.stack.map((stack) => (
                        <p
                          key={stack}
                          className=" text-sm  font-urbanistl md:font-figtree uppercase text-[#525252]  "
                        >
                          -{stack}-
                        </p>
                      ))}
                  </div>
                )}
              </div>
            </button>
          </section>
        ))}
      </div>
      <div className=" px-8 md:px-[32px] 2xl:px-[66px] flex justify-center lg:justify-start pt-8 xl:pt-10 pb-16 lg:pb-20 ">
        <Link
          href="/projects"
          className="blackbtn hover:ring-1 hover:ring-[#525252] px-[24px] py-4 md:py-[30px] text-center font-urbanistr text-sm md:text-[16px] hover:shadow-md active:scale-95"
        >
          <p className=" text-[#525252] "> {works.button} </p>
        </Link>
      </div>
    </div>
  );
}
