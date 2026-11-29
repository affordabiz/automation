import type { TemplateProps } from "../types";
import { btnSquare, container, display, externalProps, h2 } from "./theme";

/**
 * Client Forms as on the WordPress page: a sage panel, two columns each with an underlined heading
 * and square navy buttons, and an optional centred button under both.
 */
export function ClientForms({ copy }: TemplateProps) {
  const { forms } = copy;
  return (
    <section id="forms" className="scroll-mt-24 bg-white py-14 sm:py-16 lg:py-20">
      <div className={container}>
        <div className="bg-(--t2-mint) px-5 py-12 sm:px-[50px] lg:py-14">
          <h2 className={`${h2} text-center`}>{forms.heading}</h2>

          <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-[5.5%]">
            {forms.groups.map((g) => (
              <div key={g.heading} className="flex flex-col items-center">
                <h3
                  className={`${display} w-full border-b-2 border-(--t2-navy) pb-2.5 text-center text-[1.375rem] leading-[0.9] font-black whitespace-pre-line text-(--t2-navy)`}
                >
                  {g.heading}
                </h3>
                <div className="mt-5 flex w-full flex-col items-center gap-[15px]">
                  {g.links.map((l) => (
                    <a key={l.label} href={l.url} {...externalProps(l.url)} className={`${btnSquare} w-full max-w-[460px]`}>
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {forms.portalLink && (
            <div className="mt-[15px] flex justify-center md:mt-8">
              <a href={forms.portalLink.url} {...externalProps(forms.portalLink.url)} className={`${btnSquare} w-full sm:w-auto`}>
                {forms.portalLink.label}
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
