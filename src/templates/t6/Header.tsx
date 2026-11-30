import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { visibleButtons } from "../shared/buttons";
import type { TemplateProps } from "../types";
import { externalProps, telHref } from "./variant";

/** Black contact bar (phone and email left, Hiree button right) above a white logo bar, as on WordPress. */
export function Header({ site, copy }: TemplateProps) {
  const buttons = visibleButtons(copy.headerButtons);
  const phone = copy.look?.headerPhone || site.phone;
  const email = copy.look?.headerEmail || site.email;
  return (
    <header className="sticky top-0 z-50 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.6)]">
      <div className="bg-black text-white">
        <div className="mx-auto flex min-h-[64px] max-w-[1366px] items-center gap-4 px-5 py-2.5 sm:px-8">
          <div className="hidden items-center text-sm md:flex">
            <a href={telHref(site.phone)} className="flex items-center gap-3 border-r-[3px] border-white pr-6 hover:underline lg:pr-14">
              <Phone className="size-3.5 fill-current" aria-hidden />
              {phone}
            </a>
            <a href={`mailto:${site.email}`} className="flex min-w-0 items-center gap-3 pl-3 break-all hover:underline">
              <Mail className="size-3.5 shrink-0" aria-hidden />
              {email}
            </a>
          </div>
          <a href={telHref(site.phone)} className="flex items-center gap-2 text-sm md:hidden">
            <Phone className="size-3.5 fill-current" aria-hidden />
            {phone}
          </a>
          <div className="ml-auto flex gap-2">
            {buttons.map((b) => (
              <a
                key={b.url + b.label}
                href={b.url}
                {...externalProps(b.url)}
                className="rounded border border-[#161C28] bg-white px-3 py-2.5 text-sm font-semibold text-[#161C28] capitalize transition-colors hover:bg-(--x-accent)"
              >
                {b.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="bg-white">
        <div className="mx-auto flex max-w-[1366px] items-center px-5 py-2.5 sm:px-8 lg:px-20">
          <a href="#home" className="flex items-center">
            <Image unoptimized priority src={site.logoUrl} alt={`${site.businessName} logo`} width={200} height={60} className="h-11 w-auto max-w-[12rem] object-contain sm:h-[52px]" />
          </a>
        </div>
      </div>
    </header>
  );
}
