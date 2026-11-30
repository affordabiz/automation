import type { CSSProperties } from "react";

/** Palette from the Template 7 WordPress pages (taxprep.me/template-7, /driastaxsolutions). */
export const T7_THEME = {
  "--t7-navy": "#2C366A",
  "--t7-blue": "#3A76B4",
  "--t7-blue-deep": "#2E5F93",
  "--t7-ink": "#080D13",
  "--t7-dark": "#2D2D33",
  "--t7-band": "#D8E2E1",
  "--t7-frame": "#0B2019",
  "--t7-form": "#1A7EFB",
} as CSSProperties;

export const oswald = "font-(family-name:--t7-font-oswald)";
export const poppins = "font-(family-name:--t7-font-poppins)";
export const container = "mx-auto w-full max-w-[1140px] px-5 sm:px-8 xl:px-0";

/** Square blue button in Oswald capitals with an arrow, as on WordPress. */
export const btnBlue = `${oswald} inline-flex min-h-12 items-center justify-center gap-3 bg-(--t7-blue) px-6 py-2.5 text-center text-[1.05rem] font-semibold tracking-wide text-white uppercase transition-colors hover:bg-(--t7-navy) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--t7-blue)`;

export { externalProps, isExternal, telHref } from "../t1/theme";
