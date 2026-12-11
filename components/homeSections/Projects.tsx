"use client";
import { useLanguage } from "@/components/language/LangContext";
import Image from "next/image";
import gsap from "gsap";
import {
  useRef,
  useState,
  useEffect,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Link from "next/link";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { navigateWithScroll } from "../HelperFunctions";
import { useRouter } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);

function getVerticalSide(
  event: ReactMouseEvent<HTMLElement>,
): "top" | "bottom" {
  const sectionRect = event.currentTarget.getBoundingClientRect();
  const relatedTarget = event.relatedTarget;

  if (
    relatedTarget instanceof Element &&
    !event.currentTarget.contains(relatedTarget)
  ) {
    const relatedRect = relatedTarget.getBoundingClientRect();

    if (relatedRect.bottom <= sectionRect.top) return "top";
    if (relatedRect.top >= sectionRect.bottom) return "bottom";
  }

  return event.clientY < sectionRect.top + sectionRect.height / 2
    ? "top"
    : "bottom";
}

export default function Projects() {
  const { dictionary, language } = useLanguage();
  const router = useRouter();
  const works = dictionary.homepage.projservSection;
  const len = works.works.length;
  const titleRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLDivElement | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const overlayRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeHoverIndexRef = useRef<number | null>(null);
  const pointerPositionRef = useRef<{ x: number; y: number } | null>(null);
  const syncHoverRef = useRef<() => void>(() => {});
  const preloadedImagesRef = useRef<HTMLImageElement[]>([]);
  const swipeStartRef = useRef<{
    pointerId: number;
    x: number;
    y: number;
  } | null>(null);
  const suppressTapRef = useRef(false);
  const suppressTapTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  const handleCarouselPointerDown = (
    event: ReactPointerEvent<HTMLDivElement>,
  ) => {
    if (event.pointerType === "mouse") return;

    if (suppressTapTimeoutRef.current) {
      clearTimeout(suppressTapTimeoutRef.current);
      suppressTapTimeoutRef.current = null;
    }

    suppressTapRef.current = false;
    swipeStartRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
    };
  };

  const handleCarouselPointerMove = (
    event: ReactPointerEvent<HTMLDivElement>,
  ) => {
    const start = swipeStartRef.current;
    if (!start || start.pointerId !== event.pointerId) return;

    if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > 10) {
      suppressTapRef.current = true;
    }
  };

  const finishCarouselPointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (swipeStartRef.current?.pointerId !== event.pointerId) return;
    swipeStartRef.current = null;

    if (suppressTapRef.current) {
      suppressTapTimeoutRef.current = setTimeout(() => {
        suppressTapRef.current = false;
        suppressTapTimeoutRef.current = null;
      }, 500);
    }
  };

  const handleMobileCardClick = (
    event: ReactMouseEvent<HTMLButtonElement>,
    hash: string,
  ) => {
    if (suppressTapRef.current) {
      event.preventDefault();
      event.stopPropagation();
      suppressTapRef.current = false;
      if (suppressTapTimeoutRef.current) {
        clearTimeout(suppressTapTimeoutRef.current);
        suppressTapTimeoutRef.current = null;
      }
      return;
    }

    navigateWithScroll(router, "/projects", hash);
  };

  const revealImageFromSide = (index: number, side: "top" | "bottom") => {
    const overlay = overlayRefs.current[index];
    if (!overlay) return;

    activeHoverIndexRef.current = index;
    setHoveredIndex(index);
    gsap.killTweensOf(overlay);
    gsap.to(overlay, {
      yPercent: side === "top" ? 100 : -100,
      duration: 0.45,
      ease: "power2.out",
    });
  };

  const hideImageFromSide = (index: number, side: "top" | "bottom") => {
    const overlay = overlayRefs.current[index];
    if (!overlay) return;

    if (activeHoverIndexRef.current === index) {
      activeHoverIndexRef.current = null;
    }
    setHoveredIndex((currentIndex) =>
      currentIndex === index ? null : currentIndex,
    );
    gsap.killTweensOf(overlay);
    gsap.set(overlay, {
      yPercent: side === "top" ? 100 : -100,
    });
    gsap.to(overlay, {
      yPercent: 0,
      duration: 0.45,
      ease: "power1.inOut",
    });
  };

  const getRowSide = (index: number, clientY: number) => {
    const row = document.querySelector<HTMLButtonElement>(
      `[data-project-index="${index}"]`,
    );
    if (!row) return "top" as const;

    const rect = row.getBoundingClientRect();
    return clientY < rect.top + rect.height / 2 ? "top" : "bottom";
  };

  const revealImage = (event: ReactMouseEvent<HTMLElement>, index: number) => {
    pointerPositionRef.current = { x: event.clientX, y: event.clientY };
    revealImageFromSide(index, getVerticalSide(event));
  };

  const hideImage = (event: ReactMouseEvent<HTMLElement>, index: number) => {
    pointerPositionRef.current = { x: event.clientX, y: event.clientY };
    hideImageFromSide(index, getVerticalSide(event));
  };

  syncHoverRef.current = () => {
    const pointer = pointerPositionRef.current;
    if (!pointer || window.innerWidth < 1280) return;

    const target = document.elementFromPoint(pointer.x, pointer.y);
    const button = target?.closest<HTMLButtonElement>("[data-project-index]");
    const nextIndex = button ? Number(button.dataset.projectIndex) : null;
    const previousIndex = activeHoverIndexRef.current;
    if (nextIndex === previousIndex) return;

    if (previousIndex !== null) {
      hideImageFromSide(previousIndex, getRowSide(previousIndex, pointer.y));
    }
    if (nextIndex !== null && Number.isInteger(nextIndex)) {
      revealImageFromSide(nextIndex, getRowSide(nextIndex, pointer.y));
    }
  };

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      pointerPositionRef.current = { x: event.clientX, y: event.clientY };
    };
    const syncHover = () => syncHoverRef.current();
    const hoverScrollTrigger = triggerRef.current
      ? ScrollTrigger.create({
          trigger: triggerRef.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: syncHover,
        })
      : null;

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", syncHover, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", syncHover);
      hoverScrollTrigger?.kill();
    };
  }, []);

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
        <div
          role="region"
          aria-label={works.workstitle}
          className="flex w-full min-w-0 max-w-full flex-nowrap snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain mx-8 px-8 pb-4 md:hidden items-start "
          onPointerDown={handleCarouselPointerDown}
          onPointerMove={handleCarouselPointerMove}
          onPointerUp={finishCarouselPointer}
          onPointerCancel={finishCarouselPointer}
        >
          {works.works.map((work) => (
            <button
              key={work.hash}
              onClick={(event) => handleMobileCardClick(event, work.hash)}
              className="w-[80vw] shrink-0 snap-start text-left"
            >
              <div className="relative aspect-[4/3] overflow-hidden border border-[#999696]/30">
                <Image
                  src={work.imageSrc}
                  alt={work.title}
                  fill
                  sizes="80vw"
                  className="object-cover object-center"
                />
              </div>
              <h3 className="mt-4 font-menlob text-xl font-semibold uppercase tracking-[0.05rem] ">
                {work.title}
              </h3>
            </button>
          ))}
        </div>

        <div className="hidden md:contents">
          {works.works.map((work, index) => (
            <button
              data-project-index={index}
              onClick={() => {
                navigateWithScroll(router, "/projects", work.hash);
              }}
              onMouseEnter={(event) => revealImage(event, index)}
              onMouseLeave={(event) => hideImage(event, index)}
              key={index}
              className={`md:grid lg:grid-cols-[1fr_4fr] md:grid-cols-[2fr_3fr] items-center ${index !== len - 1 && "border-b border-[#999696]/20"} px-8 md:px-[32px] 2xl:px-[66px] w-full hover:bg-[#ececec] transition-colors ease-in-out`}
            >
              <div className="relative hidden md:h-[100px] 2xl:h-[162px] w-[194px] overflow-hidden border md:flex 2xl:w-[250px] my-4">
                <Image
                  src={work.imageSrc}
                  alt={work.title}
                  fill
                  sizes="(min-width: 1536px) 200px, 194px"
                  className="pointer-events-none h-auto w-auto object-cover object-center"
                />
                <div
                  ref={(element) => {
                    overlayRefs.current[index] = element;
                  }}
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 z-10 md:hidden xl:flex ${hoveredIndex === index ? "bg-[#ececec]" : "bg-wlite"}`}
                />
              </div>
              <div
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
                    <div className="hidden lg:flex ">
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
              </div>
            </button>
          ))}
        </div>
      </div>
      <div className=" px-8 md:px-[32px] 2xl:px-[66px] flex justify-center lg:justify-start pt-8 xl:pt-10 pb-16 lg:pb-20 ">
        <Link
          href="/projects"
          className="blackbtn shadow-md hover:ring-1 hover:ring-[#525252] px-[24px] py-4 md:py-[30px] text-center font-urbanistr text-sm md:text-[16px] hover:shadow-md active:scale-95"
        >
          <p className=" text-[#525252] "> {works.button} </p>
        </Link>
      </div>
    </div>
  );
}
