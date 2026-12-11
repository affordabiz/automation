import Image from "next/image";
import type { TemplateProps } from "../types";
import { container } from "./variant";
import { NameCredential } from "../shared/NameCredential";

/** Black hero: name, cash-advance line, yellow business name and button on the left; the photo on the right. */
export function Hero({ site, copy }: TemplateProps) {
  const { hero } = copy;
  const serving = [hero.servingLine, hero.availability].filter(Boolean).join(" ");
  return (
    <section id="home" className="scroll-mt-32 bg-black text-white">
      <div className={`${container} grid items-center gap-10 py-14 sm:py-16 lg:grid-cols-[1fr_400px] lg:gap-16 lg:py-[86px]`}>
        <div className="min-w-0">
          <p className="text-[clamp(1.1rem,6vw,1.6rem)] leading-[1.25] font-semibold whitespace-pre-line capitalize sm:text-[2.1rem]"><NameCredential text={hero.subtitle} /></p>
          {hero.eyebrow && <p className="mt-4 text-base sm:text-lg">{hero.eyebrow}</p>}
          <h1 className="mt-4 text-[2.9rem] leading-[1.05] font-bold break-words text-(--x-accent) capitalize sm:text-6xl lg:text-[4.1rem]">{hero.title}</h1>
          {serving && <p className="mt-5 max-w-xl text-base leading-[1.45] sm:text-lg">{serving}</p>}
          {hero.ctaLabel && (
            <a
              href="#about"
              className="mt-5 inline-flex min-h-10 items-center bg-(--x-accent) px-4 py-2 text-[0.95rem] font-medium text-white transition-colors hover:bg-white hover:text-black"
            >
              {hero.ctaLabel}
            </a>
          )}
        </div>
        <div className="mx-auto w-full max-w-[400px]">
          <Image unoptimized priority src={site.photoUrl} alt={site.fullName} width={400} height={600} className="h-auto w-full object-cover" />
        </div>
      </div>
    </section>
  );
}
