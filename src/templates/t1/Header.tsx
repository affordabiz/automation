"use client";

import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useSiteHeader, visibleButtons } from "../shared/useSiteHeader";
import type { TemplateProps } from "../types";
import { externalProps, isExternal, sans, serif } from "./theme";

/** Orange top bar with a white menu and the dark green Hiree block on the right, as on WordPress. */
export function Header({ site, copy }: TemplateProps) {
  const { open, setOpen, scrolled, active, go, panelRef, toggleRef } = useSiteHeader(copy.nav);
  const buttons = visibleButtons(copy.headerButtons);
  const showLogo = !copy.look?.hideLogo && Boolean(site.logoUrl);

  return (
    <>
      <header className={`sticky top-0 z-50 bg-(--t1-orange) transition-shadow duration-300 ${scrolled ? "shadow-[0_8px_24px_-12px_rgba(0,0,0,0.45)]" : ""}`}>
        <div className="flex min-h-[72px] items-stretch gap-6 pl-5 sm:pl-8 lg:min-h-[102px] xl:pl-[12%]">
          {showLogo && (
            <a href="#home" onClick={(e) => go(e, "#home")} className="flex shrink-0 items-center py-2">
              <Image
                unoptimized
                priority
                src={site.logoUrl}
                alt={`${site.businessName} logo`}
                width={160}
                height={64}
                className="h-12 w-auto max-w-[9rem] object-contain lg:h-16 lg:max-w-[11rem]"
              />
            </a>
          )}

          <nav aria-label="Primary" className={`${sans} hidden items-center gap-6 xl:flex`}>
            {copy.nav.map((l) => (
              <a
                key={l.url + l.label}
                href={l.url}
                onClick={(e) => go(e, l.url)}
                aria-current={active === l.url ? "true" : undefined}
                {...externalProps(l.url)}
                className="relative py-2 text-base font-bold tracking-[2px] text-white uppercase transition-opacity hover:opacity-75"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="ml-auto flex items-stretch">
            {buttons.length > 0 && (
              <div className="my-2.5 mr-2.5 hidden items-center gap-8 bg-(--t1-green) px-10 md:flex">
                {buttons.map((b) => (
                  <a
                    key={b.url + b.label}
                    href={b.url}
                    {...externalProps(b.url)}
                    className={`${sans} max-w-[7rem] py-3 text-center text-[0.9rem] leading-[1.7] font-bold tracking-[2px] text-white uppercase transition-colors hover:text-(--t1-gold)`}
                  >
                    {b.label}
                  </a>
                ))}
              </div>
            )}
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="t1-mobile-menu"
              aria-label="Open menu"
              className="my-auto mr-5 grid size-11 place-items-center bg-(--t1-green) text-white transition hover:bg-(--t1-green-deep) sm:mr-8 xl:hidden"
            >
              <Menu className="size-5" aria-hidden />
            </button>
          </div>
        </div>
      </header>

      {/* Phone and tablet menu. */}
      <div className={`fixed inset-0 z-[60] xl:hidden ${open ? "visible" : "invisible"}`} aria-hidden={!open} inert={!open}>
        <button
          type="button"
          tabIndex={-1}
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
        />
        <div
          ref={panelRef}
          id="t1-mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          data-lenis-prevent
          className={`absolute inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-y-auto bg-white shadow-2xl transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex h-[72px] shrink-0 items-center justify-between bg-(--t1-orange) px-5">
            <span className={`${serif} truncate pr-4 text-xl font-bold text-white`}>{site.businessName}</span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="grid size-11 shrink-0 place-items-center bg-(--t1-green) text-white">
              <X className="size-5" aria-hidden />
            </button>
          </div>
          <nav aria-label="Mobile" className={`${sans} flex flex-col px-3 py-4`}>
            {copy.nav.map((l, i) => (
              <a
                key={l.url + l.label}
                href={l.url}
                onClick={(e) => go(e, l.url)}
                {...externalProps(l.url)}
                style={{ transitionDelay: open ? `${80 + i * 35}ms` : "0ms" }}
                className={`flex items-center justify-between px-4 py-3.5 text-lg font-bold tracking-[2px] uppercase transition-all duration-300 hover:bg-(--t1-pale) ${
                  active === l.url ? "text-(--t1-orange)" : "text-(--t1-green)"
                } ${open ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"}`}
              >
                {l.label}
                {isExternal(l.url) && <ArrowUpRight className="size-5 opacity-60" aria-hidden />}
              </a>
            ))}
          </nav>
          {buttons.length > 0 && (
            <div className="mt-auto space-y-3 p-5">
              {buttons.map((b) => (
                <a
                  key={b.url + b.label}
                  href={b.url}
                  {...externalProps(b.url)}
                  className={`${sans} flex min-h-12 w-full items-center justify-center bg-(--t1-green) px-6 font-bold tracking-[2px] text-white uppercase`}
                >
                  {b.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
