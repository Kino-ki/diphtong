"use client";

import { useLanguage } from "@/components/language/LangContext";
import arrow from "@/public/images/servicearrow.svg";
import blackarrow from "@/public/images/blackservicearrow.svg";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { useEffect, useRef } from "react";

export function CtaBtn({ text, href }: { text: string; href: string }) {
  return (
    <Link
      href={href}
      className="border bg-diphblack border-wlite px-[24px] py-4 md:py-[30px] text-center font-urbanistr text-sm md:text-[16px] text-wlite hover:ring-2 ring-wlite active:scale-90  "
    >
      {text}
    </Link>
  );
}

export function LangButton() {
  const { language, handleLanguageChange } = useLanguage();
  return (
    <div className="flex items-center">
      <p className="flex lg:hidden text-lg md:text-xl font font-menlor ">
        Lang:&nbsp;
      </p>

      <button
        className=" flex flex-col justify-center "
        onClick={handleLanguageChange}
      >
        <p className="font-menlor hover:text-diphblack hover:bg-wlite text-lg md:text-xl lg:text-[1.1rem]/5 w-full h-full lg:px-4 2xl:px-4 lg:tracking-[0.25rem] ">
          {language === "EN" ? "FR" : "EN"}
        </p>
      </button>
    </div>
  );
}

gsap.registerPlugin(ScrollTrigger);

export function ContactButton({
  textsize,
  width,
  height,
}: {
  textsize: string;
  width: string;
  height: string;
}) {
  const { language } = useLanguage();
  return (
    <button
      type="button"
      className={`btn flex flex-col justify-center ${height} ${width}`}
    >
      <a href="/contact" className="">
        <p className={`text-wlite  ${textsize}`}>
          {" "}
          {language === "EN" ? "contact me" : "me contacter"}{" "}
        </p>
      </a>
    </button>
  );
}

export function GetAQuoteButton({
  divclass,
  isHovered,
}: {
  divclass: string;
  isHovered: boolean;
}) {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const textRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    if (!buttonRef.current || !textRef.current) return;

    const overlay = buttonRef.current.querySelector(
      "span.absolute",
    ) as HTMLElement;

    if (isHovered) {
      gsap.to(overlay, {
        x: "0%",
        duration: 0.4,
        ease: "power3.out",
      });
      gsap.to(textRef.current, {
        color: "#000000",
        duration: 0.3,
        ease: "power2.out",
      });
    } else {
      gsap.to(overlay, {
        x: "-100%",
        duration: 0.4,
        ease: "power2.out",
      });
      gsap.to(textRef.current, {
        color: "#ffffff",
        duration: 0.3,
        ease: "power2.out",
      });
    }
  }, [isHovered]);

  const { language } = useLanguage();
  return (
    <button
      ref={buttonRef}
      className={` relative overflow-hidden border ${divclass}  border-wlite   `}
    >
      <a
        href="/contact"
        className="  w-full h-full flex justify-between gap-3 "
      >
        <p
          ref={textRef}
          className="relative z-10 text-wlite text-base tracking-wider flex justify-start w-full uppercase font-figtree  py-5"
        >
          {language === "EN" ? "Get a free quote" : "Demander un devis gratuit"}
        </p>
        <Image
          src={isHovered ? blackarrow : arrow}
          width={8}
          height={5}
          alt="arrow"
          className="z-10"
        />
      </a>
      <span className="absolute inset-0 bg-wlite -left-full" />
    </button>
  );
}

export function VisitWebsite({
  href,
  isHovered,
  divClass,
  hoverborder,
  border = "",
}: {
  href: string;
  isHovered: boolean;
  divClass: string;
  hoverborder: string;
  border: string;
}) {
  const { language } = useLanguage();
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const textRef = useRef<HTMLParagraphElement | null>(null);

  return (
    <button
      ref={buttonRef}
      className={` ${divClass} border-2 md:border-[2px]   py-5 px-12 md:px-20  transition-colors ease-in-out duration-200 s ${
        isHovered ? hoverborder : border
      } `}
    >
      <a
        href={href}
        target="_blank"
        className="text-lg md:text-xl 2xl:text-2xl font-figtree "
      >
        {" "}
        <p
          ref={textRef}
          className={`${
            isHovered ? "scale-95" : ""
          } transition-transform ease-in-out duration-200`}
        >
          {language === "EN" ? "Visit Website" : "Voir Site Web"}{" "}
        </p>
      </a>
    </button>
  );
}
