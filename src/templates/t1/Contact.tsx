import type { ReactNode } from "react";
import { ContactForm, type ContactFormStyle } from "../shared/ContactForm";
import type { TemplateProps } from "../types";
import { btnOrange, serif, telHref } from "./theme";

const FORM_STYLE: ContactFormStyle = {
  field:
    "w-full border-0 bg-white px-4 py-4 text-[0.95rem] text-black placeholder:text-[#666] focus:outline-2 focus:outline-offset-0 focus:outline-(--t1-gold)",
  button: `${btnOrange} min-w-40`,
  buttonRow: "flex justify-end",
  plainButton: true,
  success: "flex flex-col items-center gap-3 bg-white/10 p-8 text-center text-lg font-semibold text-white",
  successIcon: "size-10 text-(--t1-gold)",
  labels: { name: "Full Name", email: "Email Address", phone: "Phone", message: "Message", submit: "Submit" },
};

/** Email addresses and phone numbers inside a line become links, as on the WordPress page. */
function linkify(text: string): ReactNode[] {
  return text.split(/(\S+@\S+\.[A-Za-z]{2,}|\(?\d{3}\)?[\s.-]?\d{3}[\s.-]\d{4})/).map((part, i) => {
    if (/@/.test(part)) {
      return (
        <a key={i} href={`mailto:${part}`} className="text-[#2ea3f2] hover:underline">
          {part}
        </a>
      );
    }
    if (/\d{3}[\s.-]\d{4}$/.test(part)) {
      return (
        <a key={i} href={telHref(part)} className="hover:underline">
          {part}
        </a>
      );
    }
    return part;
  });
}

/** Green panel (90% wide, from the left) with the centred heading, details and form. */
export function Contact({ site, copy }: TemplateProps) {
  const { contact } = copy;
  const nameLine = contact.nameLine ?? contact.credentialLine;
  const servingLine = contact.servingLine ?? `Serving ${site.servingArea} | ${site.phone} | ${site.email}`;
  return (
    <section id="contact" className="scroll-mt-24 bg-white">
      <div className="bg-(--t1-green) px-5 py-14 sm:px-8 lg:w-[90%] lg:pt-[30px] lg:pr-0 lg:pb-14 lg:pl-[10vw]">
        <div className="mx-auto max-w-[750px] text-center text-white sm:text-lg">
          <h2 className={`${serif} text-[2.75rem] leading-[1.1] text-(--t1-gold) sm:text-6xl lg:mt-10 lg:text-[4.5rem]`}>{contact.heading}</h2>
          {contact.intro && <p className="mt-10">{contact.intro}</p>}
          <p className="mt-6 leading-[1.85]">
            {nameLine}
            {nameLine && servingLine && <br />}
            {linkify(servingLine)}
          </p>
          {contact.details?.map((d) => (
            <p key={d.label} className="mt-6 leading-[1.85]">
              <span className="text-(--t1-gold-text)">{d.label}</span>
              <br />
              {linkify(d.value)}
            </p>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-[700px]">
          <ContactForm slug={site.slug} styles={FORM_STYLE} />
        </div>
      </div>
    </section>
  );
}
