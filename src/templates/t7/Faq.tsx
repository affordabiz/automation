import { ChevronRight } from "lucide-react";
import { RichText } from "../RichText";
import type { TemplateProps } from "../types";
import { container, oswald, poppins } from "./theme";

/** "Frequently Asked QUESTIONS" (last word blue) and the questions in two columns. */
export function Faq({ copy }: TemplateProps) {
  const items = copy.faq.items.filter((i) => i.answer.trim() !== "");
  if (items.length === 0) return null;
  const words = copy.faq.heading.trim().split(" ");
  const last = words.length > 1 ? words.pop() : "";
  const half = Math.ceil(items.length / 2);
  const columns = [items.slice(0, half), items.slice(half)];
  return (
    <section id="faq" className="scroll-mt-24 bg-white py-16 lg:py-24">
      <div className={container}>
        <h2 className={`${oswald} text-center text-[2.3rem] leading-tight font-bold text-(--t7-dark) uppercase sm:text-5xl`}>
          {words.join(" ")} {last && <span className="text-(--t7-blue)">{last}</span>}
        </h2>
        <div className="mt-12 grid items-start gap-5 md:grid-cols-2">
          {columns.map((col, ci) => (
            <div key={ci} className="space-y-5">
              {col.map((item) => (
                <details key={item.question} className="group rounded-[3px] border border-[#CCCCCC] bg-[#F1F1F1]">
                  <summary
                    className={`${oswald} flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3.5 text-[0.9rem] leading-snug font-medium text-(--t7-ink) uppercase [&::-webkit-details-marker]:hidden`}
                  >
                    {item.question}
                    <ChevronRight className="size-4 shrink-0 transition-transform duration-300 group-open:rotate-90" aria-hidden />
                  </summary>
                  <RichText
                    text={item.answer}
                    className={`${poppins} space-y-3 border-t border-[#CCCCCC] bg-white px-4 py-5 text-[0.9rem] leading-[1.7] text-(--t7-ink) [&_a]:font-semibold [&_a]:text-(--t7-blue) [&_a]:underline [&_ul]:list-disc [&_ul]:pl-5`}
                  />
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
