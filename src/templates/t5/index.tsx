import type { CSSProperties } from "react";
import { Darker_Grotesque, Montserrat, Open_Sans, Oswald, Roboto_Slab, Source_Sans_3 } from "next/font/google";
import type { TemplateProps } from "../types";
import { CashAdvance } from "./CashAdvance";
import { ClientForms } from "./ClientForms";
import { Contact } from "./Contact";
import { Faq } from "./Faq";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { HowItWorks } from "./HowItWorks";
import { Services } from "./Services";
import { T5_THEME } from "./theme";

const headFont = Oswald({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--t5-font-head" });
const bodyFont = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--t5-font-body" });
// Fonts of the AffordaFinancial design.
const slabFont = Roboto_Slab({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--t5-font-slab" });
const menuFont = Source_Sans_3({ subsets: ["latin"], weight: ["700"], variable: "--t5-font-menu" });
const blockFont = Darker_Grotesque({ subsets: ["latin"], weight: ["900"], variable: "--t5-font-block" });
const openFont = Open_Sans({ subsets: ["latin"], weight: ["400", "700"], variable: "--t5-font-open" });

/** The AffordaFinancial pages set headings and text in Roboto Slab, and the phone number in Oswald. */
const AFS_FONTS = {
  "--t5-font-oswald": headFont.style.fontFamily,
  "--t5-font-head": "var(--t5-font-slab)",
  "--t5-font-body": "var(--t5-font-slab)",
  // Headings, accent buttons and the phone number are navy on these pages.
  "--t5-blue": "#3A506B",
  "--t5-red": "#3A506B",
  "--t5-red-deep": "#283444",
} as CSSProperties;

export default function TemplateFive(props: TemplateProps) {
  const afs = props.copy.look?.style === "afs";
  return (
    <div
      style={T5_THEME}
      className={`${headFont.variable} ${bodyFont.variable} ${afs ? `${slabFont.variable} ${menuFont.variable} ${blockFont.variable} ${openFont.variable}` : ""}`}
    >
      <div
        style={afs ? AFS_FONTS : undefined}
        className="flex min-h-screen flex-col overflow-x-clip bg-white font-(family-name:--t5-font-body) text-[15px] text-[#555] antialiased sm:text-base"
      >
        <Header {...props} />
        <main className="flex-1">
          <Hero {...props} />
          <Services {...props} />
          <HowItWorks {...props} />
          <ClientForms {...props} />
          <Faq {...props} />
          <CashAdvance {...props} />
          <Contact {...props} />
        </main>
      </div>
    </div>
  );
}
