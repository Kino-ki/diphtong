"use client";

import { useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import SplitText from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "../language/LangContext";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

export default function MoreToCome() {
  const { dictionary } = useLanguage();
  const moretocome = dictionary.projectsPage.moretocome;
  const headingRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const heading = headingRef.current;
      if (!heading) return;

      let hasPlayed = false;
      const split = SplitText.create(heading, {
        type: "lines,chars",
        mask: "lines",
        autoSplit: true,
        reduceWhiteSpace: false,
        onSplit: (self) => {
          if (hasPlayed) {
            gsap.set(self.chars, { yPercent: 0, clearProps: "transform" });
            gsap.set(heading, { autoAlpha: 1 });
            return gsap.timeline();
          }

          gsap.set(self.chars, { yPercent: 110 });
          gsap.set(heading, { autoAlpha: 1 });

          return gsap
            .timeline({
              scrollTrigger: {
                trigger: heading,
                start: "top 45%",
                markers: false,
                once: true,
                toggleActions: "play none none none",
                onEnter: () => {
                  hasPlayed = true;
                },
              },
            })
            .to(self.chars, {
              yPercent: 0,
              duration: 0.8,
              stagger: 0.06,
              ease: "power2.out",
              clearProps: "transform",
            });
        },
      });

      return () => split.revert();
    },
    { dependencies: [moretocome.h2], revertOnUpdate: true },
  );

  return (
    <div className="h-full pagpadding">
      <h2
        key={moretocome.h2}
        ref={headingRef}
        className="invisible font-akira text-5xl md:text-8xl lg:text-7xl 2xl:text-8xl text-center lg:pt-20"
      >
        {" "}
        {moretocome.h2}{" "}
      </h2>
    </div>
  );
}
