import { Download, MapPin, Phone, Printer } from "lucide-react";
import type { Metadata } from "next";
import { Open_Sans, Playfair_Display, Roboto } from "next/font/google";
import Image from "next/image";

export const metadata: Metadata = { title: "Cheat Sheets | PTIN-Certified Tax Preparer" };

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["700"] });
const roboto = Roboto({ subsets: ["latin"], weight: ["400"] });
const openSans = Open_Sans({ subsets: ["latin"], weight: ["400", "700"] });

/** Labels exactly as typed on the old page (shown in capitals there too). */
const SHEETS = [
  { label: "Rebate Recovery Credit Cheat Sheet", file: "Rebate-Recovery-Cheat-Sheat-2.pdf" },
  { label: "Sick Paid Leave for Self-Employed/W2 Cheat Sheet", file: "Contractor-Paid-Leave-Cheat-Sheat.pdf" },
  { label: "The EIC/ACTC Lookback Rule Cheat Sheet", file: "Look-Back-EITC-ACTC-Cheat-Sheat.pdf" },
  { label: "EIC and ACTC FACT SHEET", file: "FACT-SHEET-EICT-ACTC-.pdf" },
  { label: "What Will Delay Refunds FACT SHEET", file: "Freeze-Alerts-Wlll-Hold-Up-Refunds-1.pdf" },
  { label: "SBA PPP/EIDL FACT SHeET", file: "FACT-SHEET-Small-Business-Administration.pdf" },
];

/** The old page's link; it was already broken there and is kept as it was. */
const ZOOM_VIDEO_URL = "http://www.TaxPrep.me/cheatsheets_video";

/**
 * /cheatsheets, as on the old site (Divi): logo and note on the left; on the right the teal Zoom-video
 * box and, under it, the six downloads as black buttons with a soft shadow. AffordaTax footer.
 */
export default function CheatSheetsPage() {
  return (
    <div className={`${openSans.className} flex min-h-screen flex-col bg-white`}>
      <main className="mx-auto w-full max-w-[1366px] flex-1 px-4 pt-[54px] sm:px-[5%]">
        <h1 className={`${playfair.className} text-center text-[30px] leading-tight text-[#333] sm:text-[40px]`}>
          COVID-Legislation Cheat Sheets for Preparers
        </h1>

        <div className="mt-10 grid gap-10 md:grid-cols-[1fr_2fr] md:gap-[2%]">
          <aside className={`${roboto.className} px-[5%] text-center`}>
            <Image
              src="/site/affordatax-biz-in-a-box.png"
              alt="AffordaTax Biz-in-a-Box"
              width={480}
              height={410}
              className="mx-auto mt-[50px] mb-[60px] h-auto w-full max-w-[342px] border-4 border-[#333] bg-white"
            />
            <p className="mx-auto max-w-[600px] text-lg leading-[1.6] text-[#666]">
              Contact us at{" "}
              <a href="mailto:info@taxbizinbox.com" className="text-[#2ea3f2] hover:underline">
                info@taxbizinbox.com
              </a>{" "}
              if you find any inaccurate info or info that needs to be updated on the “COVID-Legislation Cheat Sheets.”
            </p>
          </aside>

          <section className="flex flex-col items-center">
            <div className="flex w-full justify-center bg-[#80BEC5] px-6 py-10">
              <a
                href={ZOOM_VIDEO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black px-[22px] py-[8px] text-xl text-white transition-colors hover:bg-[#333]"
              >
                Listen to the Zoom VIdeo
              </a>
            </div>
            <ul className="mt-4 flex w-full flex-col items-center gap-[30px] pb-4">
              {SHEETS.map((s) => (
                <li key={s.file} className="max-w-full">
                  <a
                    href={`/files/${s.file}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-[5px] bg-black py-5 pr-[50px] pl-[50px] text-center text-sm leading-tight font-bold tracking-[1px] text-white uppercase shadow-[0_12px_18px_-6px_rgba(0,0,0,0.3)] transition-colors hover:bg-[#f2fbfa] hover:text-black max-sm:px-6"
                  >
                    <Download className="size-4 shrink-0" strokeWidth={2.5} aria-hidden />
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <footer className="mt-[50px] bg-[#5b5b5b] px-4 py-10 text-sm text-[#bbe3e4]">
        <p className="mx-auto flex max-w-[1080px] flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center leading-tight">
          <span>© AffordaTax Biz-in-a-Box, Inc.</span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="size-3.5" aria-hidden />
            1227 Peachtree Pkwy, Ste 206 Peachtree City, GA 30269
          </span>
          <a href="tel:6782789255" className="inline-flex items-center gap-1 hover:underline">
            <Phone className="size-3.5" aria-hidden />
            (678) 278-9255
          </a>
          <span className="inline-flex items-center gap-1">
            <Printer className="size-3.5" aria-hidden />
            Fax: (404) 829-2387
          </span>
        </p>
      </footer>
    </div>
  );
}
