import type { CSSProperties } from "react";

/** Palette taken from the Template 1 WordPress pages (taxprep.me/template-1, /wcfs). */
export const T1_THEME = {
  "--t1-orange": "#FD7D00",
  "--t1-orange-deep": "#E06F00",
  "--t1-green": "#015351",
  "--t1-green-deep": "#113D3C",
  "--t1-gold": "#FEB336",
  "--t1-gold-text": "#E09900",
  "--t1-icon": "#FC9D01",
  "--t1-pale": "#ECF3F2",
  "--t1-mist": "#EDF3F3",
  "--t1-sage": "#D1DEDC",
  "--t1-mint": "#C5D5CB",
  "--t1-navy": "#283444",
  "--t1-ink": "#06171E",
} as CSSProperties;

/** Unna: the serif used for headings on the WordPress pages. */
export const serif = "font-(family-name:--t1-font-serif)";
/** Source Sans: body text, menu and buttons. */
export const sans = "font-(family-name:--t1-font-sans)";

export const container = "mx-auto w-full max-w-[1080px] px-5 sm:px-8 xl:px-0";
/** Big section headings ("My Services", "FAQ", "Client Forms"): Unna 72px on WordPress. */
export const h2 = `${serif} text-[2.75rem] leading-[1.1] font-normal text-(--t1-green) sm:text-6xl lg:text-[4.5rem]`;

/** Square buttons with bold spaced capitals, as on the WordPress pages. */
const btn = `${sans} inline-flex min-h-12 items-center justify-center px-8 py-3.5 text-center text-[0.8rem] leading-[1.7] font-bold tracking-[4px] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 sm:px-10 sm:text-[0.85rem]`;
export const btnOrange = `${btn} bg-(--t1-orange) text-white hover:bg-(--t1-green) focus-visible:outline-(--t1-orange)`;
export const btnGold = `${btn} bg-(--t1-gold) text-(--t1-green-deep) hover:bg-white focus-visible:outline-(--t1-gold)`;
export const btnGreen = `${btn} bg-(--t1-green) text-white hover:bg-(--t1-orange) focus-visible:outline-white`;

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function isExternal(url: string): boolean {
  return /^https?:\/\//i.test(url);
}

export function externalProps(url: string) {
  return isExternal(url) ? { target: "_blank", rel: "noopener noreferrer" } : {};
}
