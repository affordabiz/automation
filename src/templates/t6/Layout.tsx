import type { ReactNode } from "react";
import type { TemplateProps } from "../types";
import { CashAdvance } from "./CashAdvance";
import { ClientForms } from "./ClientForms";
import { Contact, Cta } from "./Contact";
import { Faq } from "./Faq";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Highlights, Intro, Services } from "./Sections";
import type { Variant } from "./variant";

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

/** Template 6, laid out as on the WordPress pages (taxprep.me/template-6). */
export function Layout({ fontClass, v, ...props }: TemplateProps & { v: Variant; fontClass: string }) {
  const { copy } = props;
  return (
    <div
      style={v.theme}
      className={`${fontClass} flex min-h-screen flex-col overflow-x-clip bg-white font-(family-name:--x-font-body) text-[15px] text-[#333] antialiased sm:text-base`}
    >
      <Header {...props} />
      <main className="flex-1">
        <Hero {...props} />
        <Highlights {...props} />
        <Intro {...props} />
        <Services {...props} />
        <Faq {...props} />
        <ClientForms {...props} />
        <CashAdvance {...props} />
        <Cta {...props} />
        <Contact {...props} />
      </main>
      {copy.footer.text && (
        <footer className="bg-white px-5 pt-2 pb-8 text-center text-[0.8rem] leading-[1.7] text-[#666]">
          <p className="mx-auto max-w-[1100px]">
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
      )}
    </div>
  );
}
