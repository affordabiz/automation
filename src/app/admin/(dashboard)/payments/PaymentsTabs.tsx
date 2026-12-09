import Link from "next/link";

const TABS = [
  { key: "payments", label: "Payments", href: "/admin/payments" },
  { key: "links", label: "Payment links", href: "/admin/payments/links" },
  { key: "packages", label: "Packages & prices", href: "/admin/payments/packages" },
] as const;

/** Sub-navigation shared by the payments pages. Links and packages are hidden without payments.manage. */
export function PaymentsTabs({ current, canManage }: { current: (typeof TABS)[number]["key"]; canManage: boolean }) {
  const tabs = canManage ? TABS : TABS.filter((t) => t.key === "payments");
  if (tabs.length === 1) return null;
  return (
    <nav aria-label="Payments sections" className="-mx-1 flex gap-1 overflow-x-auto border-b border-slate-200 px-1">
      {tabs.map((t) => {
        const on = t.key === current;
        return (
          <Link
            key={t.key}
            href={t.href}
            aria-current={on ? "page" : undefined}
            className={`-mb-px shrink-0 border-b-2 px-3.5 py-2.5 text-sm font-medium ${on ? "border-teal-800 text-teal-900" : "border-transparent text-slate-600 hover:text-slate-900"}`}
          >
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
}
