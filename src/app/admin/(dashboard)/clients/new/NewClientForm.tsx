"use client";

import { ArrowLeft, CircleCheck, CircleX, ExternalLink, Globe, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useState, useTransition, type FormEvent } from "react";
import { useSlugAvailability } from "@/app/create/useSlugAvailability";
import { ONBOARDING_FIELDS, type FieldDef } from "@/forms/onboarding.fields";
import { slugify } from "@/lib/slug";
import { TEMPLATE_CATALOG } from "@/templates/catalog";
import { inputClass, labelClass, Notice } from "../../../_components/forms";
import { ImageEditor } from "../ImageEditor";
import { createClientAction, type CreateClientState } from "./actions";

/** Hosting rejects requests over 4.5 MB, so both images together must stay under this. */
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

const field = (name: string): FieldDef => ONBOARDING_FIELDS.find((f) => f.name === name)!;
const TEXT_FIELDS = ["fullName", "businessName", "email", "phone", "servingArea", "address"].map(field);
const IMAGES = [
  { name: "logo", label: "Logo" },
  { name: "photo", label: "Photo" },
] as const;

const card = "space-y-4 rounded-2xl border border-slate-200 bg-white p-5";
const fieldError = "mt-1 text-sm text-red-600";

function Created({ created, onAnother }: { created: NonNullable<CreateClientState["created"]>; onAnother: () => void }) {
  const { publishError, emailStatus } = created;
  const button = "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition";
  const secondary = `${button} border border-slate-300 bg-white text-slate-700 hover:bg-slate-50`;
  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center">
      {publishError || created.savedAsDraft ? <CircleX className="mx-auto size-10 text-amber-600" aria-hidden /> : <CircleCheck className="mx-auto size-10 text-teal-700" aria-hidden />}
      <h1 className="mt-4 text-xl font-semibold">
        {created.savedAsDraft ? `${created.businessName} was saved as a draft` : publishError ? `${created.businessName} was saved, but isn't live yet` : `${created.businessName} is live`}
      </h1>
      <p className="mt-2 break-all text-sm text-slate-600">
        {created.savedAsDraft ? "Add a template, logo and photo from the client page, then publish." : (publishError ?? created.url)}
      </p>
      {!publishError && !created.savedAsDraft ? (
        <p className="mt-1 text-sm text-slate-500">
          {emailStatus === "sent"
            ? "The client was emailed their link."
            : emailStatus === "not_sent"
              ? "Email dry-run is on, so the client was not emailed."
              : "The email to the client failed to send."}
        </p>
      ) : null}
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {!publishError && !created.savedAsDraft ? (
          <a href={created.url} target="_blank" rel="noopener noreferrer" className={`${button} bg-[#5DE5F0] text-slate-900 hover:bg-[#38c9d6]`}>
            View webpage <ExternalLink className="size-4" aria-hidden />
          </a>
        ) : null}
        <Link href={`/admin/clients/${created.id}`} className={secondary}>Open client</Link>
        <button type="button" onClick={onAnother} className={secondary}>Add another</button>
      </div>
    </div>
  );
}

