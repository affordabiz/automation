import { Plus } from "lucide-react";
import { RichText } from "../RichText";
import type { TemplateProps } from "../types";
import { container, h2, serif } from "./theme";

/** "FAQ" on the left, the questions in pale boxes on the right. */
export function Faq({ copy }: TemplateProps) {
  const items = copy.faq.items.filter((i) => i.answer.trim() !== "");
  if (items.length === 0) return null;
  return (
    <section id="faq" className="scroll-mt-24 bg-white py-16 lg:py-[60px]">
      <div className={`${container} grid items-start gap-8 lg:grid-cols-[380px_1fr]`}>
        <h2 className={h2}>{copy.faq.heading}</h2>
        <div>
          {items.map((item) => (
            <details key={item.question} className="group -mt-px border border-[#d9d9d9] bg-(--t1-mist)">
              <summary
                className={`${serif} flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-6 text-lg leading-snug font-bold text-(--t1-green-deep) [&::-webkit-details-marker]:hidden`}
              >
                {item.question}
                <span className="grid size-4 shrink-0 place-items-center rounded-full bg-(--t1-orange) text-white transition duration-300 group-open:rotate-45">
                  <Plus className="size-3" strokeWidth={3.5} aria-hidden />
                </span>
              </summary>
              <RichText
                text={item.answer}
                className="space-y-3 px-5 pb-6 leading-[1.7] [&_a]:font-semibold [&_a]:text-(--t1-orange) [&_a]:underline [&_ul]:list-disc [&_ul]:pl-5"
              />
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
