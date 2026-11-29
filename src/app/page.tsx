import { ArrowRight, Calculator, ClipboardList, FileCheck2, FilePenLine, FileText, Hourglass, Rocket, Zap } from "lucide-react";
import type { Metadata } from "next";
import { Source_Sans_3, Unna } from "next/font/google";
import Image from "next/image";
import type { ReactNode } from "react";
import { getTemplateCopy } from "@/lib/sanity/queries";
import { resolveTokens } from "@/lib/tokens";
import { RichText } from "@/templates/RichText";
import { visibleButtons } from "@/templates/shared/buttons";
import { T1_DEFAULT_COPY } from "@/templates/t1/defaultCopy";

const unna = Unna({ subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"], variable: "--font-unna" });
const sourceSans = Source_Sans_3({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-source" });

export const metadata: Metadata = {
  title: "PTIN-Certified Tax Preparer | Mobile & Virtual Service Available",
  description:
    "Tax service for Atlanta & surrounding states. Mobile & virtual service available. Contact the PTIN-certified tax preparer who sent you to this link.",
};

/* Colours of the old TaxPrep.me home page (Divi "financial advisor" layout). */
const TEAL = "#015351";
const ORANGE = "#fd7d00";
const GOLD = "#feb336";
const INK = "#113d3c";
const MINT = "#ecf3f2";

const serif = "font-(family-name:--font-unna)";
const SERVING_AREA = "Atlanta & Surrounding States";

const NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "FAQ", href: "#faq" },
  { label: "Client Forms", href: "#forms" },
  { label: "Cash Advance", href: "#cash-advance" },
  { label: "Contact", href: "#contact" },
];

/** Square Divi buttons: 14px bold capitals with 4px letter spacing; the arrow slides in on hover. */
function DiviButton({ href, children, tone = "orange", className = "" }: { href: string; children: ReactNode; tone?: "orange" | "gold" | "teal"; className?: string }) {
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex items-center justify-center px-6 py-[15px] text-center text-sm leading-[1.6] font-bold tracking-[4px] uppercase transition-[padding] duration-300 hover:pr-4 sm:px-10 sm:hover:pr-7 ${className}`}
      style={{ backgroundColor: tone === "orange" ? ORANGE : tone === "gold" ? GOLD : TEAL, color: tone === "gold" ? INK : "#fff" }}
    >
      {children}
      <ArrowRight className="ml-0 w-0 opacity-0 transition-all duration-300 group-hover:ml-2 group-hover:w-4 group-hover:opacity-100" aria-hidden />
    </a>
  );
}

const H2 = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <h2 className={`${serif} text-[32px] leading-[1.1] sm:text-5xl lg:text-[72px] ${className}`} style={{ color: TEAL }}>
    {children}
  </h2>
);

const INTRO_ICONS = [Rocket, Calculator, Zap];
const SERVICE_ICONS = [FileText, FilePenLine, Hourglass];
const FORM_ICONS = [ClipboardList, FileCheck2];

export default async function Home() {
  const cms = await getTemplateCopy(1);
  const copy = resolveTokens(cms ?? T1_DEFAULT_COPY, {
    fullName: "Your PTIN-Certified Tax Preparer",
    businessName: "TaxPrep.me",
    servingArea: SERVING_AREA,
  });
  const hiree = visibleButtons(copy.headerButtons)[0];
  const faq = copy.faq.items.filter((i) => i.answer.trim() !== "");
  const [noCost, interest] = copy.loans.cards;

  return (
    <div className={`${unna.variable} ${sourceSans.variable} min-h-screen overflow-x-clip bg-white font-(family-name:--font-source) text-[#06171e]`}>
      {/* Orange bar: menu centred, Hiree Video on the right (sticky, as on the old site). */}
      <header className="sticky top-0 z-40" style={{ backgroundColor: ORANGE }}>
        <div className="flex items-center gap-3 px-4 py-2.5 sm:pl-[50px]">
          <nav aria-label="Main" className="min-w-0 flex-1 overflow-x-auto [scrollbar-width:none]">
            <ul className="flex items-center gap-x-5 whitespace-nowrap lg:justify-center lg:gap-x-6">
              {NAV.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="block py-2 text-[13px] font-bold tracking-[2px] text-white uppercase transition-opacity hover:opacity-70">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {hiree && (
            <a
              href={hiree.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden shrink-0 px-6 py-3 text-sm font-bold tracking-[4px] text-white uppercase transition-opacity hover:opacity-90 md:inline-block"
              style={{ backgroundColor: TEAL }}
            >
              {hiree.label}
            </a>
          )}
        </div>
      </header>

      <main>
        {/* Hero: text on the left; on the right two columns of pictures and boxes. */}
        <section id="home" className="scroll-mt-16 text-white" style={{ backgroundColor: TEAL }}>
          <div className="grid lg:grid-cols-2">
            <div className="px-[8%] py-16 lg:py-[7vw] lg:pl-[10%]">
              <p className={`${serif} text-2xl font-bold italic sm:text-[36px]`} style={{ color: GOLD }}>
                {copy.hero.eyebrow}
              </p>
              <h1 className={`${serif} mt-4 text-[56px] leading-[1.05] italic sm:text-[80px] lg:text-[6.5vw]`}>Tax Service</h1>
              <p className={`${serif} mt-6 text-[23px] leading-[1.2] italic sm:text-[30px]`}>
                Servicing {SERVING_AREA}
                <br />
                {copy.hero.availability}
              </p>
              <DiviButton href="#about" tone="gold" className="mt-9">
                {copy.hero.ctaLabel}
              </DiviButton>
            </div>

            <div className="grid sm:grid-cols-2">
              <div className="flex flex-col">
                <Image src="/site/home/taxes-notes.jpg" alt="Taxes? Refunds? Need help? Call us!" width={800} height={800} className="aspect-[4/3] w-full object-cover" priority />
                <ul className="flex-1 space-y-1 px-[12%] py-8 text-base leading-[1.6] font-bold sm:text-[17px]" style={{ backgroundColor: GOLD, color: INK }}>
                  {copy.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <span aria-hidden>•</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col bg-[#d1dedc]">
                <a href="#contact" className="block bg-white px-8 py-12 text-center text-sm leading-[1.4] font-bold text-[#2a2a2a] uppercase">
                  Please contact the tax preparer who sent you to this link
                </a>
                <p className={`${serif} flex-1 px-[30px] py-10 text-[34px] leading-[1.1] tracking-[1px] uppercase lg:text-[2.5vw]`} style={{ color: GOLD, backgroundColor: TEAL }}>
                  {copy.hero.badge}
                </p>
                <div className="bg-[url('/site/home/form-1040-bg.jpg')] bg-cover bg-bottom">
                  <Image src="/site/home/form-1040.jpg" alt="Form 1040 with glasses" width={403} height={391} className="w-full" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About: framed portrait overlapping the services panel, heading and three notes. */}
        <section id="about" className="relative z-10 scroll-mt-16 px-4 pt-12 sm:px-[5%]">
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-[5%]">
            <div className="mx-auto w-full max-w-[400px] bg-white p-[26px] shadow-[0_2px_40px_rgba(0,0,0,0.15)] lg:mx-0">
              <Image src="/site/home/portrait.jpg" alt="PTIN-certified tax preparer" width={400} height={600} className="w-full" />
            </div>
            <div className="lg:pt-6">
              <h2 className={`${serif} max-w-[640px] text-[26px] leading-[1.4] font-bold sm:text-[30px]`} style={{ color: TEAL }}>
                Please contact your PTIN Certified tax preparer who sent you to this link.
              </h2>
              <ul className="mt-10 grid gap-8 sm:grid-cols-3 lg:mt-[90px]">
                {copy.intro.cards.map((card, i) => {
                  const Icon = INTRO_ICONS[i % INTRO_ICONS.length];
                  return (
                    <li key={i} className="text-center text-base leading-[1.7] sm:text-[17px]">
                      <Icon className="mx-auto mb-4 size-10" style={{ color: "#fc9d01" }} aria-hidden />
                      {card.body}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* My Services: light panel, 90% wide from the left, pulled up under the portrait. */}
        <section id="services" className="scroll-mt-16 py-14 pl-4 sm:w-[90%] sm:pl-[10vw] lg:-mt-[100px] lg:pt-[160px]" style={{ backgroundColor: MINT }}>
          <div className="pr-4 sm:pr-[5%]">
            <H2>{copy.services.heading}</H2>
            <p className="mt-6 text-base leading-[1.8]">{copy.highlights.join(" | ")}</p>
          </div>
          <div className="mt-12 grid md:grid-cols-3">
            {copy.services.items.map((s, i) => {
              const Icon = SERVICE_ICONS[i % SERVICE_ICONS.length];
              return (
                <article key={s.title} className="border-[rgba(51,51,51,0.1)] px-[30px] py-[50px] transition-colors hover:bg-[#104657] hover:text-white md:border-r md:last:border-r-0 [&:hover_h3]:text-white">
                  <Icon className="size-16" style={{ color: INK }} strokeWidth={1.25} aria-hidden />
                  <h3 className={`${serif} mt-6 text-[30px] leading-[1.2] font-bold transition-colors`} style={{ color: TEAL }}>
                    {s.title}
                  </h3>
                  <p className="mt-4 text-[17px] leading-[1.8]">{s.body}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* FAQ: heading on the left, questions on the right. */}
        {faq.length > 0 && (
          <section id="faq" className="scroll-mt-16 px-4 py-[54px] sm:px-[10%]">
            <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-[5.5%]">
              <H2>{copy.faq.heading}</H2>
              <div>
                {faq.map((item) => (
                  <details key={item.question} className="group border border-[#d9d9d9] bg-[#edf3f3] open:bg-white">
                    <summary className={`${serif} flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-lg font-bold [&::-webkit-details-marker]:hidden`} style={{ color: INK }}>
                      {item.question}
                      <span className="text-2xl leading-none transition-transform group-open:rotate-45" style={{ color: ORANGE }} aria-hidden>
                        +
                      </span>
                    </summary>
                    <RichText text={item.answer} className="px-5 pb-5 text-base leading-[1.7] [&_a]:text-[#2ea3f2] [&_a:hover]:underline" />
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Client Forms: light panel, 90% wide from the right. */}
        <section id="forms" className="ml-auto scroll-mt-16 py-14 pr-4 sm:w-[90%] sm:pr-[10vw]" style={{ backgroundColor: MINT }}>
          <H2 className="text-center">{copy.forms.heading}</H2>
          <div className="mt-10 grid md:grid-cols-2">
            {copy.forms.groups.map((g, i) => {
              const Icon = FORM_ICONS[i % FORM_ICONS.length];
              return (
                <div key={g.heading} className="flex flex-col items-center px-6 pt-[50px] pb-[30px] text-center sm:px-[50px] md:border-r md:border-[rgba(51,51,51,0.1)] md:last:border-r-0">
                  <Icon className="size-16" style={{ color: INK }} strokeWidth={1.25} aria-hidden />
                  <h3 className={`${serif} mt-6 max-w-[420px] text-[26px] leading-[1.2] font-bold sm:text-[30px]`} style={{ color: TEAL }}>
                    {g.heading}
                  </h3>
                  <div className="mt-8 flex w-full flex-col items-center gap-4">
                    {g.links.map((l) => (
                      <DiviButton key={l.label} href={l.url}>
                        {l.label}
                      </DiviButton>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Cash Advance: teal block behind the left half, pictures and the loan details on the right. */}
        <section id="cash-advance" className="relative scroll-mt-16 px-4 pt-14 pb-[5vw] sm:px-[5%] lg:pt-[8vw]">
          <div aria-hidden className="absolute inset-y-0 left-0 top-[16vw] -z-0 hidden w-1/2 lg:block" style={{ backgroundColor: TEAL }} />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-[5%]">
            <Image src="/site/home/pre-pack-loans.jpg" alt="Pre-pack loans are here! Available starting January 2" width={800} height={1625} className="mx-auto w-full max-w-[360px] border-[3px] border-[#2a2a2a] lg:mt-[10vw]" />
            <div className="space-y-8">
              {/* Same partner logo setting as Template 1 (the old home picture still said "A Division of MetaBank"). */}
              <div className="flex min-h-[120px] items-center justify-center border-[3px] border-[#2a2a2a] bg-white px-6 py-4">
                {copy.loans.partnerLogoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element -- logo URL comes from the CMS
                  <img src={copy.loans.partnerLogoUrl} alt={copy.loans.partnerName} className="max-h-[140px] w-auto max-w-full" />
                ) : (
                  <p className="text-4xl font-bold italic text-[#9b1b30] sm:text-5xl">{copy.loans.partnerName}</p>
                )}
              </div>
              <div className="border-[3px] border-[#2a2a2a] bg-white">
                <div className="grid bg-[#bf2c50] px-6 py-8 text-center text-white sm:grid-cols-2 sm:divide-x sm:divide-white/40">
                  {[noCost, interest].filter(Boolean).map((c) => (
                    <div key={c.title} className="px-4 py-3">
                      <p className="text-xl leading-snug uppercase sm:text-2xl">{c.title}</p>
                      <p className="mt-3 text-base font-bold uppercase">{c.detail}</p>
                    </div>
                  ))}
                </div>
                <div className="space-y-2 p-[30px] text-justify text-xs leading-[1.4]">
                  {copy.loans.disclaimers.map((d, i) => (
                    <p key={i}>
                      <sup>{i + 1}</sup> {d}
                    </p>
                  ))}
                </div>
              </div>
              <div className="grid gap-8 sm:grid-cols-2">
                <Image src="/site/home/cash-1040.jpg" alt="Cash, glasses and a Form 1040" width={800} height={800} className="w-full border-[3px] border-[#2a2a2a]" />
                <Image src="/site/home/laptop.jpg" alt="Businesswoman typing on a laptop" width={800} height={800} className="w-full border-[3px] border-[#2a2a2a]" />
              </div>
            </div>
          </div>
        </section>

        {/* Ready To Get Started? */}
        <section id="contact" className="scroll-mt-16 px-4 py-[54px] text-center">
          <h2 className={`${serif} mx-auto max-w-[750px] text-[32px] leading-[1.1] text-[#333] sm:text-5xl lg:text-[72px]`}>{copy.cta.heading}</h2>
          <DiviButton href="/getstarted" className="mt-10">
            Schedule a Free Consultation with your preparer who sent you to this link
          </DiviButton>
        </section>
      </main>
    </div>
  );
}
