"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowLeft, Check, ExternalLink, Mail, MailCheck, Plus, ScanSearch, Send } from "lucide-react";
import { lockScroll } from "@/lib/smoothScroll";

type Props = { email: string; url?: string };

const CONFETTI = [
  ["-9rem", "-6rem", "#015351", "0ms"],
  ["-6rem", "-9rem", "#FD7D00", "60ms"],
  ["-2rem", "-10rem", "#FEB336", "20ms"],
  ["2.5rem", "-10rem", "#C0294F", "90ms"],
  ["6rem", "-8.5rem", "#015351", "40ms"],
  ["9rem", "-5rem", "#113D3C", "110ms"],
  ["-10rem", "-1rem", "#FEB336", "130ms"],
  ["10rem", "-1.5rem", "#FD7D00", "70ms"],
  ["-7rem", "4rem", "#113D3C", "150ms"],
  ["7.5rem", "4rem", "#015351", "30ms"],
  ["-3rem", "6rem", "#C0294F", "100ms"],
  ["3.5rem", "6.5rem", "#FEB336", "170ms"],
] as const;

/** Animated "webpage being reviewed" illustration (pure SVG + CSS). */
function ReviewIllustration({ live }: { live: boolean }) {
  return (
    <div className="relative mx-auto size-60 sm:size-64" aria-hidden>
      {/* soft halo + orbit rings */}
      <div className="absolute inset-4 rounded-full bg-gradient-to-br from-(--t1-green)/25 via-(--t1-gold)/30 to-(--t1-orange)/25 blur-2xl" />
      <div className="absolute inset-0 rounded-full border border-dashed border-(--t1-green)/40 motion-safe:animate-[ab-spin_28s_linear_infinite]">
        <span className="absolute top-3 left-1/2 size-3 -translate-x-1/2 rounded-full bg-(--t1-orange) shadow-[0_0_12px_#FD7D00]" />
      </div>
      <div className="absolute inset-7 rounded-full border border-(--t1-orange)/30 motion-safe:animate-[ab-spin_18s_linear_infinite_reverse]">
        <span className="absolute bottom-2 left-1/2 size-2 -translate-x-1/2 rounded-full bg-(--t1-green)" />
      </div>

      {/* confetti burst */}
      <div className="absolute top-1/2 left-1/2 motion-reduce:hidden">
        {CONFETTI.map(([x, y, c, d], i) => (
          <span
            key={i}
            className="absolute size-2 rounded-[2px] opacity-0 motion-safe:animate-[ab-confetti_1.4s_cubic-bezier(.2,.7,.3,1)_forwards]"
            style={{ "--tx": x, "--ty": y, background: c, animationDelay: d } as CSSProperties}
          />
        ))}
      </div>

      {/* browser card */}
      <div className="absolute inset-0 grid place-items-center motion-safe:animate-[ab-float_6s_ease-in-out_infinite]">
        <div className="relative w-40 overflow-hidden rounded-2xl bg-white shadow-[0_25px_50px_-20px_rgba(15,23,42,0.45)] ring-1 ring-slate-200 sm:w-48">
          <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50 px-3 py-2">
            <span className="size-2 rounded-full bg-rose-400" />
            <span className="size-2 rounded-full bg-amber-400" />
            <span className="size-2 rounded-full bg-emerald-400" />
            <span className="ml-2 h-2 flex-1 rounded-full bg-slate-200" />
          </div>
          <div className="space-y-2 p-3">
            <div className="h-10 rounded-lg bg-gradient-to-r from-(--t1-green) to-(--t1-orange) sm:h-12" />
            <div className="ab-shimmer h-2 w-4/5 rounded-full" />
            <div className="ab-shimmer h-2 w-3/5 rounded-full" />
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              <div className="ab-shimmer h-6 rounded-md" />
              <div className="ab-shimmer h-6 rounded-md" />
              <div className="ab-shimmer h-6 rounded-md" />
            </div>
            <div className="ab-shimmer h-2 w-2/3 rounded-full" />
          </div>
          {!live && (
            <div className="pointer-events-none absolute inset-x-0 top-8 h-10 bg-gradient-to-b from-transparent via-(--t1-orange)/30 to-transparent motion-safe:animate-[ab-scan_2.8s_ease-in-out_infinite]" />
          )}
        </div>

        {live ? (
          <span className="absolute right-6 bottom-10 grid size-14 place-items-center rounded-full bg-(--t1-green) text-white shadow-lg shadow-(--t1-green)/40 ring-4 ring-white motion-safe:animate-[ab-pop_.6s_.3s_cubic-bezier(.3,1.6,.5,1)_both] sm:right-8">
            <Check className="size-7" strokeWidth={3} />
          </span>
        ) : (
          <span className="absolute top-1/2 left-1/2 motion-safe:animate-[ab-magnify_5s_ease-in-out_infinite]">
            <svg viewBox="0 0 64 64" className="size-14 -translate-x-1/2 -translate-y-1/2 drop-shadow-lg sm:size-16">
              <circle cx="26" cy="26" r="17" fill="rgba(255,255,255,0.55)" stroke="#06171E" strokeWidth="5" />
              <circle cx="20" cy="20" r="5" fill="white" opacity=".9" />
              <path d="M39 39l15 15" stroke="#06171E" strokeWidth="8" strokeLinecap="round" />
            </svg>
          </span>
        )}
      </div>

      {/* sparkles */}
      {[
        "top-6 right-8 text-(--t1-orange)",
        "bottom-8 left-5 text-(--t1-green) [animation-delay:.8s]",
        "top-16 left-3 text-(--t1-gold) [animation-delay:1.6s]",
      ].map((c) => (
        <svg key={c} viewBox="0 0 24 24" className={`absolute size-4 fill-current motion-safe:animate-[ab-twinkle_2.4s_ease-in-out_infinite] ${c}`}>
          <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
        </svg>
      ))}
    </div>
  );
}

