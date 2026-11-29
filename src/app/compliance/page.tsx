import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import { SiteFooter } from "@/components/site/SiteFooter";

const openSans = Open_Sans({ subsets: ["latin"], weight: ["400", "700"] });

export const metadata: Metadata = { title: "Compliance | PTIN-Certified Tax Preparer" };

/**
 * /compliance, as on the old site (Divi): the background picture, a one-line bold heading in Divi's
 * default 30px, and the training video in a white frame with a soft drop shadow.
 */
export default function CompliancePage() {
  return (
    <div className={`${openSans.className} flex min-h-screen flex-col bg-white`}>
      <main className="flex-1 bg-[url('/site/compliance-bg.png')] bg-cover bg-center px-4 pt-[54px] pb-[max(48px,6vw)]">
        <div className="mx-auto w-[80%] max-w-[1080px] max-sm:w-full">
          <h1 className="text-center text-[26px] leading-tight font-bold text-[#333] sm:text-[30px]">
            Compliance Docs-TaxProDocs &amp; E-Sign Training
          </h1>
          <div className="mx-auto mt-[30px] max-w-[830px] border-[10px] border-white bg-black shadow-[0_50px_80px_30px_rgba(0,0,0,0.3)]">
            <div className="aspect-video">
              <iframe
                src="https://player.vimeo.com/video/500171228?dnt=1"
                title="Compliance Docs-TaxProDocs & E-Sign Training"
                className="h-full w-full"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
