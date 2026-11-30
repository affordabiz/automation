import { Plus } from "lucide-react";
import { RichText } from "../RichText";
import type { TemplateProps } from "../types";
import { container } from "./variant";

/** Black band with the yellow heading and outlined question rows. */
export function Faq({ copy }: TemplateProps) {
  const items = copy.faq.items.filter((i) => i.answer.trim() !== "");
  if (items.length === 0) return null;
  return (
    <section id="faq" className="scroll-mt-32 bg-black py-16 lg:py-20">
      <div className={container}>
        <div className="text-center">
          <h2 className="inline-block border-b-4 border-white px-10 pb-4 text-[2rem] leading-tight font-bold text-(--x-accent) capitalize sm:text-[2.3rem]">
            {copy.faq.heading}
          </h2>
        </div>
        <div className="mx-auto mt-6 max-w-[920px] space-y-4">
          {items.map((item) => (
            <details key={item.question} className="group rounded-[3px] border border-[#6E3E6E] text-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-2.5 py-1.5 text-base leading-snug font-medium sm:text-[1.15rem] [&::-webkit-details-marker]:hidden">
                {item.question}
                <Plus className="size-4 shrink-0 transition-transform duration-300 group-open:rotate-45" strokeWidth={3} aria-hidden />
              </summary>
              <RichText
                text={item.answer}
                className="space-y-3 border-t border-[#6E3E6E] bg-white px-4 py-5 text-[0.9rem] leading-[1.7] text-[#222] [&_a]:font-semibold [&_a]:underline [&_ul]:list-disc [&_ul]:pl-5"
              />
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
