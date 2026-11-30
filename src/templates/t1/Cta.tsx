import type { TemplateProps } from "../types";
import { btnOrange, serif } from "./theme";

/** "Ready To Get Started?" with the orange button, centred on white. */
export function Cta({ copy }: TemplateProps) {
  if (!copy.cta.heading && !copy.cta.buttonLabel) return null;
  return (
    <section className="bg-white px-5 py-16 text-center lg:pt-[52px] lg:pb-[54px]">
      {copy.cta.heading && (
        <h2 className={`${serif} mx-auto max-w-[750px] text-[2.75rem] leading-[1.1] text-[#333] sm:text-6xl lg:text-[4.5rem]`}>{copy.cta.heading}</h2>
      )}
      {copy.cta.buttonLabel && (
        <a href="#contact" className={`${btnOrange} mt-10`}>
          {copy.cta.buttonLabel}
        </a>
      )}
    </section>
  );
}
