"use client";

import { ChevronRight, EllipsisVertical, FileText, Globe, LoaderCircle, Mail, Plus, Search, Trash2, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useOptimistic, useRef, useState, useTransition } from "react";
import type { ActionState } from "@/lib/admin/actionState";
import { ENTRY_STATUS_LABELS, ENTRY_TABS, type EntryListItem, type EntryStatus } from "@/lib/entries/mapping";
import { StatusBadge } from "../../_components/StatusBadge";
import { renewalEmail } from "@/lib/emails/renewal";
import { deleteEntriesAction, draftEntriesAction, publishEntriesAction, sendRenewalEmailsAction, setAutoPublishAction } from "./actions";

/** Most clients that can be selected (and emailed) at once. */
const MAX_SELECTED = 50;

/** Rows drawn at once; "Show more" adds another page. Keeps a 1,000-client list from rendering all at once. */
const PAGE_SIZE = 50;

type Row = EntryListItem & { dateLabel: string };

function matches(row: Row, terms: string[]): boolean {
  if (terms.length === 0) return true;
  const haystack = `${row.full_name} ${row.business_name} ${row.slug} ${row.email} ${row.phone}`.toLowerCase();
  return terms.every((t) => haystack.includes(t));
}

type SourceFilter = "all" | "wordpress" | "new";
const SOURCE_FILTERS: { key: SourceFilter; label: string }[] = [
  { key: "all", label: "All sources" },
  { key: "wordpress", label: "Imported" },
  { key: "new", label: "New sign-ups" },
];
const matchesSource = (row: Row, filter: SourceFilter) =>
  filter === "all" || (filter === "wordpress" ? row.source === "wordpress" : row.source !== "wordpress");

/** Small thumbnail; Sanity's image API resizes it server-side. */
function thumb(url: string | null): string | null {
  if (!url) return null;
  if (!url.includes("cdn.sanity.io/images/") || url.endsWith(".svg")) return url;
  return `${url}${url.includes("?") ? "&" : "?"}w=96&h=96&fit=max&auto=format`;
}

function Thumb({ url, label, rounded }: { url: string | null; label: string; rounded?: boolean }) {
  const src = thumb(url);
  const shape = rounded ? "rounded-full" : "rounded-lg";
  if (!src) {
    return (
      <span className={`grid size-9 shrink-0 place-items-center ${shape} border border-dashed border-slate-300 text-[10px] text-slate-400`} title={`No ${label.toLowerCase()}`}>
        —
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element -- small admin thumbnail from Sanity's CDN
    <img src={src} alt={label} loading="lazy" decoding="async" className={`size-9 shrink-0 ${shape} border border-slate-200 bg-white ${rounded ? "object-cover" : "object-contain p-0.5"}`} />
  );
}

function SourceTag({ source }: { source: Row["source"] }) {
  return source === "wordpress" ? (
    <span className="rounded bg-indigo-50 px-1.5 py-0.5 text-[11px] font-medium text-indigo-700">Imported</span>
  ) : (
    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-medium text-slate-600">Sign-up</span>
  );
}
type Operation = { type: "status"; ids: string[]; status: EntryStatus } | { type: "remove"; ids: string[] };

function applyOperation(rows: Row[], op: Operation): Row[] {
  if (op.type === "remove") return rows.filter((r) => !op.ids.includes(r.id));
  return rows.map((r) => (op.ids.includes(r.id) ? { ...r, status: op.status } : r));
}

function ReviewLink({ id, status, className = "" }: { id: string; status: EntryStatus; className?: string }) {
  const [intent, setIntent] = useState(false);
  return (
    <Link
      href={`/admin/clients/${id}`}
      prefetch={intent}
      onMouseEnter={() => setIntent(true)}
      onFocus={() => setIntent(true)}
      onTouchStart={() => setIntent(true)}
      className={`inline-flex items-center justify-center gap-1 rounded-lg bg-[#5DE5F0] px-3.5 py-2 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-[#38c9d6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${className}`}
    >
      {status === "pending" ? "Review" : "Open"}
      <ChevronRight className="size-4" aria-hidden />
    </Link>
  );
}

function RowMenu({
  row,
  canReview,
  canDelete,
  onPublish,
  onDraft,
  onDelete,
}: {
  row: Row;
  canReview: boolean;
  canDelete: boolean;
  onPublish: () => void;
  onDraft: () => void;
  onDelete: () => void;
}) {
  const [position, setPosition] = useState<{ top: number; right: number } | null>(null);
  const menu = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!position) return;
    const close = () => setPosition(null);
    const onPointer = (e: PointerEvent) => {
      if (!menu.current?.contains(e.target as Node) && !trigger.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        trigger.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    menu.current?.querySelector("button")?.focus();
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
    };
  }, [position]);

  if (!canReview && !canDelete) return null;
  const item = "flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-left text-sm font-medium";
  const run = (action: () => void) => {
    setPosition(null);
    action();
  };

  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-label={`More actions for ${row.business_name}`}
        aria-haspopup="menu"
        aria-expanded={Boolean(position)}
        onClick={(e) => {
          if (position) return setPosition(null);
          const rect = e.currentTarget.getBoundingClientRect();
          const menuHeight = 140;
          const top = rect.bottom + menuHeight + 8 > window.innerHeight ? rect.top - menuHeight - 4 : rect.bottom + 4;
          setPosition({ top, right: window.innerWidth - rect.right });
        }}
        className="grid size-9 shrink-0 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-teal-700"
      >
        <EllipsisVertical className="size-4" aria-hidden />
      </button>
      {position ? (
        <div
          ref={menu}
          role="menu"
          style={{ top: position.top, right: position.right }}
          className="fixed z-50 w-44 rounded-xl border border-slate-200 bg-white p-1 shadow-lg"
        >
          {canReview && row.status !== "approved" ? (
            <button type="button" role="menuitem" onClick={() => run(onPublish)} className={`${item} text-slate-700 hover:bg-slate-100`}>
              <Globe className="size-4" aria-hidden /> Publish
            </button>
          ) : null}
          {canReview && row.status !== "draft" ? (
            <button type="button" role="menuitem" onClick={() => run(onDraft)} className={`${item} text-slate-700 hover:bg-slate-100`}>
              <FileText className="size-4" aria-hidden /> Move to Draft
            </button>
          ) : null}
          {canDelete ? (
            <button type="button" role="menuitem" onClick={() => run(onDelete)} className={`${item} text-red-700 hover:bg-red-50`}>
              <Trash2 className="size-4" aria-hidden /> Delete
            </button>
          ) : null}
        </div>
      ) : null}
    </>
  );
}

