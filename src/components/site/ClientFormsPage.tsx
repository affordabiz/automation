import { Roboto } from "next/font/google";
import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";
import { WpButton } from "./WpButton";

const roboto = Roboto({ subsets: ["latin"], weight: ["400", "500", "800"] });

export const CHECKLIST_PDF = "/files/Tax-Preparation-Client-Checklist.pdf";
export const PAY_FEE_URL = "https://form.jotform.com/193524054259056";
const FORMS = {
  eic: "https://form.jotform.com/70088014642148",
  intake: "https://form.jotform.com/70070124860143",
  scheduleC: "https://form.jotform.com/60217037569154",
  household: "https://form.jotform.com/60217413772148",
};
const IRS = {
  ipPin: "https://www.irs.gov/identity-theft-fraud-scams/get-an-identity-protection-pin",
  transcript: "https://www.irs.gov/individuals/get-transcript",
  refund: "https://www.irs.gov/wheres-my-refund",
};
const INSTRUCTIONS_URL =
  "https://docs.google.com/document/d/1_xzp0tHYO6Mm1z9ZoWYKbpfk14-P_6m0HFzOLTgOaVY/edit?tab=t.34ydwfhjapmf";

const IP_PIN_NOTE =
  "IP Pins verify you, Spouse and Dependents identification, to avoid your refund being delayed when IRS mails you a Verification ID Letter.";
const TRANSCRIPT_NOTE =
  "To see what income has been reported under your SSN, find out how much you owe, look at your payment history, see your prior AGI, view your tax records.";

/** Section headings: Roboto 37px extra-bold, as on the old pages. */
function Heading({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h2 className={`text-[30px] leading-tight font-extrabold text-black sm:text-[37px] ${className}`}>{children}</h2>;
}

function Note({ children }: { children: ReactNode }) {
  return <p className="mx-auto max-w-[720px] text-center text-base leading-[1.7] text-[#7A7A7A]">{children}</p>;
}

const Divider = ({ className = "" }: { className?: string }) => <hr className={`mx-auto border-t border-[#7A7A7A]/60 ${className}`} />;

/** Phones: buttons full width, stacked (the old pages' mobile setting). Larger screens: natural width. */
const stackBtn = "w-full sm:w-auto";

function Page({ children }: { children: ReactNode }) {
  return (
    <div className={`${roboto.className} flex min-h-screen flex-col bg-white`}>
      <main className="mx-auto w-full max-w-[1366px] flex-1 px-4 py-10 sm:px-5 sm:py-12">{children}</main>
      <SiteFooter />
    </div>
  );
}

/** /intake — Client Forms (checklist; EIC · intake · Schedule C in one row; household), then Client Links. */
function IntakeLayout() {
  return (
    <Page>
      <section className="flex flex-col items-center gap-5">
        <Heading className="text-center">Client Forms</Heading>
        <WpButton href={CHECKLIST_PDF} tone="yellow" className={stackBtn}>Client Document Checklist</WpButton>
        {/* The old page had the intake button raised 60px above the other two; here all three share one line. */}
        <div className="grid w-full gap-5 sm:grid-cols-3 sm:items-center sm:gap-8 lg:gap-[70px]">
          <WpButton href={FORMS.eic} tone="yellow" className="w-full sm:w-auto sm:justify-self-end">EIC/CTC/HOH Validation Form</WpButton>
          <WpButton href={FORMS.intake} tone="red" className="w-full sm:w-auto sm:justify-self-center">CLIENT INTAKE FORM</WpButton>
          <WpButton href={FORMS.scheduleC} tone="yellow" className="w-full sm:w-auto sm:justify-self-start">SCHEDULE C VALIDATION FORM</WpButton>
        </div>
        <WpButton href={FORMS.household} tone="black" className={stackBtn}>HOUSEHOLD HELP VALIDATION FORM</WpButton>
      </section>

      <Divider className="my-10 w-1/3" />

      <section className="flex flex-col items-center gap-5">
        <Heading className="text-center">Client Links</Heading>
        <WpButton href={INSTRUCTIONS_URL} tone="purple" className={stackBtn}>Instructions – Sign Your Return/Upload Tax Docs</WpButton>
        <WpButton href={PAY_FEE_URL} tone="green" className={stackBtn}>CLICK TO PAY YOUR TAX PREP FEE UPFRONT</WpButton>
        <Note>{IP_PIN_NOTE}</Note>
        <WpButton href={IRS.ipPin} tone="blue" className={stackBtn}>Get Taxpayer IP Pin</WpButton>
        <WpButton href={IRS.transcript} tone="blue" className={`${stackBtn} mt-3`}>Get Taxpayer IRS Transcript</WpButton>
        <Note>{TRANSCRIPT_NOTE}</Note>
      </section>
    </Page>
  );
}

/** /intake2 — Client Links title, Client Forms row of five, IRS Links, then the pay button. */
function Intake2Layout() {
  const forms = [
    { label: "Client Document Checklist", href: CHECKLIST_PDF, tone: "yellow" as const },
    { label: "Complete EIC VALIDATION FORM", href: FORMS.eic, tone: "yellow" as const },
    { label: "CLIENT INTAKE FORM", href: FORMS.intake, tone: "red" as const },
    { label: "Complete SCHEDULE C VALIDATION FORM", href: FORMS.scheduleC, tone: "yellow" as const },
    { label: "HOUSEHOLD HELP VALIDATION FORM", href: FORMS.household, tone: "black" as const },
  ];
  return (
    <Page>
      <h2 className="text-center text-[32px] leading-tight font-extrabold text-[#FFC107] sm:text-[41px]">Client Links</h2>

      <section className="mt-6">
        <Heading className="px-0 sm:px-5">Client Forms</Heading>
        {/* Five equal columns; every button the same height (the old red one was shorter). */}
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {forms.map((f) => (
            <li key={f.label} className="flex">
              <WpButton href={f.href} tone={f.tone} className="w-full">{f.label}</WpButton>
            </li>
          ))}
        </ul>
      </section>

      <Divider className="mt-8 w-full max-w-[1140px]" />

      <section className="mt-16 lg:mt-20">
        <Heading className="px-0 sm:px-5 lg:px-[110px]">IRS Links</Heading>
        <div className="mt-8 flex flex-col items-center gap-5">
          <WpButton href={IRS.ipPin} tone="blue" className={stackBtn}>Get Taxpayer IP Pin</WpButton>
          <Note>{IP_PIN_NOTE}</Note>
          <WpButton href={IRS.transcript} tone="blue" className={`${stackBtn} mt-3`}>Get Taxpayer IRS Transcript</WpButton>
          <Note>{TRANSCRIPT_NOTE}</Note>
          <WpButton href={IRS.refund} tone="blue" className={`${stackBtn} mt-3`}>Where&apos;s My Refund?</WpButton>
          <Divider className="w-full max-w-[376px]" />
          <WpButton href={PAY_FEE_URL} tone="green" className={stackBtn}>CLICK TO PAY YOUR TAX PREP FEE UPFRONT</WpButton>
        </div>
      </section>
    </Page>
  );
}

/** /intake and /intake2: the client forms and links every TaxPrep.me page points to. */
export function ClientFormsPage({ variant }: { variant: "intake" | "intake2" }) {
  return variant === "intake" ? <IntakeLayout /> : <Intake2Layout />;
}
