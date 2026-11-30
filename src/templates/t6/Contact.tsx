import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { ContactForm, type ContactFormStyle } from "../shared/ContactForm";
import type { TemplateProps } from "../types";
import { telHref } from "./variant";

/** Email addresses and phone numbers inside the text become links. */
function linkify(text: string): ReactNode[] {
  return text.split(/(\S+@\S+\.[A-Za-z]{2,}|\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4})/).map((part, i) => {
    if (part.includes("@")) {
      return (
        <a key={i} href={`mailto:${part}`} className="text-[#2ea3f2] hover:underline">
          {part}
        </a>
      );
    }
    if (part.replace(/\D/g, "").length >= 10) {
      return (
        <a key={i} href={telHref(part)} className="text-[#2ea3f2] hover:underline">
          {part}
        </a>
      );
    }
    return part;
  });
}

/** "Ready To Get Started?" with the black button, between the two illustrated people. */
export function Cta({ copy }: TemplateProps) {
  if (!copy.cta.heading && !copy.cta.buttonLabel) return null;
  return (
    <section className="relative overflow-hidden bg-white px-5 pt-14 pb-10 text-center">
      <Image unoptimized src="/templates/t6/person-right.png" alt="" width={270} height={640} className="pointer-events-none absolute top-0 left-[2%] hidden h-[22rem] w-auto lg:block" />
      <Image unoptimized src="/templates/t6/person-left.png" alt="" width={270} height={640} className="pointer-events-none absolute top-6 right-[2%] hidden h-[22rem] w-auto lg:block" />
      {copy.cta.heading && <h2 className="relative text-[2rem] leading-tight font-bold text-(--x-accent) capitalize sm:text-[2.3rem]">{copy.cta.heading}</h2>}
      {copy.cta.buttonLabel && (
        <a
          href="#contact"
          className="relative mt-4 inline-flex min-h-11 items-center gap-2.5 bg-black px-4 py-2 text-[0.9rem] font-semibold text-white uppercase transition-colors hover:bg-(--x-accent) hover:text-black"
        >
          {copy.cta.buttonLabel}
          <ArrowRight className="size-4" strokeWidth={2.5} aria-hidden />
        </a>
      )}
    </section>
  );
}

/** White card with the yellow heading, the page's own text, a rule and the form. */
export function Contact({ site, copy }: TemplateProps) {
  const { contact } = copy;
  const fields = contact.form?.fields ?? ["Name", "Email", "Subject", "Message"];
  const style: ContactFormStyle = {
    field:
      "w-full border border-[#69727D] bg-white px-4 py-2.5 text-[0.95rem] text-[#222] placeholder:text-[#7A7B7D] focus:border-black focus:outline-none",
    button:
      "inline-flex min-h-11 items-center justify-center bg-(--x-accent) px-6 py-2.5 text-base font-semibold text-black transition-colors hover:bg-black hover:text-(--x-accent)",
    plainButton: true,
    success: "flex flex-col items-center gap-3 bg-[#F6F6F6] p-8 text-center text-lg font-semibold text-black",
    successIcon: "size-10 text-(--x-accent-deep)",
    labels: {
      name: fields.find((f) => /name/i.test(f)) ?? "Name",
      email: fields.find((f) => /email/i.test(f)) ?? "Email",
      message: fields.find((f) => /message/i.test(f)) ?? "Message",
      submit: contact.form?.submit ?? "Send",
    },
    splitName: fields.includes("First Name") ? { first: "First Name", last: "Last Name" } : undefined,
    subject: fields.find((f) => /subject/i.test(f)),
  };
  const text = [contact.intro, contact.servingLine].filter(Boolean).join(" ");
  return (
    <section id="contact" className="scroll-mt-32 bg-white px-5 pb-16 sm:px-8">
      <div className="mx-auto max-w-[760px] bg-white px-5 py-8 text-center shadow-[0_0_24px_-6px_rgba(0,0,0,0.25)] sm:px-10">
        <h2 className="text-[2rem] leading-tight font-bold text-(--x-accent) capitalize sm:text-[2.3rem]">{contact.heading}</h2>
        {text && <p className="mt-5 text-[0.95rem] leading-[1.7] text-[#222]">{linkify(text)}</p>}
        <div aria-hidden className="mx-auto mt-5 h-px w-full max-w-[540px] bg-[#C8C8C8]" />
        <div className="mt-6 text-left">
          <ContactForm slug={site.slug} styles={style} />
        </div>
      </div>
    </section>
  );
}
