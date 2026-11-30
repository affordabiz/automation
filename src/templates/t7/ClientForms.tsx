import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { TemplateProps } from "../types";
import { container, externalProps, oswald } from "./theme";

const ICONS = ["/templates/t6/document-1.png", "/templates/t6/contract.png"];

const formBtn =
  "inline-flex min-h-[52px] max-w-full items-center justify-center gap-3 border-2 border-white bg-(--t7-blue) px-5 py-2 text-center font-(family-name:--t7-font-albert) text-[1.05rem] leading-snug font-semibold text-white uppercase transition-colors hover:bg-white hover:text-(--t7-navy) sm:text-lg";

/** Navy band: underlined heading, two outlined groups of blue buttons and the button box below. */
export function ClientForms({ copy }: TemplateProps) {
  const { forms } = copy;
  return (
    <section id="forms" className="scroll-mt-24 bg-(--t7-navy) py-16 lg:py-[72px]">
      <div className={container}>
        <div className="text-center">
          <h2 className={`${oswald} inline-block border-b-4 border-[#E5E5E5] px-8 pb-3 text-[2.75rem] leading-[1.1] font-bold text-white capitalize sm:text-[3.7rem]`}>
            {forms.heading}
          </h2>
        </div>
        <div className="mx-auto mt-10 grid max-w-[1120px] gap-5 md:grid-cols-2">
          {forms.groups.map((g, i) => (
            <div key={g.heading} className="flex flex-col items-center rounded-md border-2 border-[#B7B7B785] px-4 pt-8 pb-8 text-center">
              <Image unoptimized src={ICONS[i % ICONS.length]} alt="" width={56} height={56} className="size-14 opacity-90 brightness-0 invert" />
              <h3 className={`${oswald} mt-6 text-[1.55rem] leading-[1.25] font-bold whitespace-pre-line text-white capitalize`}>{g.heading}</h3>
              <div className="mt-5 flex w-full flex-col items-center gap-5">
                {g.links.map((l) => (
                  <a key={l.label} href={l.url} {...externalProps(l.url)} className={formBtn}>
                    {l.label.trim()}
                    <ArrowRight className="size-5 shrink-0" strokeWidth={2.5} aria-hidden />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
        {forms.portalLink && (
          <div className="mx-auto mt-12 flex max-w-[1100px] justify-center rounded-md border-2 border-[#B7B7B785] px-4 py-5">
            <a href={forms.portalLink.url} {...externalProps(forms.portalLink.url)} className={formBtn}>
              {forms.portalLink.label}
              <ArrowRight className="size-5 shrink-0" strokeWidth={2.5} aria-hidden />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
