import Image from "next/image";
import { CircleDollarSign, Files, TriangleAlert } from "lucide-react";
import type { TemplateProps } from "../types";
import { serif } from "./theme";

const ICONS = [Files, TriangleAlert, CircleDollarSign];

/** Framed photo beside three orange-icon notes; the pale services panel starts behind its lower half. */
export function Intro({ site, copy }: TemplateProps) {
  const { intro } = copy;
  return (
    <section id="about" className="relative scroll-mt-24 bg-white pt-16 lg:pt-10">
      <div aria-hidden className="absolute bottom-0 left-0 hidden h-[52%] w-[90%] bg-(--t1-pale) lg:block" />
      <div className="relative mx-auto grid max-w-[1260px] gap-12 px-5 sm:px-8 lg:grid-cols-[388px_1fr] lg:gap-16 lg:pl-[5.5%] xl:px-[75px]">
        <div className="mx-auto w-full max-w-[388px] border-[40px] border-white bg-white shadow-[0_12px_40px_-6px_rgba(0,0,0,0.25)] sm:border-[50px]">
          <Image unoptimized src={site.photoUrl} alt={site.fullName} width={288} height={432} className="h-auto w-full object-cover" />
        </div>
        <div className="pb-4 lg:pt-6">
          {intro.heading && <h2 className={`${serif} text-[1.6rem] leading-tight font-bold text-(--t1-green)`}>{intro.heading}</h2>}
          <div className="mt-10 grid gap-10 sm:grid-cols-3 sm:gap-8">
            {intro.cards.map((card, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <div key={i} className="text-center">
                  <Icon className="mx-auto size-24 text-(--t1-icon)" strokeWidth={1.5} aria-hidden />
                  <p className="mt-8 leading-[1.6] whitespace-pre-line">{card.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
