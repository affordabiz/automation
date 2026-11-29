import { Open_Sans } from "next/font/google";
import { SiteFooter } from "./SiteFooter";

const openSans = Open_Sans({ subsets: ["latin"], weight: ["400", "500", "700"] });

export type LegalBlock = string | { list: string[] } | { label: string; list: string[] };
export interface LegalSection {
  heading: string;
  body: LegalBlock[];
}

/**
 * Privacy Policy and Terms & Conditions, verbatim from the old site and styled like it (Divi defaults):
 * a regular-weight title, bold section headings, lists as plain lines, and a short centred rule
 * between sections. The text sits in the left column, as on the old page.
 */
export function LegalPage({ title, sections }: { title: string; sections: LegalSection[] }) {
  return (
    <div className={`${openSans.className} flex min-h-screen flex-col bg-white text-[15px] leading-[1.7] text-[#666]`}>
      <main className="mx-auto w-full max-w-[1080px] flex-1 px-4 pt-[58px] pb-12 sm:w-[80%] sm:px-0">
        <div className="max-w-[700px]">
          <h1 className="text-[30px] leading-tight font-medium text-[#333]">{title}</h1>
          <p className="mt-[30px]">
            <strong className="font-bold">Effective Date:</strong> November 1, 2025
            <br />
            <strong className="font-bold">Website:</strong> TaxPrep.me
          </p>
          {sections.map((s, n) => (
            <section key={s.heading}>
              {n > 0 && <hr className="mx-auto my-6 w-[88px] border-t-2 border-[#333]/70" />}
              <h2 className={`${n === 0 ? "mt-6" : ""} pb-2.5 text-[26px] leading-tight font-bold text-[#333]`}>{s.heading}</h2>
              <div className="space-y-[1em]">
                {s.body.map((b, i) =>
                  typeof b === "string" ? (
                    <p key={i}>{b}</p>
                  ) : (
                    <p key={i}>
                      {"label" in b && (
                        <>
                          <strong className="font-bold">{b.label}</strong>
                          <br />
                        </>
                      )}
                      {b.list.map((item, j) => (
                        <span key={item}>
                          {j > 0 && <br />}
                          {item}
                        </span>
                      ))}
                    </p>
                  ),
                )}
              </div>
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
