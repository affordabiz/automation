import type { TemplateProps } from "../types";
import { btnNavy, container, display, externalProps, h2 } from "./theme";

export function ClientForms({ copy }: TemplateProps) {
  const { forms } = copy;
  return (
    <section id="forms" className="scroll-mt-24 bg-white py-14 sm:py-16 lg:py-20">
      <div className={container}>
        <div className="overflow-hidden rounded-2xl shadow-[0_24px_60px_-40px_rgba(0,0,0,0.6)]">
          <div className="bg-(--t4-cyan) px-5 py-6 lg:py-7">
            <h2 className={`${h2} text-center text-white`}>{forms.heading}</h2>
          </div>

          <div className="grid gap-10 bg-(--t4-grey) px-5 py-10 sm:px-10 md:grid-cols-2 md:gap-12 lg:px-14 lg:py-12">
            {forms.groups.map((g) => (
              <div key={g.heading} className="flex flex-col">
                <h3
                  className={`${display} border-b-2 border-[#333] pb-5 text-center text-[1.2rem] leading-[1.6] font-normal whitespace-pre-line text-[#283444]`}
                >
                  {g.heading}
                </h3>
                <div className="mt-6 flex flex-col items-center gap-3">
                  {g.links.map((l) => (
                    <a
                      key={l.label}
                      href={l.url}
                      {...externalProps(l.url)}
                      className={`${display} inline-flex min-h-12 max-w-full items-center justify-center bg-(--t4-cyan) px-6 py-2.5 text-center text-[0.9rem] leading-tight font-semibold tracking-[1.5px] text-white uppercase transition-colors hover:bg-(--t4-crimson) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {forms.portalLink && (

            <div className="flex justify-center bg-(--t4-mint) px-5 py-7">
              <a href={forms.portalLink.url} {...externalProps(forms.portalLink.url)} className={`${btnNavy} w-full sm:w-auto sm:min-w-[24rem]`}>
                {forms.portalLink.label}
              </a>
            </div>

          )}
        </div>
      </div>
    </section>
  );
}
