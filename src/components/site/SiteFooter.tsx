import Link from "next/link";

const link = "text-[#2ea3f2] hover:underline";

/**
 * The TaxPrep.me footer from the old site, word for word: one centred paragraph on beige,
 * with the coin photo faded behind it.
 */
export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#F5EFE4] px-4 py-8 text-center text-[15px] leading-[1.8] text-[#666] sm:py-10">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[url('/site/footer-coins.jpg')] bg-cover bg-center opacity-15" />
      <p className="mx-auto max-w-[1080px]">
        © <Link href="/" className={link}>TaxPrep.me</Link>. All rights reserved. This website and all contractor pages
        hosted under the <Link href="/" className={link}>TaxPrep.me</Link> domain are governed by our Privacy Policy and
        Terms and Conditions. By using this site, you agree to these policies.{" "}
        <Link href="/privacy-policy-2" className={`${link} mr-2`}>Privacy Policy</Link>
        <Link href="/term-condition" className={link}>Terms and Conditions</Link>
      </p>
    </footer>
  );
}
