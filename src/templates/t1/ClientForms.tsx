import { FileText, SquarePen } from "lucide-react";
import type { TemplateProps } from "../types";
import { btnOrange, externalProps, h2, serif } from "./theme";

const ICONS = [FileText, SquarePen];

/** Pale panel (90% wide, from the right) with two divided columns of orange buttons and the centred button bar. */
export function ClientForms({ copy }: TemplateProps) {
  const { forms } = copy;
  return (
    <section id="forms" className="scroll-mt-24 bg-white">
      <div className="bg-(--t1-pale) px-5 py-14 sm:px-8 lg:ml-auto lg:w-[90%] lg:pt-12 lg:pr-[10vw] lg:pb-14 lg:pl-0">
        <h2 className={`${h2} text-center`}>{forms.heading}</h2>
        <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-0">
          {forms.groups.map((g, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <div key={g.heading} className="flex flex-col items-center border-black/10 text-center md:px-[50px] md:pt-5 md:first:border-r">
                <Icon className="size-16 text-(--t1-green-deep)" strokeWidth={1.6} aria-hidden />
                <h3 className={`${serif} mt-8 max-w-md text-[1.9rem] leading-[1.2] font-bold text-(--t1-green)`}>{g.heading}</h3>
                <div className="mt-10 flex w-full flex-col items-center gap-4">
                  {g.links.map((l) => (
                    <a key={l.label} href={l.url} {...externalProps(l.url)} className={`${btnOrange} max-w-full`}>
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        {forms.portalLink && (
          <div className="mx-auto flex max-w-[874px] justify-center bg-(--t1-mint) px-5 py-5 sm:px-[50px]">
            <a
              href={forms.portalLink.url}
              {...externalProps(forms.portalLink.url)}
              className="inline-flex min-h-12 max-w-full items-center justify-center bg-(--t1-navy) px-10 py-3 text-center font-(family-name:--t1-font-block) text-[1.05rem] leading-snug font-black tracking-[2px] text-white uppercase transition-colors hover:bg-(--t1-orange)"
            >
              {forms.portalLink.label}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