function DeleteDialog({ count, onCancel, onConfirm }: { count: number; onCancel: () => void; onConfirm: () => void }) {
  const cancel = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    cancel.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onCancel]);
  const label = count === 1 ? "this client" : `${count} clients`;
  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/40 p-4" onClick={onCancel}>
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-title"
        aria-describedby="delete-description"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl"
      >
        <div className="grid size-10 place-items-center rounded-full bg-red-50 text-red-600">
          <Trash2 className="size-5" aria-hidden />
        </div>
        <h2 id="delete-title" className="mt-4 text-lg font-semibold">Delete {label}?</h2>
        <p id="delete-description" className="mt-1 text-sm text-slate-600">
          Any live webpage goes offline. Details, images, messages and enquiries are permanently deleted.
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <button ref={cancel} type="button" onClick={onCancel} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
            Cancel
          </button>
          <button type="button" onClick={onConfirm} className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

function RenewalDialog({
  rows,
  siteBase,
  renewPriceCents,
  onCancel,
  onConfirm,
}: {
  rows: Row[];
  siteBase: string;
  renewPriceCents?: number;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const cancel = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    cancel.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onCancel]);
  const withEmail = rows.filter((r) => r.email);
  const sample = withEmail[0] ?? rows[0];
  const preview = renewalEmail({
    fullName: sample?.full_name ?? "",
    businessName: sample?.business_name ?? "",
    pageUrl: `${siteBase}/${sample?.slug ?? ""}`,
    payUrl: `${siteBase}/pay?product=renew`,
    priceCents: renewPriceCents,
  });
  const missing = rows.length - withEmail.length;
  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/40 p-4" onClick={onCancel}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="renewal-title"
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[calc(100vh-2rem)] w-full max-w-2xl flex-col rounded-2xl bg-white shadow-xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 p-5">
          <div>
            <h2 id="renewal-title" className="text-lg font-semibold">Send renewal email</h2>
            <p className="mt-0.5 text-sm text-slate-600">
              To {withEmail.length} {withEmail.length === 1 ? "client" : "clients"}. Each one gets a button to the renewal payment page.
              {missing ? ` ${missing} without an email address will be skipped.` : ""}
            </p>
          </div>
          <button type="button" aria-label="Close" onClick={onCancel} className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100">
            <X className="size-4" aria-hidden />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto bg-slate-50 p-5">
          <p className="mb-2 text-xs font-medium text-slate-500">
            Subject: <span className="text-slate-800">{preview.subject}</span>
          </p>
          <iframe title="Email preview" srcDoc={preview.html} sandbox="" className="h-[420px] w-full rounded-lg border border-slate-200 bg-white" />
          <p className="mt-2 text-xs text-slate-500">
            Preview for {sample?.business_name || "the first client"}. The name and web address change for each client.
          </p>
        </div>
        <div className="flex justify-end gap-2 border-t border-slate-200 p-4">
          <button ref={cancel} type="button" onClick={onCancel} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
            Cancel
          </button>
          <button
            type="button"
            disabled={withEmail.length === 0}
            onClick={onConfirm}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#5DE5F0] px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-[#38c9d6] disabled:opacity-50"
          >
            <Mail className="size-4" aria-hidden /> Send to {withEmail.length}
          </button>
        </div>
      </div>
    </div>
  );
}

