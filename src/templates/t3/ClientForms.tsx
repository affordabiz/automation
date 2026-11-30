import Image from "next/image";
import type { TemplateProps } from "../types";
import { btnNavy, container, externalProps, h2, oswald, section } from "./theme";

const CARDS = [
  { bg: "bg-(--t3-blue)", icon: "/templates/t3/icon-documents.png" },
  { bg: "bg-(--t3-mauve)", icon: "/templates/t3/icon-compliance.png" },
];

export function ClientForms({ copy }: TemplateProps) {
  const { forms } = copy;
  return (
    <section id="forms" className={`${section} bg-white pt-4! sm:pt-6! lg:pt-8!`}>
      <div className={container}>
        <h2 className={`${h2} text-center`}>{forms.heading}</h2>
        <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2 lg:gap-8">
          {forms.groups.map((g, i) => {
            const { bg, icon } = CARDS[i % CARDS.length];
            return (
              <article key={g.heading} className={`flex flex-col items-center px-6 py-12 text-center text-white sm:px-10 ${bg}`}>
                <Image unoptimized src={icon} alt="" width={128} height={128} className="size-32" />
                <h3 className={`${oswald} mt-6 max-w-sm text-lg leading-snug font-semibold tracking-[0.5px] uppercase`}>{g.heading}</h3>
                <div className="mt-7 flex w-full flex-col items-center gap-3">
                  {g.links.map((l) => (
                    <a
                      key={l.label}
                      href={l.url}
                      {...externalProps(l.url)}
                      className="inline-flex min-h-12 max-w-full items-center justify-center bg-white/20 px-6 py-2.5 text-center text-[0.78rem] leading-[1.7] font-semibold tracking-[3px] uppercase transition-colors duration-200 hover:bg-white hover:text-(--t3-ink) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-[0.85rem]"
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
        {forms.portalLink && (
          <div className="mx-auto mt-6 flex justify-center bg-(--t3-mint) px-5 py-7">
            <a href={forms.portalLink.url} {...externalProps(forms.portalLink.url)} className={`${btnNavy} w-full sm:w-auto`}>
              {forms.portalLink.label}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
