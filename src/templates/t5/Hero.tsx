import type { CSSProperties } from "react";
import type { TemplateProps } from "../types";
import { BookingForm } from "./BookingForm";
import { RichText } from "../RichText";
import { label, oswald, telHref } from "./theme";
import { NameCredential } from "../shared/NameCredential";

/** Laptop photo fading to white from the left, as on the reference. */
const HERO_BG =
  "bg-white bg-[linear-gradient(125deg,#ffffff_15%,rgba(255,255,255,0)_70%),url('/templates/t5/laptop.jpg')] bg-cover bg-left-bottom";

/** A box value that is an email address or a phone number becomes a link. */
function InfoValue({ value }: { value: string }) {
  const cls = "mt-2 block font-bold break-words whitespace-pre-line text-white";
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
  const titleStyle = look.titleSize ? ({ "--t5-title": `${look.titleSize}px` } as CSSProperties) : undefined;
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
              className={`${oswald} mt-4 text-[2.25rem] leading-[1.15] font-medium break-words whitespace-pre-line text-(--t5-blue) sm:text-[2.9rem] lg:text-(length:--t5-title,100px)`}
            >
              {hero.title}
            </h1>
            <a
              href="#services"
              style={hero.subtitleStyle ? { background: hero.subtitleStyle.background, color: hero.subtitleStyle.color } : undefined}
              className="mt-6 inline-block max-w-full bg-(--t5-yellow) px-5 py-3 text-[clamp(0.7rem,3.3vw,0.85rem)] leading-[1.9] font-semibold tracking-[1.5px] text-(--t5-ink) uppercase transition-colors hover:bg-(--t5-red) hover:text-white sm:px-6 sm:text-base sm:tracking-[3px]"
            >
              <NameCredential text={hero.subtitle} />
            </a>
            <a href={telHref(site.phone)} className={`font-[family-name:var(--t5-font-oswald,var(--t5-font-head))] mt-7 text-4xl leading-none text-(--t5-red) transition hover:text-(--t5-red-deep) sm:text-[2.9rem]`}>
              {site.phone}
            </a>
          </div>
        </div>

        {hero.panel ? (
          // A WordPress page that wrote its own introduction here instead of the booking form.
          <div className="flex flex-col lg:pt-14">
            <div className="bg-(--t5-slate) px-5 py-8 text-center sm:px-10 lg:px-[10%]">
              {hero.panel.headings.map((h) => (
                <p key={h} className="font-[family-name:var(--t5-font-open,var(--t5-font-body))] text-[1.6rem] leading-[1.8] text-white">
                  {h}
                </p>
              ))}
            </div>
            <RichText
              text={hero.panel.body}
              className="flex-1 space-y-4 bg-(--t5-yellow) px-5 py-10 font-[family-name:var(--t5-font-open,var(--t5-font-body))] text-center text-[0.95rem] leading-[1.8] text-[#003366] sm:px-10 lg:px-[12%] lg:py-12 [&_strong]:font-bold"
            />
          </div>
        ) : (
        <div className="flex flex-col lg:pt-14">
          <div className="grid gap-6 bg-(--t5-slate) px-5 py-8 sm:grid-cols-2 sm:px-10 lg:px-[10%] lg:py-10">
            {boxes.map((b) => (
              <div key={b.label} className="min-w-0">
                <h5 className={`${label} text-(--t5-yellow)`}>{b.label}</h5>
                <InfoValue value={b.value} />
              </div>
            ))}
          </div>
          <div className="flex-1 bg-(--t5-yellow) px-5 py-10 sm:px-10 lg:px-[10%] lg:py-12">
            <h2 className={`${oswald} mb-7 text-[2.4rem] leading-[1.15] font-medium text-(--t5-slate) lg:text-5xl`}>{copy.booking?.heading}</h2>
            <BookingForm slug={site.slug} services={copy.services.items.map((s) => s.title)} />
          </div>
        </div>
        )}
      </div>
    </section>
  );
}