const STEPS = [
  { icon: Send, title: "Request submitted", text: "We've received your details." },
  { icon: ScanSearch, title: "Team review", text: "We're checking your webpage." },
  { icon: MailCheck, title: "Link emailed", text: "Your webpage link lands in your inbox." },
];

function Timeline({ live }: { live: boolean }) {
  const active = live ? 3 : 1;
  return (
    <ol className="grid gap-3 text-left sm:grid-cols-3 sm:gap-4">
      {STEPS.map(({ icon: Icon, title, text }, i) => {
        const done = i < active;
        const current = i === active;
        return (
          <li
            key={title}
            className={`relative flex items-start gap-3 rounded-2xl p-4 ring-1 transition sm:flex-col sm:gap-3 ${
              current ? "bg-white shadow-md shadow-(--t1-green)/10 ring-(--t1-green)/40" : done ? "bg-(--t1-pale) ring-(--t1-green)/15" : "bg-white/60 ring-slate-200"
            }`}
          >
            <span
              className={`relative grid size-10 shrink-0 place-items-center rounded-xl ${
                done ? "bg-(--t1-green) text-white" : current ? "bg-(--t1-orange) text-white" : "bg-slate-100 text-slate-400"
              }`}
            >
              {current && <span className="absolute inset-0 rounded-xl bg-(--t1-orange)/40 motion-safe:animate-ping" />}
              {done ? <Check className="size-5" strokeWidth={3} /> : <Icon className="relative size-5" />}
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold tracking-widest text-slate-400 uppercase">Step {i + 1}</p>
              <p className={`mt-0.5 font-semibold ${done || current ? "text-(--t1-ink)" : "text-slate-500"}`}>{title}</p>
              <p className="mt-0.5 text-sm text-slate-500">{current ? "In progress…" : text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** Full-screen confirmation shown after the /create form is submitted. */
export function SubmittedView({ email, url }: Props) {
  const heading = useRef<HTMLHeadingElement>(null);
  const live = Boolean(url);

  useEffect(() => {
    lockScroll(true);
    heading.current?.focus();
    return () => lockScroll(false);
  }, []);

  return (
    <main
      data-lenis-prevent
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-gradient-to-br from-(--t1-pale) via-white to-[#FFF4E6] font-(family-name:--t1-font-sans)"
    >
      {/* animated background blobs */}
      <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-24 size-96 rounded-full bg-(--t1-green)/20 blur-3xl motion-safe:animate-[ab-blob_14s_ease-in-out_infinite]" />
        <div className="absolute top-1/3 -right-32 size-[28rem] rounded-full bg-(--t1-orange)/20 blur-3xl motion-safe:animate-[ab-blob_18s_ease-in-out_infinite_reverse]" />
        <div className="absolute -bottom-40 left-1/4 size-96 rounded-full bg-(--t1-gold)/20 blur-3xl motion-safe:animate-[ab-blob_16s_ease-in-out_infinite]" />
        <div className="absolute inset-0 bg-[radial-gradient(#0153510d_1px,transparent_1px)] [background-size:22px_22px]" />
      </div>

      <div className="relative mx-auto flex min-h-full max-w-3xl flex-col px-5 py-8 sm:py-10">
        <header className="flex items-center justify-between">
          <Link href="/" className="font-(family-name:--t1-font-serif) text-lg font-bold text-(--t1-green)">
            AffordaTax
          </Link>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm ring-1 ring-slate-200 backdrop-blur">
            <span className="relative flex size-2">
              <span className={`absolute inset-0 rounded-full ${live ? "bg-(--t1-green)" : "bg-(--t1-orange) motion-safe:animate-ping"}`} />
              <span className={`relative size-2 rounded-full ${live ? "bg-(--t1-green)" : "bg-(--t1-orange)"}`} />
            </span>
            {live ? "Published" : "Pending review"}
          </span>
        </header>

        <div className="flex flex-1 flex-col justify-center py-8 text-center sm:py-4 motion-safe:animate-[ab-rise_.7s_cubic-bezier(.2,.8,.2,1)_both]">
          <ReviewIllustration live={live} />

          <h1
            ref={heading}
            tabIndex={-1}
            className="mt-6 font-(family-name:--t1-font-serif) text-3xl font-bold tracking-tight text-balance text-(--t1-ink) outline-none sm:mt-4 sm:text-5xl"
          >
            {live ? "Your webpage is live" : "Your request is under review"}
          </h1>

          {live ? (
            <p className="mx-auto mt-4 max-w-xl text-base text-slate-600 sm:text-lg">
              Your webpage has been published and is ready to share.
            </p>
          ) : (
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Once our team approves your webpage, we&apos;ll email the link to
            </p>
          )}

          {!live && (
            <div className="mx-auto mt-4 inline-flex max-w-full items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-sm ring-1 ring-slate-200 sm:px-5">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-(--t1-pale) text-(--t1-green)">
                <Mail className="size-5" aria-hidden />
              </span>
              <span className="min-w-0 text-left font-semibold break-all text-slate-900">{email}</span>
            </div>
          )}

          {!live && (
            <div className="mt-10 sm:mt-8">
              <Timeline live={live} />
            </div>
          )}

          {!live && (
            <p className="mt-6 text-sm text-slate-500 sm:mt-5">
              Can&apos;t find our email? Check your spam or promotions folder.
            </p>
          )}

          <div className="mt-8 flex flex-col items-stretch sm:mt-6 justify-center gap-3 sm:flex-row sm:items-center">
            {live && url ? (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-(--t1-orange) px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-(--t1-orange)/30 transition hover:-translate-y-0.5 hover:bg-(--t1-orange-deep)"
              >
                <span className="truncate">{url.replace(/^https?:\/\//, "")}</span>
                <ExternalLink className="size-4 shrink-0" aria-hidden />
              </a>
            ) : (
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-(--t1-green) px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-(--t1-green)/25 transition hover:-translate-y-0.5 hover:bg-(--t1-green-deep)"
              >
                <ArrowLeft className="size-4" aria-hidden />
                Back to home
              </Link>
            )}
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-(--t1-green) ring-1 ring-(--t1-green)/30 transition hover:-translate-y-0.5 hover:ring-(--t1-green)"
            >
              <Plus className="size-4" aria-hidden />
              Create another webpage
            </button>
          </div>
        </div>

        <footer className="pt-4 text-center text-xs text-slate-400">© AffordaTax</footer>
      </div>
    </main>
  );
}
