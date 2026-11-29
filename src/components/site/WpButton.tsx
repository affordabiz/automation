import type { ReactNode } from "react";

/**
 * Buttons as the old TaxPrep.me (Elementor) pages styled them: Roboto 18px medium, 15px corners,
 * 20px padding, and red (#FF0724) on hover. Colours are the site's Elementor global colours.
 */
export const WP_TONES = {
  yellow: "bg-[#FFC107] text-black hover:bg-[#FF0724] hover:text-white",
  /** The red intake button turns yellow on hover, as on the old site. */
  red: "bg-[#FF0724] text-white hover:bg-[#FFC107]",
  black: "bg-black text-white hover:bg-[#FF0724]",
  purple: "bg-[#940076] text-white hover:bg-[#FF0724]",
  green: "bg-[#17CD30] text-black hover:bg-[#FF0724] hover:text-white",
  blue: "bg-[#0074A9] text-white hover:bg-[#FF0724]",
} as const;

export type WpTone = keyof typeof WP_TONES;

export function WpButton({
  href,
  tone,
  children,
  className = "",
}: {
  href: string;
  tone: WpTone;
  children: ReactNode;
  className?: string;
}) {
  const external = /^https?:\/\//.test(href) || href.endsWith(".pdf");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex items-center justify-center rounded-[15px] p-5 text-center text-[15px] leading-[1.4] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black sm:text-lg ${WP_TONES[tone]} ${className}`}
    >
      {children}
    </a>
  );
}
