import { Check, Lock } from "lucide-react";
import { Source_Sans_3, Unna } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import { container, serif, T1_THEME } from "@/templates/t1/theme";
import { SiteFooter } from "./SiteFooter";

const serifFont = Unna({ subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"], variable: "--t1-font-serif" });
const sansFont = Source_Sans_3({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--t1-font-sans" });

const STEPS = ["Choose & pay", "Your details", "Go live"] as const;

/** Progress across the buy-a-webpage journey: /pay is step 1, /create is step 2. */
function Steps({ current }: { current: 1 | 2 | 3 }) {
  return (
    <ol className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-3 text-sm">
      {STEPS.map((label, i) => {
        const n = i + 1;
        const done = n < current;
        const active = n === current;
        return (
          <li key={label} className="flex items-center gap-3" aria-current={active ? "step" : undefined}>
            <span className="flex items-center gap-2.5">
              <span
                className={`grid size-8 place-items-center rounded-full text-sm font-bold ${
                  done
                    ? "bg-(--t1-orange) text-white"
                    : active
                      ? "bg-white text-(--t1-green-deep) ring-4 ring-white/20"
                      : "bg-white/10 text-white/60 ring-1 ring-inset ring-white/25"
                }`}
              >
                {done ? <Check className="size-4" strokeWidth={3} aria-hidden /> : n}
              </span>
              <span className={`font-semibold ${active || done ? "text-white" : "text-white/60"}`}>{label}</span>
            </span>
            {n < STEPS.length && <span aria-hidden className="hidden h-px w-10 bg-white/25 sm:block" />}
          </li>
        );
      })}
    </ol>
  );
}

/**
 * Branded frame for the /pay, /pay/success and /create pages, in Template 1's palette and fonts
 * (green, orange and gold; Unna headings over Source Sans), as on the TaxPrep.me pages.
 */
export function FunnelShell({
  eyebrow,
  title,
  intro,
  step,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  step?: 1 | 2 | 3;
  children: ReactNode;
}) {
  return (
    <div
      style={T1_THEME}
      className={`${serifFont.variable} ${sansFont.variable} flex min-h-screen flex-col overflow-x-clip bg-(--t1-pale) font-(family-name:--t1-font-sans) text-[16px] text-slate-700 antialiased sm:text-[17px]`}
    >
      <header className="sticky top-0 z-40 bg-(--t1-orange) shadow-[0_8px_24px_-16px_rgba(0,0,0,0.5)]">
        <div className={`${container} flex h-16 items-center justify-between gap-4`}>
          <Link href="/" className="flex shrink-0 items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-white">
            <span aria-hidden className={`${serif} grid size-9 place-items-center rounded-md bg-white text-xl font-bold text-(--t1-green)`}>A</span>
            <span className={`${serif} text-xl font-bold text-white`}>Affordabiz</span>
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-(--t1-ink)/15 px-3 py-1.5 text-xs font-bold tracking-wider text-white uppercase">
            <Lock className="size-3.5" aria-hidden />
            Secure &amp; private
          </span>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden bg-(--t1-green) text-white">
          <div aria-hidden className="pointer-events-none absolute -top-32 -right-32 size-[28rem] rounded-full bg-(--t1-orange)/20 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-24 size-80 rounded-full bg-(--t1-gold)/10 blur-3xl" />
          <div className={`${container} relative pt-14 pb-32 sm:pt-16 sm:pb-36`}>
            <p className={`${serif} text-xl text-(--t1-gold) italic sm:text-2xl`}>{eyebrow}</p>
            <h1 className={`${serif} mt-3 max-w-3xl text-[2.75rem] leading-[1.05] font-normal text-balance sm:text-6xl lg:text-[4.25rem]`}>
              {title}
            </h1>
            {intro && <div className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">{intro}</div>}
            {step && <Steps current={step} />}
          </div>
        </section>

        <div className={`${container} relative -mt-20 pb-20 sm:-mt-24 sm:pb-24`}>{children}</div>
      </main>

      <SiteFooter />
    </div>
  );
}

/** White panel used for every block on the funnel pages. */
export const panel =
  "rounded-3xl bg-white p-6 shadow-[0_24px_60px_-34px_rgba(1,83,81,0.45)] ring-1 ring-(--t1-green)/10 sm:p-8";

/** Orange call-to-action used on the funnel pages. */
export const funnelBtn =
  "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-(--t1-orange) px-8 py-3.5 text-[0.95rem] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(253,125,0,0.8)] transition duration-200 hover:-translate-y-0.5 hover:bg-(--t1-orange-deep) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--t1-orange) active:translate-y-px disabled:pointer-events-none disabled:opacity-45 disabled:shadow-none";

/** Shared input styling on the funnel pages. */
export const funnelInput =
  "mt-2 block w-full rounded-xl border-0 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm ring-1 ring-slate-300 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-(--t1-green) aria-[invalid=true]:ring-red-500";