export function ClientsWorkspace(props: {
  rows: Row[];
  initialStatus: EntryStatus;
  autoPublish: boolean;
  canSetAuto: boolean;
  canReview: boolean;
  canDelete: boolean;
  siteBase: string;
  renewPriceCents?: number;
}) {
  const [rows, applyOptimistic] = useOptimistic(props.rows, applyOperation);
  const [autoPublish, setOptimisticAuto] = useOptimistic(props.autoPublish);
  const [status, setStatus] = useState<EntryStatus>(props.initialStatus);
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const [deleteIds, setDeleteIds] = useState<string[] | null>(null);
  const [renewalRows, setRenewalRows] = useState<Row[] | null>(null);
  const [notice, setNotice] = useState<ActionState | null>(null);
  const [pending, startTransition] = useTransition();
  const [query, setQuery] = useState("");
  const [source, setSource] = useState<SourceFilter>("all");
  const terms = useMemo(() => query.trim().toLowerCase().split(/\s+/).filter(Boolean), [query]);
  const matched = useMemo(() => rows.filter((r) => matches(r, terms) && matchesSource(r, source)), [rows, terms, source]);

  const counts = useMemo(() => {
    const totals: Record<EntryStatus, number> = { approved: 0, pending: 0, draft: 0, suspended: 0 };
    for (const r of matched) totals[r.status]++;
    return totals;
  }, [matched]);
  const visible = useMemo(() => matched.filter((r) => r.status === status), [matched, status]);
  const listKey = `${status}|${query}|${source}`;
  const [shown, setShown] = useState({ key: listKey, count: PAGE_SIZE });
  const pageCount = shown.key === listKey ? shown.count : PAGE_SIZE;
  const page = useMemo(() => visible.slice(0, pageCount), [visible, pageCount]);
  const selectedRows = visible.filter((r) => selected.has(r.id));
  const selectable = visible.slice(0, MAX_SELECTED);
  const allSelected = selectable.length > 0 && selectable.every((r) => selected.has(r.id));
  const atLimit = selected.size >= MAX_SELECTED;

  function changeFilter(next: EntryStatus) {
    setStatus(next);
    setSelected(new Set());
    window.history.replaceState(null, "", `/admin/clients?status=${next}`);
  }

  function toggle(id: string) {
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else if (next.size < MAX_SELECTED) next.add(id);
      return next;
    });
  }

  function run(op: Operation, action: (ids: string[]) => Promise<ActionState>) {
    setSelected(new Set());
    setNotice(null);
    startTransition(async () => {
      applyOptimistic(op);
      try {
        setNotice(await action(op.ids));
      } catch {
        setNotice({ error: "Something went wrong. Please try again." });
      }
    });
  }

  const publish = (ids: string[]) => run({ type: "status", ids, status: "approved" }, publishEntriesAction);
  const draft = (ids: string[]) => run({ type: "status", ids, status: "draft" }, draftEntriesAction);

  function sendRenewal(ids: string[]) {
    setSelected(new Set());
    setNotice(null);
    startTransition(async () => {
      try {
        setNotice(await sendRenewalEmailsAction(ids));
      } catch {
        setNotice({ error: "Couldn't send the renewal emails. Please try again." });
      }
    });
  }

  function toggleAuto() {
    const next = !autoPublish;
    setNotice(null);
    startTransition(async () => {
      setOptimisticAuto(next);
      try {
        setNotice(await setAutoPublishAction(next));
      } catch {
        setNotice({ error: "Couldn't save this setting." });
      }
    });
  }

  const selectedIds = selectedRows.map((r) => r.id);
  const bulkButton = "inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-white/10";

  return (
    <div className="mx-auto max-w-7xl space-y-5 pb-20">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Clients</h1>
          <p className="mt-0.5 text-sm text-slate-500">
            {rows.length} {rows.length === 1 ? "client" : "clients"}. Review, edit and publish their webpages.
          </p>
        </div>
        <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
          {props.canSetAuto ? (
            <div className="flex w-full items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-4 py-2.5 sm:w-auto">
              <div>
                <p id="auto-publish-label" className="text-sm font-semibold">Auto-publish</p>
                <p className="text-xs text-slate-500">{autoPublish ? "New clients go live instantly" : "Manual review required"}</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={autoPublish}
                aria-labelledby="auto-publish-label"
                onClick={toggleAuto}
                className={`relative h-6 w-11 shrink-0 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${autoPublish ? "bg-teal-600" : "bg-slate-300"}`}
              >
                <span className={`absolute left-0.5 top-0.5 size-5 rounded-full bg-white shadow transition-transform ${autoPublish ? "translate-x-5" : ""}`} />
              </button>
            </div>
          ) : null}
          {props.canReview ? (
            <Link
              href="/admin/clients/new"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#5DE5F0] px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-[#38c9d6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 sm:w-auto"
            >
              <Plus className="size-4" aria-hidden /> Add client
            </Link>
          ) : null}
        </div>
      </header>

      <div role="tablist" aria-label="Filter clients by status" className="-mx-1 flex gap-1 overflow-x-auto border-b border-slate-200 px-1">
        {ENTRY_TABS.map((s) => (
          <button
            key={s}
            type="button"
            role="tab"
            aria-selected={s === status}
            onClick={() => changeFilter(s)}
            className={`-mb-px flex shrink-0 items-center gap-2 border-b-2 px-3 py-2.5 text-sm font-medium transition ${s === status ? "border-teal-700 text-teal-800" : "border-transparent text-slate-500 hover:text-slate-900"}`}
          >
            {ENTRY_STATUS_LABELS[s]}
            <span className={`rounded-full px-2 py-0.5 text-xs tabular-nums ${s === status ? "bg-teal-50 text-teal-800" : "bg-slate-100 text-slate-600"}`}>{counts[s]}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelected(new Set());
          }}
          placeholder="Search by name, business, email, phone or slug"
          aria-label="Search clients by name, business name, email, phone or slug"
          className="block w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-10 pl-10 text-sm shadow-sm outline-none placeholder:text-slate-400 focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20 [&::-webkit-search-cancel-button]:hidden"
        />
        {query ? (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => setQuery("")}
            className="absolute top-1/2 right-2 grid size-7 -translate-y-1/2 place-items-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="size-4" aria-hidden />
          </button>
        ) : null}
      </div>
        <select
          value={source}
          onChange={(e) => {
            setSource(e.target.value as SourceFilter);
            setSelected(new Set());
          }}
          aria-label="Filter clients by where they came from"
          className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm shadow-sm outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20"
        >
          {SOURCE_FILTERS.map((f) => (
            <option key={f.key} value={f.key}>{f.label}</option>
          ))}
        </select>
      </div>

      {notice?.error || notice?.message ? (
        <div role={notice.error ? "alert" : "status"} className={`flex items-start justify-between gap-3 rounded-lg px-4 py-2.5 text-sm ${notice.error ? "bg-red-50 text-red-800" : "bg-emerald-50 text-emerald-900"}`}>
          <p>{notice.error ?? notice.message}</p>
          <button type="button" aria-label="Dismiss" onClick={() => setNotice(null)} className="shrink-0 rounded p-0.5 hover:bg-black/5">
            <X className="size-4" aria-hidden />
          </button>
        </div>
      ) : null}

      {visible.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          {terms.length > 0 ? (
            <>
              <p className="font-medium text-slate-700">No {ENTRY_STATUS_LABELS[status].toLowerCase()} clients match &ldquo;{query.trim()}&rdquo;</p>
              <p className="mt-1 text-sm text-slate-500">Try another word, or check the other tabs.</p>
              <button type="button" onClick={() => setQuery("")} className="mt-4 rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                Clear search
              </button>
            </>
          ) : (
            <>
              <p className="font-medium text-slate-700">No {ENTRY_STATUS_LABELS[status].toLowerCase()} clients</p>
              <p className="mt-1 text-sm text-slate-500">Clients with this status will appear here.</p>
            </>
          )}
        </div>
      ) : (
        <>
          <div className="hidden rounded-2xl border border-slate-200 bg-white md:block">
            <table className="w-full table-fixed text-left text-sm">
              <colgroup>
                <col className="w-10" />
                <col />
                <col />
                <col className="w-28" />
                <col className="w-36" />
                <col className="w-36" />
              </colgroup>
              <thead className="border-b border-slate-200 text-xs font-medium text-slate-500">
                <tr>
                  <th scope="col" className="py-3 pl-4">
                    <input
                      type="checkbox"
                      aria-label={visible.length > MAX_SELECTED ? `Select the first ${MAX_SELECTED} clients` : "Select all clients"}
                      title={visible.length > MAX_SELECTED ? `Selects the first ${MAX_SELECTED}` : undefined}
                      checked={allSelected}
                      onChange={() => setSelected(allSelected ? new Set() : new Set(selectable.map((r) => r.id)))}
                      className="size-4 rounded accent-teal-700"
                    />
                  </th>
                  <th scope="col" className="px-3 py-3 font-medium">Client</th>
                  <th scope="col" className="px-3 py-3 font-medium">Business &amp; webpage</th>
                  <th scope="col" className="px-3 py-3 font-medium">Date</th>
                  <th scope="col" className="px-3 py-3 font-medium">Status</th>
                  <th scope="col" className="py-3 pr-3"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {page.map((r) => (
                  <tr key={r.id} className={`transition-colors ${selected.has(r.id) ? "bg-teal-50/60" : "hover:bg-slate-50"}`}>
                    <td className="py-3 pl-4">
                      <input
                        type="checkbox"
                        aria-label={`Select ${r.business_name}`}
                        checked={selected.has(r.id)}
                        disabled={atLimit && !selected.has(r.id)}
                        title={atLimit && !selected.has(r.id) ? `Up to ${MAX_SELECTED} at a time` : undefined}
                        onChange={() => toggle(r.id)}
                        className="size-4 rounded accent-teal-700 disabled:opacity-40"
                      />
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <Thumb url={r.photo_url} label="Photo" rounded />
                        <div className="min-w-0">
                          <p className="truncate font-medium text-slate-900">{r.full_name || "—"}</p>
                          <p className="truncate text-xs text-slate-500" title={r.email || undefined}>{r.email || "No email"}</p>
                          {r.phone ? <p className="truncate text-xs text-slate-500">{r.phone}</p> : null}
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <Thumb url={r.logo_url} label="Logo" />
                        <div className="min-w-0">
                          <p className="truncate text-slate-800" title={r.business_name || undefined}>{r.business_name || "—"}</p>
                          <p className="truncate font-mono text-xs text-slate-500" title={`/${r.slug}`}>/{r.slug}</p>
                          <p className="mt-0.5 flex items-center gap-1.5 text-xs whitespace-nowrap text-slate-500">
                            T{r.template_number} <SourceTag source={r.source} />
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-xs text-slate-600">{r.dateLabel.split(",").slice(0, 2).join(",")}</td>
                    <td className="px-3 py-3"><StatusBadge status={r.status} /></td>
                    <td className="py-3 pr-3">
                      <div className="flex items-center justify-end gap-1">
                        <ReviewLink id={r.id} status={r.status} />
                        <RowMenu row={r} canReview={props.canReview} canDelete={props.canDelete} onPublish={() => publish([r.id])} onDraft={() => draft([r.id])} onDelete={() => setDeleteIds([r.id])} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="space-y-3 md:hidden">
            {page.map((r) => (
              <li key={r.id} className={`rounded-2xl border bg-white p-4 ${selected.has(r.id) ? "border-teal-600" : "border-slate-200"}`}>
                <div className="flex items-start gap-3">
                  <input type="checkbox" aria-label={`Select ${r.business_name}`} checked={selected.has(r.id)} disabled={atLimit && !selected.has(r.id)} onChange={() => toggle(r.id)} className="mt-1 size-4 shrink-0 rounded accent-teal-700 disabled:opacity-40" />
                  <Thumb url={r.logo_url} label="Logo" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-slate-900">{r.business_name || "—"}</p>
                    <p className="truncate text-sm text-slate-500">{r.full_name}</p>
                  </div>
                  <StatusBadge status={r.status} />
                </div>
                <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-slate-500">
                  <div className="col-span-2"><dt className="sr-only">Contact</dt><dd className="truncate">{r.email || "No email"}{r.phone ? ` · ${r.phone}` : ""}</dd></div>
                  <div><dt className="sr-only">Template</dt><dd className="flex items-center gap-1.5">Template {r.template_number} <SourceTag source={r.source} /></dd></div>
                  <div className="text-right"><dt className="sr-only">Date</dt><dd>{r.dateLabel.split(",").slice(0, 2).join(",")}</dd></div>
                  <div className="col-span-2"><dt className="sr-only">Slug</dt><dd className="truncate font-mono">/{r.slug}</dd></div>
                </dl>
                <div className="mt-3 flex items-center gap-2">
                  <ReviewLink id={r.id} status={r.status} className="flex-1" />
                  <RowMenu row={r} canReview={props.canReview} canDelete={props.canDelete} onPublish={() => publish([r.id])} onDraft={() => draft([r.id])} onDelete={() => setDeleteIds([r.id])} />
                </div>
              </li>
            ))}
          </ul>

          {visible.length > page.length ? (
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setShown({ key: listKey, count: pageCount + PAGE_SIZE })}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Show more ({visible.length - page.length} left)
              </button>
            </div>
          ) : null}
        </>
      )}

      {selectedIds.length > 0 ? (
        <div className="fixed inset-x-4 bottom-4 z-40 mx-auto flex max-w-xl flex-wrap items-center justify-between gap-1 rounded-xl bg-slate-900 px-3 py-2 text-white shadow-xl" style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}>
          <span className="px-2 text-sm font-medium">
            {selectedIds.length} selected{atLimit ? <span className="ml-1 text-xs text-slate-400">(max {MAX_SELECTED})</span> : null}
          </span>
          <div className="flex flex-wrap items-center">
            {props.canReview ? (
              <button type="button" onClick={() => setRenewalRows(selectedRows)} className={bulkButton}>
                <Mail className="size-4" aria-hidden /> Send renewal
              </button>
            ) : null}
            {props.canReview && selectedRows.some((r) => r.status !== "approved") ? (
              <button type="button" onClick={() => publish(selectedRows.filter((r) => r.status !== "approved").map((r) => r.id))} className={bulkButton}>
                <Globe className="size-4" aria-hidden /> Publish
              </button>
            ) : null}
            {props.canReview && selectedRows.some((r) => r.status !== "draft") ? (
              <button type="button" onClick={() => draft(selectedRows.filter((r) => r.status !== "draft").map((r) => r.id))} className={bulkButton}>
                <FileText className="size-4" aria-hidden /> Draft
              </button>
            ) : null}
            {props.canDelete ? (
              <button type="button" onClick={() => setDeleteIds(selectedIds)} className={`${bulkButton} text-red-300`}>
                <Trash2 className="size-4" aria-hidden /> Delete
              </button>
            ) : null}
            <button type="button" aria-label="Clear selection" onClick={() => setSelected(new Set())} className="rounded-lg p-2 hover:bg-white/10">
              <X className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      ) : null}

      {pending ? (
        <div role="status" className="fixed right-4 top-4 z-50 flex items-center gap-2 rounded-full bg-slate-900 px-3 py-1.5 text-xs font-medium text-white shadow-lg">
          <LoaderCircle className="size-3.5 animate-spin" aria-hidden /> Working
        </div>
      ) : null}

      {renewalRows ? (
        <RenewalDialog
          rows={renewalRows}
          siteBase={props.siteBase}
          renewPriceCents={props.renewPriceCents}
          onCancel={() => setRenewalRows(null)}
          onConfirm={() => {
            const ids = renewalRows.filter((r) => r.email).map((r) => r.id);
            setRenewalRows(null);
            sendRenewal(ids);
          }}
        />
      ) : null}

      {deleteIds ? (
        <DeleteDialog
          count={deleteIds.length}
          onCancel={() => setDeleteIds(null)}
          onConfirm={() => {
            const ids = deleteIds;
            setDeleteIds(null);
            run({ type: "remove", ids }, deleteEntriesAction);
          }}
        />
      ) : null}
    </div>
  );
}
