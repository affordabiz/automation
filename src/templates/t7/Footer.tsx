import type { ReactNode } from "react";
import type { TemplateProps } from "../types";

const FOOTER_BG =
  "bg-[#f9f3e8] bg-[linear-gradient(180deg,rgba(249,243,232,0.85)_0%,rgba(249,243,232,0.9)_100%),url('/templates/t3/coins.jpg')] bg-cover bg-center";
const BRAND = "TaxPrep.me";

function linkBrand(text: string): ReactNode[] {
  return text.split(BRAND).flatMap((part, i) =>
    i === 0
      ? [part]
      : [
          <a key={i} href="https://taxprep.me/" target="_blank" rel="noopener noreferrer" className="text-[#2ea3f2] hover:underline">
            {BRAND}
          </a>,
          part,
        ],
  );
}

/**
 * The TaxPrep.me notice on the coins background. WordPress printed it twice on newer Template 7
 * pages (once in the page, once in the site footer); it is shown once here.
 */
export function Footer({ copy }: TemplateProps) {
  if (!copy.footer.text) return null;
  return (
    <footer className={`${FOOTER_BG} px-5 py-8 text-center text-[0.95rem] leading-[1.7] text-[#666] sm:text-[1.05rem]`}>
      <p className="mx-auto max-w-[1080px]">
        {linkBrand(copy.footer.text)}{" "}
        {copy.footer.links.map((l, i) => (
          <span key={l.url}>
            {i > 0 && " "}
            <a href={l.url} target="_blank" rel="noopener noreferrer" className="text-[#2ea3f2] hover:underline">
              {l.label}
            </a>
          </span>
        ))}
      </p>
    </footer>
  );
}
