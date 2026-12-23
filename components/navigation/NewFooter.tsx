"use client";

import { useLanguage } from "../language/LangContext";
import qrcode from "@/public/images/qr.png";
import linkedin from "@/public/images/ICONS/linkedin.png";
import mail from "@/public/images/ICONS/mail.png";
import Image from "next/image";
import Link from "next/link";
import { useConsent } from "../consent/ConsentProvider";

export default function NewFooter() {
  const { dictionary, language } = useLanguage();
  const { openPreferences } = useConsent();

  const footer = dictionary.footer;

  return (
    <div className="lg:h-[25svh] bg-wlite grid grid-cols-[3fr_3fr] md:grid-cols-3 text-diphblack font font-urbanistr py-4 md:py-10 2xl:px-[66px] px-8 md:px-[32px] border-t-2 border-diphblack">
      <section className="hidden md:flex flex-col justify-between">
        <Link
          href={"https://www.linkedin.com/company/146990880"}
          target="_blank"
          className="pt-1  w-fit"
        >
          <Image src={linkedin} alt="linkedIn logo" width={50} height={50} />
        </Link>
        <div className="flex flex-col lg:flex-row text-graytext text-sm ">
          <Link
            href={footer.privacy.href}
            className="hover:underline hover:text-diphblack "
          >
            {footer.privacy.h2}
          </Link>
          <span> &nbsp;|&nbsp; </span>
          <button
            type="button"
            onClick={openPreferences}
            className="text-left hover:underline hover:text-diphblack"
          >
            {language === "FR"
              ? "Préférences de confidentialité"
              : "Privacy preferences"}
          </button>
        </div>
      </section>
      <section className="hidden md:flex flex-col justify-end items-center">
        <p className="font-akira text-xs lg:text-sm text-center">
          {footer.rights}
        </p>
      </section>
      <section className="hidden md:flex flex-col justify-between items-end">
        <div className="flex items-start ">
          <div>
            <Image src={qrcode} width={120} height={120} alt="qr code" />
          </div>
        </div>
        <p className="font-akira text-base">diphtong</p>
      </section>
      <section className="md:hidden flex flex-col justify-between h-[20svh] pt-4 ">
        <p className="font-akira text-2xl">diphtong </p>
        <p className="font-akira text-[8px] ">{footer.rights}</p>
      </section>
      <section className="md:hidden flex flex-col justify-between items-end ">
        <div className="flex flex-col justify-start gap-1  ">
          <Link
            href={"https://www.linkedin.com/company/146990880"}
            target="_blank"
            className="pt-1  w-fit"
          >
            <Image src={linkedin} alt="linkedIn logo" width={45} height={45} />
          </Link>
          <a
            href="mailto:faiza.fehr.dev@gmail.com"
            target="_blank"
            className="pt-1  w-fit"
          >
            <Image src={mail} alt="linkedIn logo" width={40} height={40} />
          </a>
        </div>
        <div className="flex justify-end text-end">
          <Link href={footer.privacy.href} className="text-graytext text-xs ">
            {footer.privacy.h2}
          </Link>
        </div>
        <button
          type="button"
          onClick={openPreferences}
          className="text-right text-xs text-graytext hover:underline"
        >
          {language === "FR"
            ? "Préférences de confidentialité"
            : "Privacy preferences"}
        </button>
      </section>
    </div>
  );
}
