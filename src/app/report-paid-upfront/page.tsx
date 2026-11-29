import type { Metadata } from "next";
import { SiteFooter } from "@/components/site/SiteFooter";

export const metadata: Metadata = { title: "Report paid upfront | PTIN-Certified Tax Preparer" };

const FORM_URL = "https://www.jotform.com/form/62646999636174";

/**
 * /report-paid-upfront, as on the old site: only the Jotform form, full width on a white page.
 * The old 500px-tall frame made the form scroll inside itself; here it is tall enough to show it whole.
 */
export default function ReportPaidUpfrontPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <main className="flex-1">
        <iframe
          src={FORM_URL}
          title="Transmit My Return - My Client Paid Upfront"
          className="block h-[1500px] w-full border-0"
          allow="geolocation; microphone; camera; fullscreen; payment"
        />
      </main>
      <SiteFooter />
    </div>
  );
}
