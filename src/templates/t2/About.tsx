import Image from "next/image";
import type { TemplateProps } from "../types";
import { container, display } from "./theme";

/** The mint panel that overlaps the hero: heading, portrait and the three services. */
export function About({ site, copy }: TemplateProps) {
  // Older WordPress pages showed a large photo inside the panel instead of one overlapping the hero.
  const panelPhoto = copy.look?.photo === "panel";
  return (
    <section className="relative bg-white">
      {/* The hero photo continues behind the top of the panel, as on the reference. */}
      <div className={`${container} relative z-10 -mt-[6.5rem]`}>
        <div
          id="services"
          className={`relative scroll-mt-24 rounded-2xl bg-(--t2-mint) px-5 pt-10 pb-12 sm:px-10 lg:px-14 lg:pb-14 ${panelPhoto ? "lg:pt-6" : "lg:pt-24"}`}
        >
          <div
            className={
              panelPhoto
                ? "mx-auto mb-8 w-56 sm:w-64 lg:float-right lg:mb-6 lg:ml-10 lg:w-[30%]"
                : "mx-auto mb-8 w-44 sm:w-52 lg:absolute lg:-top-[4.5rem] lg:right-14 lg:mb-0 lg:w-56"
            }
          >
            <div className="relative aspect-square overflow-hidden rounded-xl border-[5px] border-(--t2-sand) bg-(--t2-sand) shadow-[0_2px_18px_rgba(0,0,0,0.3)]">
              <Image
                unoptimized
                fill
                src={site.photoUrl}
                alt="Tax Preparer Portrait"
                className="object-cover object-top"
                sizes="14rem"
              />
            </div>
          </div>
          <h2
            className={`${display} text-center text-[2rem] leading-[1.15] font-black text-(--t2-navy) sm:text-[2.6rem] lg:text-left lg:text-[2.75rem] ${panelPhoto ? "lg:pt-4" : "lg:pr-64"}`}
          >
            {copy.intro.heading.replace(/(Cash Advance)\s+/, "$1\n")
              .split("\n")
              .map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
          </h2>

          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8 lg:mt-16 lg:clear-both">
            {copy.services.items.map((item) => (
              <article key={item.title}>
                <h3 className={`${display} border-b-2 border-(--t2-navy) pb-6 text-[1.4rem] font-black text-(--t2-navy)`}>
                  {item.title}
                </h3>
                <p className="mt-6 text-[1.05rem] leading-[1.55] text-[#666]">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
