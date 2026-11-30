import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { TemplateProps } from "../types";
import { container, externalProps } from "./variant";

const formBtn =
  "inline-flex min-h-10 max-w-full items-center justify-center gap-2.5 bg-(--x-accent) px-4 py-2 text-center text-[0.85rem] leading-snug font-semibold text-black uppercase transition-colors hover:bg-black hover:text-(--x-accent)";

/** White card on black: yellow heading with a black rule, two outlined groups and the button box below. */
export function ClientForms({ copy }: TemplateProps) {
  const { forms } = copy;
  return (
    <section id="forms" className="scroll-mt-32 bg-black pt-2 pb-16 lg:pb-14">
      <div className={container}>
        <div className="bg-white px-5 py-8 shadow-[0_0_18px_rgba(255,255,255,0.35)] sm:px-12 lg:py-10">
          <div className="text-center">
            <h2 className="inline-block border-b-4 border-black px-10 pb-4 text-[2.4rem] leading-tight font-bold text-(--x-accent) capitalize sm:text-[3rem]">
              {forms.heading}
            </h2>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {forms.groups.map((g) => (
              <div key={g.heading} className="flex flex-col items-center border-2 border-[#C8C8C8] px-4 pt-6 pb-8 text-center">
                <Image unoptimized src="/templates/t6/document.png" alt="" width={48} height={48} className="size-12" />
                <h3 className="mt-5 text-[1.15rem] leading-[1.4] font-semibold whitespace-pre-line text-black capitalize sm:text-[1.25rem]">{g.heading}</h3>
                <div className="mt-5 flex w-full flex-col items-center gap-4">
                  {g.links.map((l) => (
                    <a key={l.label} href={l.url} {...externalProps(l.url)} className={formBtn}>
                      {l.label.trim()}
                      <ArrowRight className="size-4 shrink-0" strokeWidth={2.5} aria-hidden />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {forms.portalLink && (
            <div className="mt-6 flex justify-center border-2 border-[#C8C8C8] px-4 py-7">
              <a href={forms.portalLink.url} {...externalProps(forms.portalLink.url)} className={formBtn}>
                {forms.portalLink.label}
                <ArrowRight className="size-4 shrink-0" strokeWidth={2.5} aria-hidden />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
