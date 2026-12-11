import type { TemplateProps } from "../types";
import { btnGold, sans, serif, telHref } from "./theme";
import { NameCredential } from "../shared/NameCredential";

const NOTES_PHOTO = "/templates/wp/2020-10-TaxPrep-Graphics-05.jpg";
const FORM_PHOTO = "/templates/wp/2020-10-TaxPrep-Graphics-06.jpg";

/** Green hero with italic Unna text on the left and the WordPress collage on the right. */
export function Hero({ site, copy }: TemplateProps) {
  const { hero } = copy;
  const subtitleColor = hero.subtitleStyle?.color;
  return (
    <section id="home" className="scroll-mt-24 bg-(--t1-green)">
      <div className="grid lg:grid-cols-[57.5fr_42.5fr]">
        <div className="flex flex-col justify-center px-5 py-16 sm:px-10 lg:py-20 lg:pr-12 lg:pl-[17.5%]">
          {hero.eyebrow && <p className={`${serif} text-[1.6rem] leading-tight font-bold text-(--t1-gold) italic sm:text-4xl`}>{hero.eyebrow}</p>}
          <h1 className={`${serif} mt-6 text-[3.4rem] leading-[1.05] break-words whitespace-pre-line text-white italic sm:text-7xl lg:text-[8vw] lg:leading-[1.08] 2xl:text-[7.5rem]`}>
            {hero.title}
          </h1>
          <div className={`${serif} mt-10 space-y-6 text-[1.4rem] leading-[1.25] italic sm:text-[1.875rem] lg:mt-16`}>
            {hero.subtitle && (
              <p style={subtitleColor ? { color: subtitleColor } : undefined} className="text-white">
                <NameCredential text={hero.subtitle} />
              </p>
            )}
            {(hero.servingLine || hero.availability) && (
              <p className="text-white">
                {hero.servingLine}
                {hero.servingLine && hero.availability && <br />}
                {hero.availability}
              </p>
            )}
          </div>
          {hero.ctaLabel && (
            <a href="#about" className={`${btnGold} mt-10 self-start`}>
              {hero.ctaLabel}
            </a>
          )}
        </div>

        <div className="flex flex-col">
          <div className="grid flex-1 sm:grid-cols-2">
            <div className="flex flex-col">
              {/* eslint-disable-next-line @next/next/no-img-element -- collage picture from the WordPress page */}
              <img src={NOTES_PHOTO} alt="Taxes? Refunds? Need help? Call us!" className="aspect-square w-full border-[5px] border-[#333] object-cover" />
              <ul className={`${sans} flex-1 list-disc space-y-0 bg-(--t1-gold) py-8 pr-5 pl-10 text-[0.95rem] leading-[1.45] font-bold text-(--t1-green-deep) sm:pr-10 sm:pl-14 sm:text-lg lg:pt-[3.1vw] lg:pb-[2vw]`}>
                {copy.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col bg-(--t1-sage)">
              <a
                href="#contact"
                className={`${sans} block bg-white px-4 py-10 text-center text-[0.95rem] leading-[1.45] font-bold text-[#2a2a2a] uppercase sm:px-8 lg:py-12`}
              >
                {hero.contactLabel}
                <br />
                <span className="normal-case">{site.phone}</span>
                <br />
                <span className="break-words text-[#2ea3f2]">{site.email}</span>
              </a>
              {hero.badge && (
                <p className={`${serif} bg-(--t1-green) px-5 pt-10 pb-10 text-[1.4rem] leading-[1.25] break-words text-(--t1-gold) uppercase sm:px-8 lg:pt-[5vw] lg:pb-12 lg:text-[2.5vw]`}>
                  {hero.badge}
                </p>
              )}
              <div className="min-h-40 flex-1 border-[5px] border-[#333] bg-cover bg-center" style={{ backgroundImage: `url(${FORM_PHOTO})` }} />
            </div>
          </div>
          <p className={`${sans} flex flex-wrap items-center justify-center gap-x-8 gap-y-1 bg-(--t1-orange) px-5 py-4 text-white`}>
            <a href={telHref(site.phone)} className="hover:underline">
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="break-all hover:underline">
              {site.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
