"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { LangButton } from "../Buttons";
import logo from "@/public/images/brushcirc.png";
import { useLanguage } from "../language/LangContext";
import Link from "next/link";

export default function NavBar() {
  const pathname = usePathname();
  const { dictionary } = useLanguage();
  const {
    navbar: { collab, contact, proj },
  } = dictionary;

  return (
    <div
      id="navbar"
      key={pathname}
      className={`fixed top-0 z-40 w-full  text-wlite px-5 2xl:pl-5 pr-3 2xl:text-[1.1rem]/5 font-menlor uppercase lg:flex hidden mix-blend-difference lg:justify-between   tracking-[0.25rem]`}
    >
      <Link href="/home" className="mix-blend-difference">
        <Image src={logo} width={55} height={60} alt="diphtong logo" />
      </Link>
      <div className="flex justify-end w-full items-center">
        <ul className="flex  ">
          <li className="hover:bg-wlite hover:text-diphblack">
            <a href="/collaboration" className=" px-4 2xl:px-6">
              {collab}{" "}
            </a>
          </li>
          <li className="hover:bg-wlite hover:text-diphblack">
            <a href="/projects" className="px-4 2xl:p-6">
              {proj}{" "}
            </a>
          </li>

          <li className="hover:bg-wlite hover:text-diphblack">
            <a href="/contact" className="px-4 2xl:p-6">
              {contact}{" "}
            </a>
          </li>
        </ul>
        <div className="flex flex-col justify-center  ">
          <LangButton />
        </div>
      </div>
    </div>
  );
}
