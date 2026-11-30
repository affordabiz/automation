import Image from "next/image";
import { cleanDisclaimers, RefundOffers } from "../shared/RefundOffers";
import type { TemplateProps } from "../types";
import { container } from "./variant";

/** "AVAILABLE Starting January 2": the first word in bold yellow, as on WordPress. */
function Badge({ text }: { text: string }) {
  const [first, ...rest] = text.split(" ");
  return (
    <p className="mt-3 text-sm text-white sm:text-base">
      <strong className="text-(--x-accent) uppercase">{first}</strong> {rest.join(" ")}
    </p>
  );
}

/** Grey-green band: Refund Advantage logo; the pre-pack box and loan picture on the left, arrow and disclaimers on the right. */
export function CashAdvance({ copy }: TemplateProps) {
  const { loans } = copy;
  const disclaimers = loans.numbered === false ? loans.disclaimers : cleanDisclaimers(loans.disclaimers);
  const hasOffers = Boolean(loans.offersImageUrl) || loans.cards.length > 0;
  const hasPromo = loans.promoLines.length > 0;
  if (!hasOffers && !hasPromo && disclaimers.length === 0) return null;
  const offerText = loans.cards.map((c) => `${c.title}: ${c.detail}`).join(". ");
  return (
    <section id="cash-advance" className="scroll-mt-32 bg-(--x-light) py-14 lg:pt-[60px] lg:pb-0">
      <div className={container}>
        {loans.partnerLogoUrl && (
          <div className="mx-auto max-w-[598px] bg-white">
            <Image unoptimized src={loans.partnerLogoUrl} alt={loans.partnerName} width={598} height={170} className="h-auto w-full" />
          </div>
        )}
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[520px_1fr] lg:gap-6">
          <div className="space-y-6">
            {hasPromo && (
              <div className="bg-black px-6 py-7 shadow-[0_0_60px_8px_rgba(255,193,7,0.45)]">
                {loans.promoLines.map((line) => (
                  <p key={line} className="text-[1.8rem] leading-[1.2] font-bold text-white uppercase sm:text-[2.1rem]">
                    {line}
                  </p>
                ))}
                {loans.promoBadge && <Badge text={loans.promoBadge} />}
              </div>
            )}
            {hasOffers && (
              <div className="bg-(--x-dark-green) px-3 shadow-[0_0_60px_8px_rgba(255,193,7,0.45)]">
                {loans.offersImageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element -- the loan-offer picture copied from the WordPress page
                  <img src={loans.offersImageUrl} alt={offerText || "Refund advance loan offers"} className="h-auto w-full" />
                ) : (
                  <RefundOffers cards={loans.cards} className="rounded-none! shadow-none!" />
                )}
              </div>
            )}
          </div>
          {disclaimers.length > 0 && (
            <div>
              <Image unoptimized src="/templates/t6/arrow.png" alt="" width={124} height={80} className="h-14 w-auto" />
              <div className="mt-5 space-y-5 text-[0.85rem] leading-[1.7] text-[#222] lg:pb-14">
                {disclaimers.map((d, i) => (
                  <p key={i}>{loans.numbered === false ? d : `${i + 1}. ${d}`}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
