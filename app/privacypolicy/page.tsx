"use client";
import { useLanguage } from "@/components/language/LangContext";
import { renderContentItem } from "@/components/HelperFunctions";

export default function PrivacyPolicy() {
  const { dictionary } = useLanguage();
  const privacy = dictionary.privacyPolicy;
  return (
    <div className="pagpadding flex flex-col font-urbanistr gap-8 md:gap-20">
      <div>
        <h1 className="font-akira text-6xl md:text-8xl">{privacy.h1}</h1>
        <p className="italic">{privacy.lastUpdated}</p>
      </div>
      <div className="flex flex-col gap-8">
        {privacy.sections.map((section, index) => (
          <div key={index} className="flex flex-col gap-2">
            <h2 className="font-akira md:text-2xl">{section.h2}</h2>
            <div className="">
              {section.paragraphs.map((paragraph, paragraphIndex) => (
                <p key={`${index}-${paragraphIndex}`}>
                  {Array.isArray(paragraph)
                    ? paragraph.map(renderContentItem)
                    : paragraph}
                </p>
              ))}{" "}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
