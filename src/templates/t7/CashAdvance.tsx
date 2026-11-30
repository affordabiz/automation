import Image from "next/image";
import { cleanDisclaimers, RefundOffers } from "../shared/RefundOffers";
import type { TemplateProps } from "../types";
import { container, poppins } from "./theme";

/** Refund Advantage logo, the framed loan-offer picture with its glow, the arrow and the disclaimers. */
export function CashAdvance({ copy }: TemplateProps) {
  const { loans } = copy;
  const disclaimers = loans.numbered === false ? loans.disclaimers : cleanDisclaimers(loans.disclaimers);
  const hasOffers = Boolean(loans.offersImageUrl) || loans.cards.length > 0;
  if (!hasOffers && disclaimers.length === 0) return null; // older pages had no cash-advance section
  const offerText = loans.cards.map((c) => `${c.title}: ${c.detail}`).join(". ");
  return (
    <section id="cash-advance" className="scroll-mt-24 bg-(--t7-band) py-16 lg:py-[70px]">
      <div className={container}>
        {loans.partnerLogoUrl && (
          <div className="mx-auto max-w-[598px] bg-white">
            <Image unoptimized src={loans.partnerLogoUrl} alt={loans.partnerName} width={598} height={170} className="h-auto w-full" />
          </div>
        )}
        {hasOffers && (
          <div className="mx-auto mt-14 max-w-[1120px] rounded-lg bg-(--t7-frame) px-3 shadow-[0_0_70px_10px_rgba(244,204,84,0.55)] sm:px-12">
            {loans.offersImageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element -- the loan-offer picture copied from the WordPress page
              <img src={loans.offersImageUrl} alt={offerText || "Refund advance loan offers"} className="h-auto w-full" />
            ) : (
              <RefundOffers cards={loans.cards} className="rounded-none! shadow-none!" />
            )}
          </div>
        )}
        {disclaimers.length > 0 && (
          <div className="mx-auto max-w-[1120px]">
            <Image unoptimized src="/templates/t6/arrow.png" alt="" width={124} height={80} className="mt-5 h-20 w-auto" />
            <div className={`${poppins} mt-6 space-y-7 text-[0.95rem] leading-[1.8] text-(--t7-ink) sm:text-base`}>
              {disclaimers.map((d, i) => (
                <p key={i}>{loans.numbered === false ? d : `${i + 1}. ${d}`}</p>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
