"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import SplitText from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "../language/LangContext";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

export default function InterversionSect() {
  const { dictionary } = useLanguage();
  const services = dictionary.homepage.services;
  const sectionRef = useRef<HTMLDivElement>(null);
  const h2ContentRef = useRef<HTMLParagraphElement>(null);
  const servicesSectionRef = useRef<HTMLElement>(null);
  const pointerPositionRef = useRef<{ x: number; y: number } | null>(null);
  const syncHoverRef = useRef<() => void>(() => {});
  const [hoveredServiceIndex, setHoveredServiceIndex] = useState<number | null>(
    null,
  );

  syncHoverRef.current = () => {
    const pointer = pointerPositionRef.current;
    if (!pointer || window.innerWidth < 768) return;

    const target = document.elementFromPoint(pointer.x, pointer.y);
    const row = target?.closest<HTMLElement>("[data-service-index]");
    const index = row ? Number(row.dataset.serviceIndex) : null;
    if (index !== null && !Number.isInteger(index)) return;

    setHoveredServiceIndex((current) => (current === index ? current : index));
  };

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    const syncHover = () => syncHoverRef.current();

    const handleMouseMove = (event: MouseEvent) => {
      pointerPositionRef.current = { x: event.clientX, y: event.clientY };
      syncHover();
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", syncHover, { passive: true });
    window.addEventListener("resize", syncHover, { passive: true });

    const servicesSection = servicesSectionRef.current;
    const scrollTrigger = servicesSection
      ? ScrollTrigger.create({
          trigger: servicesSection,
          start: "top bottom",
          end: "bottom top",
          onUpdate: syncHover,
        })
      : null;

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", syncHover);
      window.removeEventListener("resize", syncHover);
      scrollTrigger?.kill();
    };
  }, []);

  useGSAP(
    () => {
      const text = h2ContentRef.current;
      if (!text) return;

      let hasPlayed = false;
      const split = SplitText.create(text, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit: (self) => {
          if (hasPlayed) {
            gsap.set(self.lines, { yPercent: 0, clearProps: "transform" });
            gsap.set(text, { autoAlpha: 1 });
            return gsap.timeline();
          }

          // Hide the paragraph until each line is clipped and positioned offscreen.
          gsap.set(self.lines, { yPercent: 110 });
          gsap.set(text, { autoAlpha: 1 });

          return gsap
            .timeline({
              scrollTrigger: {
                trigger: text,
                start: "top 85%",
                once: true,
                toggleActions: "play none none none",
                onEnter: () => {
                  hasPlayed = true;
                },
              },
            })
            .to(self.lines, {
              yPercent: 0,
              duration: 0.7,
              stagger: 0.14,
              ease: "power3.out",
              clearProps: "transform",
            });
        },
      });

      return () => split.revert();
    },
    {
      scope: sectionRef,
      dependencies: [services.h2content],
      revertOnUpdate: true,
    },
  );

  return (
    <div
      ref={sectionRef}
      className="md:min-h-[100svh] bg-wlite  pagpadding text-diphblack font-urbanistr flex flex-col gap-8 md:gap-24 xl:gap-8 2xl:gap-16 "
    >
      <section className="flex flex-col gap-4 xl:gap-2 2xl:gap-4">
        <p className="text-graytext underline text-sm md:text-xl uppercase">
          {" "}
          {services.eyebrow}{" "}
        </p>
        <h2 className="md:font-akira  font-urbanistmed text-5xl md:text-[40px]  ">
          {" "}
          {services.h2}{" "}
        </h2>
        <p
          key={services.h2content}
          ref={h2ContentRef}
          className="invisible md:font-akira font-urbanistmed text-4xl md:text-4xl text-[#6A6868] "
        >
          {" "}
          {services.h2content}{" "}
        </p>
      </section>

      <section
        ref={servicesSectionRef}
        className="md:px-0 md:h-[42svh] md:py-0 py-4 flex flex-col justify-center gap-8 md:gap-10 lg:gap-0"
      >
        {services.servarray.map((service, index) => {
          const isHovered = hoveredServiceIndex === index;

          return (
            <div
              key={service.id}
              data-service-index={index}
              className="grid grid-cols-1 md:grid-cols-[2fr_3fr] lg:py-5"
            >
              <div
                aria-hidden="true"
                className={`hidden md:flex justify-start text-3xl transition-colors ease-out duration-75 ${
                  isHovered ? "text-diphblack" : "text-wlite"
                }`}
              >
                {" "}
                &#9679;
              </div>
              <div className="flex flex-wrap gap-x-1">
                <p
                  className={`text-lg font-urbanistmed transition-transform duration-300 ease-out md:text-2xl ${
                    isHovered ? "md:-translate-x-5" : ""
                  }`}
                >
                  {service.h3}
                </p>
                <p
                  className={`text-base transition-transform duration-300 ease-out md:text-xl ${
                    isHovered ? "md:-translate-x-10" : ""
                  }`}
                >
                  {service.content}
                </p>
              </div>
            </div>
          );
        })}
      </section>
      <section className="flex flex-col justify-center  items-center lg:items-start  gap-4 2xl:gap-4 xl:mt-3 md:mt-6  ">
        <p className="text-sm md:text-lg md:text-start text-center">
          {services.closing}
        </p>
        <Link
          href="/contact"
          className="blackbtn hover:ring-1 hover:ring-[#525252] md:px-[24px] py-4 md:py-[30px] text-center font-urbanistr text-sm md:text-[16px] hover:shadow-md active:scale-95"
        >
          <p className=" text-[#525252] "> {services.button} </p>
        </Link>
      </section>
    </div>
  );
}
