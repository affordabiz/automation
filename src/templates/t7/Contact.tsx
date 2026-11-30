import type { ReactNode } from "react";
import { ContactForm, type ContactFormStyle } from "../shared/ContactForm";
import type { TemplateProps } from "../types";
import { oswald, telHref } from "./theme";

/** Email addresses and phone numbers inside the text become links. */
function linkify(text: string): ReactNode[] {
  return text.split(/(\S+@\S+\.[A-Za-z]{2,}|\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4})/).map((part, i) => {
    if (part.includes("@")) {
      return (
        <a key={i} href={`mailto:${part}`} className="text-[0.85em] hover:underline">
          {part}
        </a>
      );
    }
    if (part.replace(/\D/g, "").length >= 10) {
      return (
        <a key={i} href={telHref(part)} className="hover:underline">
          {part}
        </a>
      );
    }
    return part;
  });
}

/** Centred blue heading with a black rule, the page's text and the form. */
export function Contact({ site, copy }: TemplateProps) {
  const { contact } = copy;
  const fields = contact.form?.fields ?? ["First Name", "Last Name", "Email Address", "Subject", "Your Message"];
  const style: ContactFormStyle = {
    field:
      "w-full rounded-[7px] border border-[#DADBDD] bg-white px-4 py-2.5 text-[0.95rem] text-[#1E1F21] placeholder:text-[#7A7B7D] focus:border-(--t7-form) focus:outline-none",
    button:
      "inline-flex min-h-11 items-center justify-center rounded-[7px] bg-(--t7-form) px-5 py-2.5 text-base font-medium text-white transition-colors hover:bg-(--t7-navy)",
    plainButton: true,
    buttonRow: "flex justify-start",
    success: "flex flex-col items-center gap-3 rounded-lg bg-[#F1F5FB] p-8 text-center text-lg font-semibold text-(--t7-navy)",
    successIcon: "size-10 text-(--t7-blue)",
    labels: {
      name: fields.find((f) => /name/i.test(f)) ?? "Name",
      email: fields.find((f) => /email/i.test(f)) ?? "Email",
      message: fields.find((f) => /message/i.test(f)) ?? "Message",
      submit: contact.form?.submit ?? "Submit Form",
    },
    splitName: fields.includes("First Name") ? { first: "First Name", last: "Last Name" } : undefined,
    subject: fields.find((f) => /subject/i.test(f)),
  };
  const text = [contact.intro, contact.servingLine].filter(Boolean).join(" ");
  return (
    <section id="contact" className="scroll-mt-24 bg-white px-5 py-16 sm:px-8 lg:pt-[70px] lg:pb-32">
      <div className="mx-auto max-w-[1080px] text-center">
        <h2 className={`${oswald} text-[2.75rem] leading-[1.1] font-bold text-(--t7-blue) capitalize sm:text-[3.7rem]`}>{contact.heading}</h2>
        <div aria-hidden className="mx-auto mt-6 h-1 w-full max-w-[450px] bg-black" />
        {text && <p className="mt-8 font-(family-name:--t7-font-open) text-lg leading-[1.45] text-black sm:text-[1.15rem]">{linkify(text)}</p>}
      </div>
      <div className="mx-auto mt-6 max-w-[660px]">
        <ContactForm slug={site.slug} styles={style} />
      </div>
    </section>
  );
}
