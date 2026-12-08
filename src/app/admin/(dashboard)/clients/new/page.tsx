import type { Metadata } from "next";
import { requirePermission } from "@/lib/admin/auth";
import { siteBase } from "@/lib/siteUrl";
import { NewClientForm } from "./NewClientForm";

export const metadata: Metadata = { title: "Add client" };

export default async function NewClientPage() {
  await requirePermission("entries.review");
  return <NewClientForm siteHost={siteBase().replace(/^https?:\/\//, "")} />;
}
