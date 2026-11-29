import { Poppins } from "next/font/google";
import Image from "next/image";
import type { ReactNode } from "react";

const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600"] });

const YELLOW = "#FCD40C";
const CONSULT_URL = "https://affordatax.hbportal.co/schedule/68dbf9610846c30027297331";

export interface GetStartedVariant {
  businessName: string;
  /** Email shown on the page, and where its link goes. */
  preparerEmail: string;
  preparerEmailHref: string;
  uploadAppUrl: string;
  loginStepLabel: string;
}

/** /getstarted, word for word from the old page (the email link went to cmoore@, the text says intake@). */
export const GETSTARTED: GetStartedVariant = {
  businessName: "AffordaFinancial",
  preparerEmail: "intake@affordafinancial.com",
  preparerEmailHref: "mailto:cmoore@affordafinancial.com",
  uploadAppUrl: "https://taxestogo.com/App/Download/79615",
  loginStepLabel: "1) login to the app change the taxes to go link I gave also  More options",
};

/** /get-started-here. The old page's email link was missing "mailto:", so it went nowhere; fixed here. */
export const GET_STARTED_HERE: GetStartedVariant = {
  businessName: "Afforda",
  preparerEmail: "lwebb@taxbizinbox.com",
  preparerEmailHref: "mailto:lwebb@taxbizinbox.com",
  uploadAppUrl: "https://taxestogo.com/App/Download/84465",
  loginStepLabel: "1) login to the app change the taxes to go link I gave also",
};

/** Black pill buttons: 20px text with 2px letter spacing, 15px × 50px padding. */
function Pill({ href, children }: { href: string; children: ReactNode }) {
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="inline-flex max-w-full items-center justify-center rounded-full bg-black px-6 py-[15px] text-center text-base leading-snug tracking-[1.5px] text-white transition-colors hover:bg-[#333] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black sm:px-[50px] sm:text-lg sm:tracking-[2px]"
    >
      {children}
    </a>
  );
}

function Steps({ title, subtitle, steps }: { title: string; subtitle: string; steps: { label: string; href: string }[] }) {
  return (
    <>
      <h2 className="text-center text-2xl font-medium tracking-[0.9px] text-[#333331] sm:text-[30px]">{title}</h2>
      <p className="mt-3 text-center text-lg font-light text-[#4B2222] sm:text-xl">{subtitle}</p>
      <ul className="mt-5 flex flex-col items-center gap-5">
        {steps.map((s) => (
          <li key={s.label} className="max-w-full">
            <Pill href={s.href}>{s.label}</Pill>
          </li>
        ))}
      </ul>
    </>
  );
}

/** /getstarted and /get-started-here: free quote and the steps to start a tax return. */
export function GetStartedPage({ v }: { v: GetStartedVariant }) {
  const start = [
    { label: "1) Complete the Client Intake Form", href: "https://form.jotform.com/70070124860143" },
    { label: "2) Fill out the EIC Validation Form", href: "https://form.jotform.com/70088014642148" },
    { label: "3) Fill out the Schedule C Form - if you have a business or monetized hobby", href: "https://form.jotform.com/60217037569154" },
    { label: "4) Upload ALL Tax Docs in the Secure Software App", href: v.uploadAppUrl },
    { label: "5) let us know change my email vs compliance", href: "mailto:lwebb@taxbizinbox.com" },
  ];
  const next = [
    { label: v.loginStepLabel, href: "https://taxestogo.com/App/Download/79615" },
    { label: "2) Obtain a Signed Copy of Your Tax Return", href: "https://affordatax.hbportal.co/app/" },
    { label: "3) If You'd Like To Chat, Book It", href: "https://affordatax.hbportal.co/schedule/68ed12c6ac8fee0027cf7ff5" },
  ];

  return (
    <div className={`${poppins.className} min-h-screen bg-white text-black`}>
      <p className="bg-[#0F0F0E] px-4 py-2 text-center text-sm font-semibold tracking-[0.9px] text-white sm:text-base">
        RECEIVE $50 Referrals for NEW CLIENTS
      </p>

      <main>
        <section className="px-4 pt-6">
          <Image src="/site/afforda-financial-logo.jpg" alt="AffordaFinancial" width={2800} height={2640} priority className="mx-auto h-auto w-[68px]" />
          <h1 className="mt-10 text-center text-2xl leading-snug font-semibold tracking-[0.9px] text-[#0E0E0D] sm:text-[30px]">
            Get Your Free Quote / Start your Tax Preparation
          </h1>
        </section>

        <section className="mx-auto grid max-w-[1366px] items-center gap-8 px-4 pt-5 pb-10 sm:px-[10px] md:grid-cols-2 md:gap-5">
          <div className="space-y-5 text-lg font-light sm:text-xl md:pl-[9%] md:pr-[4%]">
            <p className="italic">Thank you for trusting {v.businessName} with your business!</p>
            <p className="underline underline-offset-2">PLEASE READ THOROUGHLY</p>
            <p>
              There is a section to insert <strong className="font-semibold">your Tax Preparer’s email:</strong>
            </p>
            <p>
              <a href={v.preparerEmailHref} className="font-semibold break-all hover:underline" style={{ color: YELLOW }}>
                {v.preparerEmail}
              </a>
            </p>
            <p>
              <a href={CONSULT_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#00000c] italic underline">
                Not Ready Yet? Book a Consultation!
              </a>
            </p>
          </div>
          <Image src="/site/get-started.webp" alt="Writing notes next to a laptop" width={800} height={533} className="h-auto w-full md:max-w-[468px]" />
        </section>

        <section className="px-4 py-[50px] sm:px-[50px]" style={{ backgroundColor: YELLOW }}>
          <Steps title="Start Your Tax Preparation" subtitle="Get Started" steps={start} />
        </section>

        <section className="px-4 py-[50px] sm:px-[50px]">
          <Steps title="When Your Tax Return is Prepared" subtitle="Next Steps" steps={next} />
        </section>
      </main>
    </div>
  );
}
