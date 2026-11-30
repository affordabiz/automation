import Image from "next/image";
import { cleanDisclaimers, RefundOffers } from "../shared/RefundOffers";
import type { TemplateProps } from "../types";
import { container, h2, oswald } from "./theme";

export function CashAdvance({ copy }: TemplateProps) {
  const { loans } = copy;
  // Pages copied from WordPress keep their disclaimers exactly as written (numbers included).
  const disclaimers = loans.numbered === false ? loans.disclaimers : cleanDisclaimers(loans.disclaimers);
  // AffordaFinancial design: navy band with a white heading.
  const afs = copy.look?.style === "afs";
  const offerText = loans.cards.map((c) => `${c.title}: ${c.detail}`).join(". ");
  return (
    <section id="cash-advance" className={`scroll-mt-24 ${afs ? "bg-(--t5-slate)" : "bg-(--t5-grey)"} pt-16 pb-28 sm:pt-20 lg:pb-36`}>
      <div className={container}>
        <div className="text-center">
          <h2 className={`${h2} ${afs ? "text-white! lg:text-[3.1rem]!" : "text-black/60!"}`}>{loans.heading}</h2>
          {loans.subheading && <p className={`mt-3 text-[0.95rem] font-bold sm:text-lg ${afs ? "text-white" : "text-black"}`}>{loans.subheading}</p>}
        </div>
        <div className="mt-8 bg-white px-5 py-10 sm:px-10 lg:px-[10%] lg:py-12">
          <div className="mx-auto max-w-md overflow-hidden border-[5px] border-[#333] bg-white">
            {loans.partnerLogoUrl ? (
              <Image unoptimized src={loans.partnerLogoUrl} alt={loans.partnerName} width={600} height={142} className="h-auto w-full object-contain" />
            ) : (
              <p className={`${oswald} p-6 text-center text-4xl text-(--t5-red)`}>{loans.partnerName}</p>
            )}
          </div>
          {loans.offersImageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element -- the loan-offer picture copied from the WordPress page
            <img src={loans.offersImageUrl} alt={offerText || "Refund advance loan offers"} className="mt-1 h-auto w-full" />
          ) : (
            loans.cards.length > 0 && <RefundOffers cards={loans.cards} className="mt-4 rounded-none! shadow-none!" />
          )}
          {disclaimers.length > 0 && (
            <div className="mx-auto mt-8 max-w-3xl space-y-3 text-justify text-[0.72rem] leading-[1.6] text-[#555] sm:text-xs">
              {disclaimers.map((d, i) => (
                <p key={i}>{loans.numbered === false ? d : `${i + 1}. ${d}`}</p>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
