"use client";

import { Contact, CreditCard, FileText, LayoutDashboard, ShieldCheck, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { hasPermission, type Permission } from "@/lib/admin/permissions";

const ITEMS: { label: string; href?: string; icon: typeof Users; permission?: Permission }[] = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Forms", href: "/admin/forms", icon: FileText, permission: "forms.view" },
  { label: "Clients", href: "/admin/clients", icon: Contact, permission: "entries.view" },
  { label: "Payments", href: "/admin/payments", icon: CreditCard, permission: "payments.view" },
  { label: "Team", href: "/admin/team", icon: Users, permission: "team.view" },
  { label: "Roles", href: "/admin/roles", icon: ShieldCheck, permission: "roles.manage" },
];

export function AdminNav({ isOwner, permissions }: { isOwner: boolean; permissions: Permission[] }) {
  const pathname = usePathname();
  const visible = ITEMS.filter((i) => !i.permission || hasPermission({ isOwner, permissions }, i.permission));

  return (
    <nav aria-label="Admin" className="flex gap-1 overflow-x-auto lg:flex-col">
      {visible.map(({ label, href, icon: Icon }) => {
        const content = (
          <>
            <Icon className="size-4 shrink-0" aria-hidden />
            <span>{label}</span>
          </>
        );
        const base = "flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium";
        if (!href) {
          return (
            <span key={label} className={`${base} cursor-not-allowed text-slate-700/60`} title="Coming soon">
              {content}
              <span className="ml-auto rounded bg-white/40 px-1.5 py-0.5 text-[10px] uppercase">Soon</span>
            </span>
          );
        }
        const active = href === "/admin" ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={label}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`${base} ${active ? "bg-white/60 text-slate-900" : "text-slate-800 hover:bg-white/40"}`}
          >
            {content}
          </Link>
        );
      })}
    </nav>
  );
}
