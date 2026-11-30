import { ArrowRight, Calculator, ClipboardList, FileCheck2, FilePenLine, FileText, Hourglass, Rocket, Zap } from "lucide-react";
import type { Metadata } from "next";
import { Source_Sans_3, Unna } from "next/font/google";
import Image from "next/image";
import type { ReactNode } from "react";

const unna = Unna({ subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"], variable: "--font-unna" });
const sourceSans = Source_Sans_3({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-source" });

export const metadata: Metadata = {
  title: "PTIN-Certified Tax Preparer | Mobile & Virtual Service Available",
  description:
    "Tax service for Atlanta & surrounding states. Mobile & virtual service available. Contact the PTIN-certified tax preparer who sent you to this link.",
};

/*
 * The old TaxPrep.me home page (Divi "financial advisor" layout), word for word as it was on
 * WordPress — including its older wording ($150-$6,000, MetaBank). Only spacing is made consistent.
 */
const TEAL = "#015351";
const ORANGE = "#fd7d00";
const GOLD = "#feb336";
const INK = "#113d3c";
const MINT = "#ecf3f2";
const serif = "font-(family-name:--font-unna)";

const NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "FAQ", href: "#faq" },
  { label: "Client Forms", href: "#forms" },
  { label: "Cash Advance", href: "#cash-advance" },
  { label: "Contact", href: "#contact" },
];

const HIGHLIGHTS = [
  "Small Business & Individual Tax Return Preparation",
  "Quality Services at an Affordable Price",
  "Personalized and Confidential Service",
  "Expert and Up-To-Date Knowledge",
  "Peace of Mind",
  "Convenience with Mobile & Drop-Off Services",
];

const INTRO = [
  { icon: Rocket, text: "Be the first to get your refund... Let's get your return in the queue today!" },
  { icon: Calculator, text: "Don't try to do your own taxes, get a bigger refund that the IRS allows, with a professional help." },
  { icon: Zap, text: "Get your refund fast with free E-Service and option to have refund deducted from your refund." },
];

const SERVICES_LINE =
  "Small Business & Individual Tax Return Preparation | Quality Services an an Affordable Price | Personalized and Confidential Service | Expert and Up-To-Date Knowledge | Peace of Mind | Convenience with Mobile & Drop-Off Services";

const SERVICES = [
  {
    icon: FileText,
    title: "Tax Return Preparation",
    body: "We specialize in Individual and Small Businesses Tax Prep Services. Our tax professionals understand the importance of filing your taxes correctly and on time. We file 1040s and Schedules Cs for our individual clientele. We offer drop-off service, you can set an appointment or come at your convenience.",
  },
  {
    icon: FilePenLine,
    title: "Ammended Returns",
    body: "Let your tax preparer handle any changes you want made to previous returns. You'll feel better - breathe a BIG sigh of relief, sleep better and smile a lot when all amended returns are completed and filed.",
  },
  {
    icon: Hourglass,
    title: "Delinquent Returns",
    body: "This happens to the best of us... you're not by yourself and many times it's not your fault. But the reality is that late returns have got to be done once and for all to stay in compliance with the IRS.",
  },
];

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const List = ({ children }: { children: ReactNode }) => <ul className="list-disc space-y-1 pl-6">{children}</ul>;
const A = ({ href, children, external = true }: { href: string; children: ReactNode; external?: boolean }) => (
  <a href={href} {...(external ? ext : {})} className="text-[#2ea3f2] hover:underline">
    {children}
  </a>
);

const FAQ: { q: string; a: ReactNode }[] = [
  {
    q: "Where's My Refund? Where's My Check or Deposit?",
    a: (
      <>
        <p>Here are the links to check your refund status:</p>
        <List>
          <li><A href="https://sa.www4.irs.gov/irfof/lang/en/irfofgetstatus.jsp">Check with IRS</A></li>
          <li><A href="https://taxpayer.sbtpg.com/">Check with TPG</A></li>
        </List>
      </>
    ),
  },
  {
    q: "How to get started?",
    a: (
      <>
        <p>Please fill in the forms below or print the PDF copy and submit to yourname@company.com.</p>
        <List>
          <li><A href="https://form.jotform.com/70070124860143" external={false}>Click Here for the 2021 Client Intake Form in English</A></li>
          <li><A href="https://www.jotform.com/chastitymoore2/spanish-2017-compliance-doc-tax-cli">2021 Formulario de Recepción de Clientes</A></li>
          <li>
            <A href="https://81b10f7b-599d-4884-a5a9-0f7928da4716.filesusr.com/ugd/b59bed_c8bbde956b104e28a4b8734add732806.pdf">
              PDF of Client Intake Form in Spanish (fillable)
            </A>
          </li>
        </List>
      </>
    ),
  },
  {
    q: "What are the General Requirements?",
    a: (
      <>
        <p><strong>General Requirements:</strong></p>
        <List>
          <li>State-Issued picture ID-</li>
          <li>Social Security Cards for everyone yourself and spouse/dependents (if applicable)</li>
          <li>Your Checking Account &amp; Routing Number (for your refund to be direct deposited into)-</li>
          <li>Copy of your revious year tax return</li>
        </List>
        <p><strong>For Signature Loan:</strong></p>
        <List>
          <li>Utility bill within last 30 days</li>
          <li>Car Insurance card</li>
        </List>
      </>
    ),
  },
  {
    q: "What are the Income Requirements?",
    a: (
      <>
        <p>Not all will apply.</p>
        <List>
          <li><strong>W-2 for you &amp; spouse</strong></li>
          {["Unemployment", "1099 – Interest and Dividend", "Income, Retirement, Annuities", "Social Security or Disability received", "Alimony or Child Support received", "Gambling income and losses", "Cost Basis of Securities Sold", "Rental Property Income"].map((x) => (
            <li key={x}>{x}</li>
          ))}
        </List>
      </>
    ),
  },
  {
    q: "What are the Credits/Deduction Requirements?",
    a: (
      <>
        <p>Not all will apply.</p>
        <List>
          {[
            "Child Care Expenses",
            "1098-T Education Tuition Expense",
            "Interest Paid on Student Loans",
            "Alimony Paid (need Social Security number of recipient)",
            "1098 – Mortgage Interest Expense",
            "Medical savings account",
            "Moving expenses",
            "IRA contributions",
            "Rental Property Expense & cost basis",
            "Adoption expenses",
            "Medical Expenses (Health Care – Prescriptions, Doctors, Dentists, Eyeglasses, Medical Insurance, Long Term Health Care Insurance)",
            "Real Estate Taxes and other taxes paid",
            "List of Charitable Contributions",
            "Un-Reimbursed Job Expense",
            "Union/Professional Dues, Job related educational costs, Investment expenses, Job Search expense, Hobby expense, Work uniforms, Safe deposit box",
          ].map((x) => (
            <li key={x}>{x}</li>
          ))}
        </List>
      </>
    ),
  },
  {
    q: "What are the compliance documents that I need to sign?",
    a: (
      <>
        <p>Here are the forms that you need to submit after returns are completed:</p>
        <List>
          <li><A href="https://form.jotform.com/70088014642148">EIC Validation Form</A></li>
          <li><A href="https://form.jotform.com/70087171264151">Schedule C (Self-Employment) Validation</A></li>
        </List>
      </>
    ),
  },
];

const FORMS = [
  {
    icon: ClipboardList,
    title: "Documents That Clients Need To Provide To Tax Preparer",
    links: [
      { label: "Client In-Take Form", href: "/intake/" },
      { label: "List of Tax Documents Identification (See FAQ)", href: "#faq" },
    ],
  },
  {
    icon: FileCheck2,
    title: "Compliance Docs For Clients To Sign After Returns Are Completed",
    links: [
      { label: "EIC Validation Form", href: "https://form.jotform.com/70088014642148" },
      { label: "Schedule C (Self-Employment) Validation Form", href: "https://form.jotform.com/70087171264151" },
    ],
  },
];

const DISCLAIMER =
  "The Refund Advance is an optional tax-refund related loan provided by MetaBank®, N.A., Member FDIC (it is not the actual tax refund) at participating locations. Program availability and loan amounts may vary based on state and software provider. The amount of the loan and applicable interest will be deducted from tax refunds and reduce the amount that is paid directly to the taxpayer. Fees for other optional products or product features may apply. Tax returns may be filed electronically without applying for this loan. Loans offered in amounts of $250 (where available), $500, $1,000, 25%, 50%, or 75% of your expected tax refund from $250 – $6,000. Loans in the amounts of $250, $500, and $1,000 have an Annual Percentage Rate (APR) of 0.00%. Loans in the amounts of 25%, 50% or 75% of your expected tax refund have an APR of 36.0% with a minimum loan of $1,250. For example, $2,500 loan representing 50% of expected refund borrowed over 29 day term, total amount payable in a single payment is $2,571.51 including interest. Availability is subject to satisfaction of identity verification, eligibility criteria, and underwriting standards.";

/** Square Divi buttons: 14px bold capitals with 4px letter spacing; the arrow slides in on hover. */
function DiviButton({ href, children, tone = "orange", className = "" }: { href: string; children: ReactNode; tone?: "orange" | "gold" | "teal"; className?: string }) {
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      {...(external ? ext : {})}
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

export default function Home() {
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
          <a
            href="https://taxbizinbox.com/video/"
            {...ext}
            className="hidden shrink-0 px-6 py-3 text-sm font-bold tracking-[4px] text-white uppercase transition-opacity hover:opacity-90 md:inline-block"
            style={{ backgroundColor: TEAL }}
          >
            HIREE VIDEO
          </a>
        </div>
      </header>

      <main>
        {/* Hero: text on the left; on the right two columns of pictures and boxes. */}
        <section id="home" className="scroll-mt-16 text-white" style={{ backgroundColor: TEAL }}>
          <div className="grid lg:grid-cols-2">
            <div className="px-[8%] py-16 lg:py-[7vw] lg:pl-[10%]">
              <p className={`${serif} text-2xl font-bold italic sm:text-[36px]`} style={{ color: GOLD }}>
                $150-$6,000 Cash Advance
              </p>
              <h1 className={`${serif} mt-4 text-[56px] leading-[1.05] italic sm:text-[80px] lg:text-[6.5vw]`}>Tax Service</h1>
              <p className={`${serif} mt-6 text-[23px] leading-[1.2] italic sm:text-[30px]`}>
                Servicing Atlanta &amp; Surrounding States
                <br />
                Mobile &amp; Virtual Service Available
              </p>
              <DiviButton href="#about" tone="gold" className="mt-9">
                Learn More
              </DiviButton>
            </div>

            <div className="grid sm:grid-cols-2">
              <div className="flex flex-col">
                <Image src="/site/home/taxes-notes.jpg" alt="Taxes? Refunds? Need help? Call us!" width={800} height={800} className="aspect-[4/3] w-full object-cover" priority />
                <ul className="flex-1 space-y-1 px-[12%] py-8 text-base leading-[1.6] font-bold sm:text-[17px]" style={{ backgroundColor: GOLD, color: INK }}>
                  {HIGHLIGHTS.map((h) => (
                    <li key={h} className="flex gap-2">
                      <span aria-hidden>•</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col bg-[#d1dedc]">
                <a href="#contact" className="block bg-white px-8 py-12 text-center text-sm leading-[1.4] font-bold text-[#2a2a2a] uppercase">
                  Please contact the tax preparer who sent you
                  <br />
                  to this link
                </a>
                <p className={`${serif} flex-1 px-[30px] py-10 text-[34px] leading-[1.1] tracking-[1px] uppercase lg:text-[2.5vw]`} style={{ color: GOLD, backgroundColor: TEAL }}>
                  IRS-Certified Tax Preparer
                </p>
                <div className="bg-[url('/site/home/form-1040-bg.jpg')] bg-cover bg-bottom">
                  <Image src="/site/home/form-1040.jpg" alt="Tax time, need help?" width={403} height={391} className="w-full" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About: framed portrait overlapping the services panel, heading and three notes. */}
        <section id="about" className="relative z-10 scroll-mt-16 px-4 pt-12 sm:px-[5%]">
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-[5%]">
            <div className="mx-auto w-full max-w-[400px] bg-white p-[26px] shadow-[0_2px_40px_rgba(0,0,0,0.15)] lg:mx-0">
              <Image src="/site/home/portrait.jpg" alt="Placeholder portrait" width={400} height={600} className="w-full" />
            </div>
            <div className="lg:pt-6">
              <h2 className={`${serif} max-w-[640px] text-[26px] leading-[1.4] font-bold sm:text-[30px]`} style={{ color: TEAL }}>
                Please contact your PTIN Certified tax preparer who sent you to this link.
              </h2>
              <ul className="mt-10 grid gap-8 sm:grid-cols-3 lg:mt-[90px]">
                {INTRO.map(({ icon: Icon, text }) => (
                  <li key={text} className="text-center text-base leading-[1.7] sm:text-[17px]">
                    <Icon className="mx-auto mb-4 size-10" style={{ color: "#fc9d01" }} aria-hidden />
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* My Services: light panel, 90% wide from the left, pulled up under the portrait. */}
        <section id="services" className="scroll-mt-16 py-14 pl-4 sm:w-[90%] sm:pl-[10vw] lg:-mt-[100px] lg:pt-[160px]" style={{ backgroundColor: MINT }}>
          <div className="pr-4 sm:pr-[5%]">
            <H2>My Services</H2>
            <p className="mt-6 text-base leading-[1.8]">{SERVICES_LINE}</p>
          </div>
          <div className="mt-12 grid md:grid-cols-3">
            {SERVICES.map(({ icon: Icon, title, body }) => (
              <article key={title} className="border-[rgba(51,51,51,0.1)] px-[30px] py-[50px] transition-colors hover:bg-[#104657] hover:text-white md:border-r md:last:border-r-0 [&:hover_h3]:text-white">
                <Icon className="size-16" style={{ color: INK }} strokeWidth={1.25} aria-hidden />
                <h3 className={`${serif} mt-6 text-[30px] leading-[1.2] font-bold transition-colors`} style={{ color: TEAL }}>
                  {title}
                </h3>
                <p className="mt-4 text-[17px] leading-[1.8]">{body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* FAQ: heading on the left, questions on the right. */}
        <section id="faq" className="scroll-mt-16 px-4 py-[54px] sm:px-[10%]">
          <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-[5.5%]">
            <H2>FAQ</H2>
            <div>
              {FAQ.map((item) => (
                <details key={item.q} className="group border border-[#d9d9d9] bg-[#edf3f3] open:bg-white">
                  <summary className={`${serif} flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-lg font-bold [&::-webkit-details-marker]:hidden`} style={{ color: INK }}>
                    {item.q}
                    <span className="text-2xl leading-none transition-transform group-open:rotate-45" style={{ color: ORANGE }} aria-hidden>
                      +
                    </span>
                  </summary>
                  <div className="space-y-3 px-5 pb-5 text-base leading-[1.7]">{item.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Client Forms: light panel, 90% wide from the right. */}
        <section id="forms" className="ml-auto scroll-mt-16 py-14 pr-4 sm:w-[90%] sm:pr-[10vw]" style={{ backgroundColor: MINT }}>
          <H2 className="text-center">Client Forms</H2>
          <div className="mt-10 grid md:grid-cols-2">
            {FORMS.map(({ icon: Icon, title, links }) => (
              <div key={title} className="flex flex-col items-center px-6 pt-[50px] pb-[30px] text-center sm:px-[50px] md:border-r md:border-[rgba(51,51,51,0.1)] md:last:border-r-0">
                <Icon className="size-16" style={{ color: INK }} strokeWidth={1.25} aria-hidden />
                <h3 className={`${serif} mt-6 max-w-[420px] text-[26px] leading-[1.2] font-bold sm:text-[30px]`} style={{ color: TEAL }}>
                  {title}
                </h3>
                <div className="mt-8 flex w-full flex-col items-center gap-4">
                  {links.map((l) => (
                    <DiviButton key={l.label} href={l.href}>
                      {l.label}
                    </DiviButton>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Cash Advance: teal block behind the left half, pictures and the loan details on the right. */}
        <section id="cash-advance" className="relative scroll-mt-16 px-4 pt-14 pb-[5vw] sm:px-[5%] lg:pt-[8vw]">
          <div aria-hidden className="absolute inset-y-0 top-[16vw] left-0 hidden w-1/2 lg:block" style={{ backgroundColor: TEAL }} />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-[5%]">
            <Image src="/site/home/pre-pack-loans.jpg" alt="TaxPrep Graphics 01" width={800} height={1625} className="mx-auto w-full max-w-[360px] border-[3px] border-[#2a2a2a] lg:mt-[10vw]" />
            <div className="space-y-8">
              <div className="border-[3px] border-[#2a2a2a] bg-white">
                <Image src="/site/home/refund-advantage.jpg" alt="Refund Advantage" width={598} height={166} className="mx-auto w-full max-w-[598px]" />
              </div>
              <div className="border-[3px] border-[#2a2a2a] bg-white">
                <Image src="/site/home/loan-table.png" alt="Cash loan table" width={883} height={287} className="w-full" />
                <p className="p-[30px] text-justify text-xs leading-[1.4]">{DISCLAIMER}</p>
              </div>
              <div className="grid gap-8 sm:grid-cols-2">
                <Image src="/site/home/cash-1040.jpg" alt="Cash loan table" width={800} height={800} className="w-full border-[3px] border-[#2a2a2a]" />
                <Image src="/site/home/laptop.jpg" alt="Black businesswoman typing on laptop" width={800} height={800} className="w-full border-[3px] border-[#2a2a2a]" />
              </div>
            </div>
          </div>
        </section>

        {/* Ready To Get Started? The old button had no link; it now opens the free-quote page. */}
        <section id="contact" className="scroll-mt-16 px-4 py-[54px] text-center">
          <h2 className={`${serif} mx-auto max-w-[750px] text-[32px] leading-[1.1] text-[#333] sm:text-5xl lg:text-[72px]`}>Ready To Get Started?</h2>
          <DiviButton href="/getstarted" className="mt-10">
            Schedule a Free Consultation with your preparer who sent you to this link
          </DiviButton>
        </section>
      </main>
    </div>
  );
}
