import Image from "next/image";
import { ArrowRight, BookOpen, DollarSign, TriangleAlert } from "lucide-react";
import type { TemplateProps } from "../types";
import { btnBlue, container, oswald, poppins } from "./theme";

const HIGHLIGHT_ICONS = [
  "/templates/t6/store.png",
  "/templates/t6/quality-service.png",
  "/templates/t6/customer-service-agent.png",
  "/templates/t6/expertise.png",
  "/templates/t6/peace.png",
  "/templates/t6/skill.png",
];
const INTRO_ICONS = [BookOpen, TriangleAlert, DollarSign];
const SERVICE_ICONS = ["/templates/t6/google-docs-1.png", "/templates/t6/contract.png", "/templates/t6/document-1.png"];

/** Six outlined boxes overlapping the bottom of the hero. */
export function Highlights({ copy }: TemplateProps) {
  if (copy.highlights.length === 0) return null;
  return (
    <section aria-label="Why choose us" className="relative z-10 -mt-24 px-5 sm:px-8">
      <ul className={`${poppins} mx-auto grid max-w-[1080px] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5`}>
        {copy.highlights.map((h, i) => (
          <li key={h} className="border-2 border-(--t7-blue) bg-[#FAFAFA] px-3 pt-3 pb-4 text-[0.8rem] leading-snug text-(--t7-ink)">
            <Image unoptimized src={HIGHLIGHT_ICONS[i % HIGHLIGHT_ICONS.length]} alt="" width={32} height={32} className="size-8" />
            <p className="mt-3">{h}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Blue two-line heading, three outlined notes and the booking button. */
export function Intro({ copy }: TemplateProps) {
  const { intro } = copy;
  return (
    <section id="about" className="scroll-mt-24 bg-white pt-16 pb-16 lg:pt-20">
      <div className={container}>
        <h2 className={`${oswald} mx-auto max-w-xl text-center text-[2.4rem] leading-[1.15] font-bold whitespace-pre-line text-(--t7-blue) capitalize sm:text-5xl`}>{intro.heading}</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {intro.cards.map((card, i) => {
            const Icon = INTRO_ICONS[i % INTRO_ICONS.length];
            return (
              <div key={i} className="border-[3px] border-[#DDDDDD] bg-white px-6 pt-5 pb-7">
                <Icon
                  className={`mx-auto size-10 ${Icon === DollarSign ? "text-(--t7-blue)" : "fill-(--t7-blue) text-white"}`}
                  strokeWidth={Icon === DollarSign ? 3 : 1.5}
                  aria-hidden
                />
                <p className={`${poppins} mt-5 text-[0.95rem] leading-[1.45] text-(--t7-ink)`}>{card.body}</p>
              </div>
            );
          })}
        </div>
        {intro.ctaLabel && (
          <div className="mt-12 flex justify-center">
            <a href="#contact" className={btnBlue}>
              {intro.ctaLabel}
              <ArrowRight className="size-5" strokeWidth={2.5} aria-hidden />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

/** Navy band with the centred heading and three white outlined cards. */
export function Services({ copy }: TemplateProps) {
  const { services } = copy;
  return (
    <section id="services" className="scroll-mt-24 bg-(--t7-navy) py-16 lg:py-20">
      <div className={container}>
        <h2 className={`${oswald} text-center text-[2.6rem] leading-[1.1] font-bold text-white capitalize sm:text-[3.3rem]`}>{services.heading}</h2>
        <p className={`${poppins} mx-auto mt-4 max-w-4xl text-center text-[0.95rem] leading-[1.75] text-[#EDEDED] sm:text-base`}>
          {services.intro ?? copy.highlights.join(" | ")}
        </p>
        <div className="mt-6 grid gap-8 md:grid-cols-3 md:gap-9">
          {services.items.map((item, i) => (
            <article key={item.title} className="border-2 border-[#DDDDDD] bg-white px-4 pt-5 pb-8 text-center">
              <Image unoptimized src={SERVICE_ICONS[i % SERVICE_ICONS.length]} alt="" width={56} height={56} className="mx-auto size-14" />
              <h3 className={`${oswald} mt-6 text-[1.5rem] leading-tight font-semibold text-(--t7-ink) capitalize`}>{item.title}</h3>
              <p className={`${poppins} mt-3 text-[0.82rem] leading-[1.6] whitespace-pre-line text-(--t7-ink)`}>{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
