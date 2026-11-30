import { Albert_Sans, Open_Sans, Oswald, Poppins } from "next/font/google";
import type { TemplateProps } from "../types";
import { CashAdvance } from "./CashAdvance";
import { ClientForms } from "./ClientForms";
import { Contact } from "./Contact";
import { Faq } from "./Faq";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Highlights, Intro, Services } from "./Sections";
import { T7_THEME } from "./theme";

const oswald = Oswald({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--t7-font-oswald" });
const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--t7-font-poppins" });
const openSans = Open_Sans({ subsets: ["latin"], weight: ["400"], variable: "--t7-font-open" });
const albert = Albert_Sans({ subsets: ["latin"], weight: ["600"], variable: "--t7-font-albert" });

/** Template 7, laid out as on the WordPress pages (taxprep.me/template-7, /driastaxsolutions). */
export default function TemplateSeven(props: TemplateProps) {
  return (
    <div
      style={T7_THEME}
      className={`${oswald.variable} ${poppins.variable} ${openSans.variable} ${albert.variable} flex min-h-screen flex-col overflow-x-clip bg-white font-(family-name:--t7-font-poppins) text-[15px] text-(--t7-ink) antialiased sm:text-base`}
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
        <Contact {...props} />
      </main>
      <Footer {...props} />
    </div>
  );
}
