import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { TemplateProps } from "../types";
import { container } from "./variant";

const HIGHLIGHT_ICONS = [
  "/templates/t6/store.png",
  "/templates/t6/quality-service.png",
  "/templates/t6/customer-service-agent.png",
  "/templates/t6/expertise.png",
  "/templates/t6/peace.png",
  "/templates/t6/skill.png",
];
const INTRO_IMAGES = ["/templates/t6/document.png", "/templates/t6/danger.png", "/templates/t6/coin.png"];
const SERVICE_ICONS = ["/templates/t6/google-docs-1.png", "/templates/t6/notes.png", "/templates/t6/document.png"];

/** Six outlined boxes on the grey band under the hero. */
export function Highlights({ copy }: TemplateProps) {
  if (copy.highlights.length === 0) return null;
  return (
    <section aria-label="Why choose us" className="bg-(--x-band) px-5 py-7 sm:px-8">
      <ul className="mx-auto grid max-w-[1140px] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
        {copy.highlights.map((h, i) => (
          <li key={h} className="border-2 border-black bg-[#FAFAFA] px-3 pt-3 pb-4 text-[0.78rem] leading-snug text-[#222]">
            <Image unoptimized src={HIGHLIGHT_ICONS[i % HIGHLIGHT_ICONS.length]} alt="" width={30} height={30} className="size-[30px]" />
            <p className="mt-3">{h}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Black band: yellow heading with a white rule, three white notes and the booking button. */
export function Intro({ copy }: TemplateProps) {
  const { intro } = copy;
  return (
    <section id="about" className="scroll-mt-32 bg-black py-16 lg:py-[72px]">
      <div className={container}>
        <div className="text-center">
          <h2 className="inline-block border-b-4 border-white px-6 pb-4 text-[2rem] leading-[1.2] font-bold whitespace-pre-line text-(--x-accent) capitalize sm:text-[2.3rem]">
            {intro.heading}
          </h2>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {intro.cards.map((card, i) => (
            <div key={i} className="border-[3px] border-[#DDDDDD] bg-white px-6 pt-6 pb-8">
              <Image unoptimized src={INTRO_IMAGES[i % INTRO_IMAGES.length]} alt="" width={48} height={48} className="mx-auto size-12" />
              <p className="mt-6 text-[0.85rem] leading-[1.7] text-[#6A6A6F]">{card.body}</p>
            </div>
          ))}
        </div>
        {intro.ctaLabel && (
          <div className="mt-10 flex justify-center">
            <a
              href="#contact"
              className="inline-flex min-h-11 items-center gap-2.5 bg-(--x-accent) px-4 py-2 text-[0.9rem] font-semibold text-black uppercase transition-colors hover:bg-white"
            >
              {intro.ctaLabel}
              <ArrowRight className="size-4" strokeWidth={2.5} aria-hidden />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

/** Grey-green band: black "My Services" box, the arrow and intro line, then three white cards. */
export function Services({ copy }: TemplateProps) {
  const { services } = copy;
  return (
    <section id="services" className="scroll-mt-32 bg-(--x-light) py-14 lg:py-[60px]">
      <div className={container}>
        <div className="grid items-end gap-6 lg:grid-cols-[420px_1fr] lg:gap-12">
          <h2 className="bg-black px-7 pt-8 pb-9 text-[2.6rem] leading-[1.1] font-bold whitespace-pre-line text-(--x-accent) capitalize sm:text-[3.4rem]">{services.heading}</h2>
          <div className="pb-2">
            <Image unoptimized src="/templates/t6/arrow.png" alt="" width={124} height={80} className="h-16 w-auto" />
            <p className="mt-4 text-[0.95rem] leading-[1.75] text-[#222]">{services.intro ?? copy.highlights.join(" | ")}</p>
          </div>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {services.items.map((item, i) => (
            <article key={item.title} className="border-2 border-[#DDDDDD] bg-white px-5 pt-5 pb-7 shadow-[0_6px_18px_-10px_rgba(0,0,0,0.5)]">
              <Image unoptimized src={SERVICE_ICONS[i % SERVICE_ICONS.length]} alt="" width={48} height={48} className="mx-auto size-12" />
              <h3 className="mt-4 text-[1.3rem] leading-tight font-semibold text-black capitalize">{item.title}</h3>
              <p className="mt-3 text-[0.8rem] leading-[1.6] whitespace-pre-line text-[#444]">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
