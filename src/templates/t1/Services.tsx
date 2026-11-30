import { ClipboardList, FileText, SquarePen } from "lucide-react";
import type { TemplateProps } from "../types";
import { btnOrange, h2, serif } from "./theme";

const ICONS = [FileText, SquarePen, ClipboardList];

/** Pale panel (90% wide, from the left) with the heading, booking button and three divided columns. */
export function Services({ copy }: TemplateProps) {
  const { services } = copy;
  return (
    <section id="services" className="scroll-mt-24">
      <div className="bg-(--t1-pale) px-5 pt-12 sm:px-8 lg:w-[90%] lg:pt-4 lg:pr-0 lg:pl-[10vw]">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:pr-[0.4%]">
          <div className="max-w-[600px] lg:pt-8">
            <h2 className={h2}>{services.heading}</h2>
            <p className="mt-8 text-[0.95rem] leading-[1.8]">{services.intro ?? copy.highlights.join(" | ")}</p>
          </div>
          {services.ctaLabel && (
            <a href="#contact" className={`${btnOrange} self-start lg:min-w-80 lg:py-6`}>
              {services.ctaLabel}
            </a>
          )}
        </div>
        <div className="mt-8 grid md:grid-cols-3 lg:mt-6">
          {services.items.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <article key={item.title} className="border-black/10 px-0 py-6 md:border-r md:px-[30px] md:last:border-r-0 lg:pb-8">
                <Icon className="size-16 text-(--t1-green-deep)" strokeWidth={1.6} aria-hidden />
                <h3 className={`${serif} mt-8 text-[1.9rem] leading-tight font-bold text-(--t1-green)`}>{item.title}</h3>
                <p className="mt-6 leading-[1.8] whitespace-pre-line text-[#666]">{item.body}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
