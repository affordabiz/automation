import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { visibleButtons } from "../shared/buttons";
import type { TemplateProps } from "../types";
import { externalProps, poppins, telHref } from "./theme";

/** Navy top bar: phone and email on the left, the logo in the middle, the Hiree button on the right. */
export function Header({ site, copy }: TemplateProps) {
  const buttons = visibleButtons(copy.headerButtons);
  const phone = copy.look?.headerPhone || site.phone;
  const email = copy.look?.headerEmail || site.email;
  return (
    <header className={`${poppins} sticky top-0 z-50 bg-(--t7-navy) text-white`}>
      <div className="mx-auto grid min-h-[80px] max-w-[1366px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 py-2.5 sm:px-8">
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
        <a href="#home" className="col-start-2 flex justify-center">
          <Image unoptimized priority src={site.logoUrl} alt={`${site.businessName} logo`} width={200} height={80} className="h-14 w-auto max-w-[10rem] object-contain sm:h-[70px] sm:max-w-[12rem]" />
        </a>
        <div className="flex justify-end">
          {buttons.map((b) => (
            <a
              key={b.url + b.label}
              href={b.url}
              {...externalProps(b.url)}
              className="rounded border border-[#161C28] bg-white px-3.5 py-3 text-sm font-semibold text-[#161C28] capitalize transition-colors hover:bg-[#161C28] hover:text-white sm:text-base"
            >
              {b.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
