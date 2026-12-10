import Link from "next/link";
import { useLanguage } from "../language/LangContext";

export default function InterversionSect() {
  const { dictionary } = useLanguage();
  const services = dictionary.homepage.services;
  return (
    <div className="md:min-h-[100svh] bg-wlite  pagpadding text-diphblack font-urbanistr flex flex-col gap-8 md:gap-24 xl:gap-8 2xl:gap-16 ">
      <section className="flex flex-col gap-4 xl:gap-2 2xl:gap-4">
        <p className="text-graytext underline text-sm md:text-xl uppercase">
          {" "}
          {services.eyebrow}{" "}
        </p>
        <h2 className="md:font-akira  font-urbanistmed text-5xl md:text-[40px]  ">
          {" "}
          {services.h2}{" "}
        </h2>
        <p className="md:font-akira font-urbanistmed text-4xl md:text-4xl text-[#6A6868] ">
          {" "}
          {services.h2content}{" "}
        </p>
      </section>

      <section className="md:px-0 md:h-[42svh] md:py-0 py-4 flex flex-col justify-center gap-8 md:gap-10">
        {services.servarray.map((service) => (
          <div
            key={service.id}
            className="group grid grid-cols-1 md:grid-cols-[2fr_3fr]"
          >
            <div
              aria-hidden="true"
              className="hidden md:flex justify-start text-wlite group-hover:text-diphblack text-3xl transition-colors ease-out duration-75"
            >
              {" "}
              &#9679;
            </div>
            <div className="flex flex-wrap gap-x-1">
              <p className="text-lg font-urbanistmed  transition-transform duration-300 ease-out md:text-2xl md:group-hover:-translate-x-5">
                {service.h3}
              </p>
              <p className="text-base transition-transform duration-300 ease-out md:text-xl md:group-hover:-translate-x-10">
                {service.content}
              </p>
            </div>
          </div>
        ))}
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
