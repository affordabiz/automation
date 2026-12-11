import Image from "next/image";
import type { TemplateProps } from "../types";
import { btnBlue, oswald, poppins } from "./theme";
import { NameCredential } from "../shared/NameCredential";

const DEFAULT_BG = "/templates/t7/hero.jpg";

/** Desk photo with the round portrait and centred white text, as on WordPress. */
export function Hero({ site, copy }: TemplateProps) {
  const { hero } = copy;
  const bg = copy.look?.heroImage || DEFAULT_BG;
  return (
    <section id="home" className="relative scroll-mt-24 bg-(--t7-blue) bg-cover bg-center" style={{ backgroundImage: `url(${bg})` }}>
      <div aria-hidden className="absolute inset-0 bg-black/45" />
      <div className={`${poppins} relative mx-auto flex max-w-[1140px] flex-col items-center px-5 pt-14 pb-36 text-center text-white sm:pb-40 lg:pt-20 lg:pb-44`}>
        <Image
          unoptimized
          priority
          src={site.photoUrl}
          alt={site.fullName}
          width={360}
          height={360}
          className="size-56 rounded-full object-cover sm:size-72 lg:size-[22rem]"
        />
        {hero.subtitle && <p className="mt-6 text-[1.25rem] leading-snug font-medium sm:text-[1.6rem]"><NameCredential text={hero.subtitle} /></p>}
        <h1 className="mt-2 text-[2.6rem] leading-[1.1] font-semibold break-words capitalize sm:text-6xl lg:text-[4.3rem]">{hero.title}</h1>
        {(hero.servingLine || hero.availability) && (
          <p className="mt-3 text-[1.05rem] font-light capitalize sm:text-[1.2rem]">
            {hero.servingLine}
            {hero.servingLine && hero.availability && <br />}
            {hero.availability}
          </p>
        )}
        {hero.ctaLabel && (
          <a href="#about" className={`${btnBlue} ${oswald} mt-6 px-5 text-xl! font-medium! normal-case!`}>
            {hero.ctaLabel}
          </a>
        )}
      </div>
    </section>
  );
}
