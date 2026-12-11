import type { CSSProperties } from "react";
import type { TemplateProps } from "../types";
import { NameCredential } from "../shared/NameCredential";
import { BookingForm } from "./BookingForm";
import { label, oswald, telHref } from "./theme";

/** Laptop photo fading to white from the left, as on the reference. */
const HERO_BG =
  "bg-white bg-[linear-gradient(125deg,#ffffff_15%,rgba(255,255,255,0)_70%),url('/templates/t3/laptop.jpg')] bg-cover bg-left-bottom";

/** A box value that is an email address or a phone number becomes a link. */
function InfoValue({ value }: { value: string }) {
  const cls = "mt-2 block font-bold break-words whitespace-pre-line text-(--t3-red)";
  if (/^\S+@\S+\.\S+$/.test(value)) {
    return (
      <a href={`mailto:${value}`} className={`${cls} hover:underline`}>
        {value}
      </a>
    );
  }
  if (/^[\d\s().+-]{7,}$/.test(value)) {
    return (
      <a href={telHref(value)} className={`${cls} hover:underline`}>
        {value}
      </a>
    );
  }
  return <p className={cls}>{value}</p>;
}

export function Hero({ site, copy }: TemplateProps) {
  const { hero } = copy;
  const look = copy.look ?? {};
  const boxes = hero.infoBoxes ?? [
    { label: `${site.fullName},`, value: hero.badge },
    { label: hero.contactLabel, value: site.email },
  ];
  // WordPress set each page's photo size; "auto" shows the picture at its own size.
  const width = look.photoWidth ?? "120px";
  const photoStyle: CSSProperties = width === "auto" ? {} : { width };
  const titleStyle = look.titleSize ? ({ "--t3-title": `${look.titleSize}px` } as CSSProperties) : undefined;
  return (
    <section id="home" className={`scroll-mt-24 ${HERO_BG}`}>
      <div className="mx-auto grid max-w-[1366px] lg:grid-cols-[1.12fr_1fr]">
        <div className="px-5 pt-12 pb-14 sm:px-10 lg:pt-14 lg:pr-10 lg:pb-20 lg:pl-[10%]">
          <div className="flex w-full max-w-[508px] flex-col items-start">
            {/* eslint-disable-next-line @next/next/no-img-element -- shown at the size the WordPress page used */}
            <img
              src={site.photoUrl}
              alt={site.fullName}
              style={photoStyle}
              className={`block h-auto max-w-full border-[5px] border-[#333] bg-white ${look.photoRound ? "aspect-square rounded-full object-cover" : ""}`}
            />
            <h1
              style={titleStyle}
              className={`${oswald} mt-4 text-[2.25rem] leading-[1.15] font-medium break-words whitespace-pre-line text-(--t3-blue) sm:text-[2.9rem] lg:text-(length:--t3-title,100px)`}
            >
              {hero.title}
            </h1>
            <a
              href="#services"
              className="mt-6 inline-block max-w-full bg-(--t3-red) px-5 py-3 text-[clamp(0.7rem,3.3vw,0.85rem)] leading-[1.9] font-semibold tracking-[1.5px] text-white uppercase transition-colors hover:bg-(--t3-red-deep) sm:px-6 sm:text-base sm:tracking-[3px]"
            >
              <NameCredential text={hero.subtitle} />
            </a>
            <a href={telHref(site.phone)} className={`${oswald} mt-7 text-4xl leading-none text-(--t3-red) transition hover:text-(--t3-red-deep) sm:text-[2.9rem]`}>
              {site.phone}
            </a>
          </div>
        </div>

        <div className="flex flex-col lg:pt-14">
          <div className="grid gap-6 bg-(--t3-grey) px-5 py-8 sm:grid-cols-2 sm:px-10 lg:px-[10%] lg:py-10">
            {boxes.map((b) => (
              <div key={b.label} className="min-w-0">
                <h5 className={`${label} text-(--t3-ink)`}>{b.label}</h5>
                <InfoValue value={b.value} />
              </div>
            ))}
          </div>
          <div className="flex-1 bg-(--t3-blue) px-5 py-10 sm:px-10 lg:px-[10%] lg:py-12">
            <h2 className={`${oswald} mb-7 text-[2.4rem] leading-[1.15] font-medium text-white lg:text-5xl`}>{copy.booking?.heading}</h2>
            <BookingForm slug={site.slug} services={copy.services.items.map((s) => s.title)} />
          </div>
        </div>
      </div>
    </section>
  );
}
