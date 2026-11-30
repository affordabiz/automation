import { Darker_Grotesque, Source_Sans_3, Unna } from "next/font/google";
import type { TemplateProps } from "../types";
import { ClientForms } from "./ClientForms";
import { Contact } from "./Contact";
import { Cta } from "./Cta";
import { Faq } from "./Faq";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Intro } from "./Intro";
import { Loans } from "./Loans";
import { Services } from "./Services";
import { T1_THEME } from "./theme";

const serifFont = Unna({ subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"], variable: "--t1-font-serif" });
const sansFont = Source_Sans_3({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--t1-font-sans" });
const blockFont = Darker_Grotesque({ subsets: ["latin"], weight: ["900"], variable: "--t1-font-block" });

export default function TemplateOne(props: TemplateProps) {
  return (
    <div
      style={T1_THEME}
      className={`${serifFont.variable} ${sansFont.variable} ${blockFont.variable} flex min-h-screen flex-col overflow-x-clip bg-white font-(family-name:--t1-font-sans) text-[16px] text-(--t1-ink) antialiased sm:text-[17px]`}
    >
      <Header {...props} />
      <main className="flex-1">
        <Hero {...props} />
        <Intro {...props} />
        <Services {...props} />
        <Faq {...props} />
        <ClientForms {...props} />
        <Loans {...props} />
        <Cta {...props} />
        <Contact {...props} />
      </main>
      <Footer {...props} />
    </div>
  );
}