function ClientForm({ siteHost, onCreated }: { siteHost: string; onCreated: (c: NonNullable<CreateClientState["created"]>) => void }) {
  const [slug, setSlug] = useState("");
  const [slugEdited, setSlugEdited] = useState(false);
  const [state, setState] = useState<CreateClientState>({});
  const [saving, startSaving] = useTransition();
  const { status, checkNow } = useSlugAvailability(slug);
  const err = (name: string) => state.errors?.[name]?.[0];
  const slugBad = status.state === "taken" || status.state === "invalid";

  const pickSlug = (value: string) => {
    setSlugEdited(true);
    setSlug(value);
  };

  // Submitting manually keeps typed values and chosen images if validation fails.
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const files = IMAGES.map(({ name }) => data.get(name));
    if (files.reduce((total, f) => total + (f instanceof File ? f.size : 0), 0) > MAX_UPLOAD_BYTES) {
      return setState({ error: "The logo and photo are too large. Together they must be 4 MB or smaller." });
    }
    setState({});
    startSaving(async () => {
      try {
        const result = await createClientAction(data);
        if (result.created) onCreated(result.created);
        else setState(result);
      } catch {
        setState({ error: "Something went wrong. Check the clients list before trying again." });
      }
    });
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-3xl space-y-5">
      <Link href="/admin/clients" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900">
        <ArrowLeft className="size-4" aria-hidden /> Back to Clients
      </Link>
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Add client</h1>
        <p className="mt-0.5 text-sm text-slate-500">
          Every field is optional. With a template, logo and photo the webpage is published straight away and the client is emailed the link; otherwise the client is saved as a draft. No payment is taken.
        </p>
      </header>

      <section className={card}>
        <h2 className="font-semibold">Details</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {TEXT_FIELDS.map((def) => {
            const common = {
              id: `new-${def.name}`,
              name: def.name,
              maxLength: def.maxLength,
              placeholder: def.placeholder,
              "aria-invalid": err(def.name) ? true : undefined,
              className: inputClass,
            };
            return (
              <div key={def.name} className={def.type === "textarea" ? "sm:col-span-2" : ""}>
                <label htmlFor={common.id} className={labelClass}>{def.label}</label>
                {def.type === "textarea" ? (
                  <textarea rows={2} {...common} />
                ) : (
                  <input
                    type={def.type}
                    {...common}
                    onChange={
                      def.name === "businessName"
                        ? (e) => {
                            if (!slugEdited) setSlug(slugify(e.target.value));
                          }
                        : undefined
                    }
                  />
                )}
                {err(def.name) ? <p className={fieldError}>{err(def.name)}</p> : null}
              </div>
            );
          })}
        </div>
      </section>

      <section className={card}>
        <h2 className="font-semibold">Webpage</h2>
        <div>
          <label htmlFor="new-slug" className={labelClass}>Web address (slug)</label>
          <div className="flex items-center gap-1.5">
            <span className="mt-1 shrink-0 text-sm text-slate-500">{siteHost}/</span>
            <input
              id="new-slug"
              name="slug"
              maxLength={50}
              placeholder="Made from the business name if left blank"
              value={slug}
              autoComplete="off"
              spellCheck={false}
              aria-invalid={slugBad ? true : undefined}
              aria-describedby="new-slug-status"
              onChange={(e) => pickSlug(e.target.value.toLowerCase().replace(/\s+/g, "-"))}
              onBlur={checkNow}
              className={inputClass}
            />
          </div>
          <p id="new-slug-status" aria-live="polite" className={`mt-1 text-sm ${slugBad ? "text-red-600" : status.state === "available" ? "text-teal-700" : "text-slate-500"}`}>
            {status.state === "checking" ? "Checking…" : null}
            {status.state === "available" ? "Available" : null}
            {status.state === "invalid" || status.state === "taken" ? status.message : null}
            {status.state === "error" ? "Couldn't check this address right now. It's checked again when you publish." : null}
            {status.state === "taken" && status.suggestion ? (
              <>
                {" "}Try{" "}
                <button type="button" onClick={() => pickSlug(status.suggestion!)} className="font-semibold underline">{status.suggestion}</button>
              </>
            ) : null}
          </p>
        </div>
        <div>
          <label htmlFor="new-template" className={labelClass}>Template</label>
          <select id="new-template" name="templateNumber" defaultValue="" className={inputClass}>
            <option value="">No template yet</option>
            {TEMPLATE_CATALOG.filter((t) => t.status === "live").map((t) => (
              <option key={t.number} value={t.number}>{t.name}</option>
            ))}
          </select>
          {err("templateNumber") ? <p className={fieldError}>{err("templateNumber")}</p> : null}
          <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500">
            Preview:
            {TEMPLATE_CATALOG.filter((t) => t.status === "live").map((t) => (
              <a key={t.number} href={`/templates/${t.number}/preview`} target="_blank" rel="noopener noreferrer" className="font-medium text-teal-800 hover:underline">
                {t.name}
              </a>
            ))}
          </p>
        </div>
      </section>

      <section className={card}>
        <div>
          <h2 className="font-semibold">Logo and photo</h2>
          <p className="mt-0.5 text-xs text-slate-500">Logo: PNG, JPEG, WebP or SVG. Photo: PNG, JPEG or WebP. Together 4 MB or smaller.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {IMAGES.map(({ name, label }) => (
            <div key={name}>
              <ImageEditor name={name} label={label} current={null} accept={(field(name).accept ?? []).join(",")} />
              {err(name) ? <p className={fieldError}>{err(name)}</p> : null}
            </div>
          ))}
        </div>
      </section>

      <Notice state={{ error: state.error }} />
      <div className="flex justify-end gap-2">
        <Link href="/admin/clients" className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">Cancel</Link>
        <button
          type="submit"
          disabled={saving || slugBad || status.state === "checking"}
          className="inline-flex items-center gap-2 rounded-lg bg-[#5DE5F0] px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm hover:bg-[#38c9d6] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? <LoaderCircle className="size-4 animate-spin" aria-hidden /> : <Globe className="size-4" aria-hidden />}
          {saving ? "Publishing…" : "Add and publish"}
        </button>
      </div>
    </form>
  );
}

export function NewClientForm({ siteHost }: { siteHost: string }) {
  const [created, setCreated] = useState<CreateClientState["created"]>();
  return created ? (
    <Created created={created} onAnother={() => setCreated(undefined)} />
  ) : (
    <ClientForm siteHost={siteHost} onCreated={(c) => { setCreated(c); window.scrollTo({ top: 0 }); }} />
  );
}
