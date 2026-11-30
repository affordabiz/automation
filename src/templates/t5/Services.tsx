import Image from "next/image";
import { RichText } from "../RichText";
import type { TemplateProps } from "../types";
import { btnGlass, container, externalProps, h2, oswald, section } from "./theme";

const CARDS = [
  { bg: "bg-(--t5-blue)", icon: "/templates/t5/icon-prep.png" },
  { bg: "bg-(--t5-yellow) text-black! [&_a]:bg-(--t5-slate)/10! [&_a]:text-(--t5-slate)! [&_a]:ring-(--t5-slate)/20! [&_a:hover]:bg-(--t5-slate)! [&_a:hover]:text-white!", icon: "/templates/t5/icon-amended.png" },
  { bg: "bg-(--t5-mauve)", icon: "/templates/t5/icon-delinquent.png" },
];

/** AffordaFinancial design: navy, yellow and coral cards with light buttons. */
const AFS_CARDS = [
  { bg: "bg-(--t5-slate)", icon: "/templates/t5/icon-prep.png" },
  { bg: "bg-(--t5-yellow) text-(--t5-slate)! [&_.card-btn]:bg-white/35! [&_.card-btn]:text-(--t5-slate)! [&_.card-btn:hover]:bg-(--t5-slate)! [&_.card-btn:hover]:text-white!", icon: "/templates/t5/icon-amended.png" },
  { bg: "bg-[#ff5a5f]", icon: "/templates/t5/icon-delinquent.png" },
];

export function Services({ copy }: TemplateProps) {
  const { services } = copy;
  const afs = copy.look?.style === "afs";
  const cards = afs ? AFS_CARDS : CARDS;
  return (
    <section id="services" className={`${section} bg-white`}>
      <div className={container}>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className={h2}>{services.heading}</h2>
          <p className={`mt-4 leading-[2] ${afs ? "font-light text-black" : "text-[#555]"}`}>{services.intro ?? copy.highlights.join(" | ")}</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-12 lg:gap-8">
          {services.items.map((item, i) => {
            const { bg, icon } = cards[i % cards.length];
            const cta = item.cta ?? (services.ctaLabel ? { label: services.ctaLabel, url: "#contact" } : null);
            return (
              <article key={item.title} className={`flex flex-col items-center px-6 py-12 text-center text-white sm:px-8 ${afs ? "rounded-[10px]" : ""} ${bg}`}>
                <Image unoptimized src={icon} alt="" width={128} height={128} className="size-32" />
                <h3 className={`${oswald} mt-6 text-xl font-semibold tracking-[0.5px] uppercase ${afs ? "text-[1.05rem]" : ""}`}>{item.title}</h3>
                {item.body.includes("](") ? (
                  <RichText
                    text={item.body}
                    className={`mt-4 flex-1 space-y-3 leading-[2] [&_a]:underline ${afs ? "font-light" : "font-medium"}`}
                  />
                ) : (
                  <p className={`mt-4 flex-1 leading-[2] whitespace-pre-line ${afs ? "font-light" : "font-medium"}`}>{item.body}</p>
                )}
                {cta && (
                  <a href={cta.url} {...externalProps(cta.url)} className={`${btnGlass} card-btn mt-7 ${afs ? "bg-white/12!" : ""}`}>
                    {cta.label}
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
