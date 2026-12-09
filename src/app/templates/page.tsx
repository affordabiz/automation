import type { Metadata } from "next";
import { Open_Sans, Playfair_Display } from "next/font/google";
import Image from "next/image";
import { TEMPLATE_CATALOG } from "@/templates/catalog";

export const metadata: Metadata = { title: "Templates | PTIN-Certified Tax Preparer" };

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["900"] });
const openSans = Open_Sans({ subsets: ["latin"], weight: ["500"] });

/**
 * /templates, as on the old site (Divi): the logo, one heading, and a button for each template that
 * opens its preview in a new tab. Seven buttons in rows of three, the last one centred.
 */
export default function TemplatesPage() {
  const templates = TEMPLATE_CATALOG.filter((t) => t.status === "live");
  return (
    <main className={`${openSans.className} flex min-h-screen flex-col items-center bg-white px-4 pt-[30px] pb-20 sm:px-[5%]`}>
      <Image src="/templates/wp/AT_logo.png" alt="AffordaTax" width={177} height={150} priority className="h-[150px] w-auto" />

      <h1 className={`${playfair.className} mt-[30px] max-w-3xl text-center text-[28px] leading-tight text-[#333] sm:text-[36px]`}>
        Please select your template below to preview
      </h1>

      <ul className="mt-12 grid w-full max-w-[880px] grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-3 sm:gap-y-9">
        {templates.map((t, i) => (
          <li
            key={t.number}
            // A lone last button sits in the middle column, as on the old page.
            className={`flex justify-center ${i === templates.length - 1 && templates.length % 3 === 1 ? "sm:col-start-2" : ""}`}
          >
            <a
              href={`/templates/${t.number}/preview`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block w-full max-w-[240px] rounded-[3px] border-2 border-[#2ea3f2] px-[1em] py-[0.3em] text-center text-xl leading-[1.7em] font-medium text-[#2ea3f2] transition duration-200 hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2ea3f2]"
            >
              {t.name}
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
