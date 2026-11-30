import Image from "next/image";
import { cleanDisclaimers, RefundOffers } from "../shared/RefundOffers";
import type { TemplateProps } from "../types";

const PREPACK = "/templates/wp/2020-10-TaxPrep-Graphics-01.jpg";
const PHOTO_MONEY = "/templates/wp/2020-10-TaxPrep-Graphics-04.jpg";
const PHOTO_DESK = "/templates/wp/2020-10-TaxPrep-Graphics-3.jpg";

/** Pre-pack loans picture on the green band, the Refund Advantage offer and disclaimers, then two photos. */
export function Loans({ copy }: TemplateProps) {
  const { loans } = copy;
  const disclaimers = loans.numbered === false ? loans.disclaimers : cleanDisclaimers(loans.disclaimers);
  const offerText = loans.cards.map((c) => `${c.title}: ${c.detail}`).join(". ");
  return (
    <section id="cash-advance" className="relative scroll-mt-24 bg-(--t1-green) pb-16 lg:bg-white lg:pb-[152px]">
      <div aria-hidden className="absolute top-24 bottom-0 left-0 hidden w-1/2 bg-(--t1-green) lg:block" />
      <div className="relative mx-auto grid max-w-[1080px] gap-10 px-5 pt-10 sm:px-8 lg:grid-cols-[320px_1fr] lg:gap-[60px] lg:px-0 lg:pt-0">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element -- pre-pack loans picture from the WordPress page */}
          <img src={PREPACK} alt="Pre-pack loans are here! Available starting January 2" className="mx-auto w-full max-w-[320px] border-[5px] border-[#333] lg:mt-[84px]" />
        </div>
        <div>
          <div className="mx-auto max-w-[608px] border-[5px] border-[#333] bg-white">
            {loans.partnerLogoUrl ? (
              <Image unoptimized src={loans.partnerLogoUrl} alt={loans.partnerName} width={608} height={144} className="h-auto w-full" />
            ) : (
              <p className="p-6 text-center text-4xl text-(--t1-orange)">{loans.partnerName}</p>
            )}
          </div>
          {loans.offersImageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element -- the loan-offer picture copied from the WordPress page
            <img src={loans.offersImageUrl} alt={offerText || "Refund advance loan offers"} className="h-auto w-full border-[5px] border-[#333] bg-white" />
          ) : (
            loans.cards.length > 0 && <RefundOffers cards={loans.cards} className="rounded-none! shadow-none!" />
          )}
          {disclaimers.length > 0 && (
            <div className="space-y-3 bg-white p-[30px] text-justify text-xs leading-[1.45] text-[#666]">
              {disclaimers.map((d, i) => (
                <p key={i}>{loans.numbered === false ? d : `${i + 1}. ${d}`}</p>
              ))}
            </div>
          )}
          <div className="mt-[60px] grid grid-cols-[1fr_1.2fr] items-start gap-6 sm:gap-[60px] lg:mr-[-68px]">
            {/* eslint-disable-next-line @next/next/no-img-element -- photo from the WordPress page */}
            <img src={PHOTO_MONEY} alt="" className="aspect-square w-full border-[5px] border-[#333] object-cover" />
            {/* eslint-disable-next-line @next/next/no-img-element -- photo from the WordPress page */}
            <img src={PHOTO_DESK} alt="" className="aspect-square w-full border-[5px] border-[#333] object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
