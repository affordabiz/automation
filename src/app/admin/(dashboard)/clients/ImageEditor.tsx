"use client";

import { ImagePlus, Trash2 } from "lucide-react";
import { useState } from "react";
import { labelClass } from "../../_components/forms";

const secondaryButton =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700";

export function ImageEditor({ name, label, current, accept }: { name: "logo" | "photo"; label: string; current: string | null; accept: string }) {
  const [preview, setPreview] = useState<string | null>(null);
  const [removed, setRemoved] = useState(false);
  const shown = preview ?? (removed ? null : current);
  return (
    <div>
      <p className={labelClass}>{label}</p>
      <div className="relative mt-1 grid h-40 place-items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
        {shown ? (
          // eslint-disable-next-line @next/next/no-img-element -- local or signed image preview
          <img src={shown} alt={`${label} preview`} className="size-full object-contain p-2" />
        ) : (
          <ImagePlus className="size-7 text-slate-400" aria-hidden />
        )}
      </div>
      <div className="mt-2 flex gap-2">
        <label className={`${secondaryButton} flex-1 cursor-pointer px-3 py-1.5 focus-within:outline-2 focus-within:outline-teal-700`}>
          <ImagePlus className="size-4" aria-hidden />
          {shown ? "Replace" : "Upload"}
          <input
            type="file"
            name={name}
            accept={accept}
            className="sr-only"
            onChange={(e) => {
              if (preview) URL.revokeObjectURL(preview);
              const file = e.target.files?.[0];
              setPreview(file ? URL.createObjectURL(file) : null);
              if (file) setRemoved(false);
            }}
          />
        </label>
        {shown ? (
          <button
            type="button"
            aria-label={`Remove ${label.toLowerCase()}`}
            onClick={(e) => {
              if (preview) URL.revokeObjectURL(preview);
              setPreview(null);
              setRemoved(true);
              const input = e.currentTarget.parentElement?.querySelector<HTMLInputElement>("input[type=file]");
              if (input) input.value = "";
            }}
            className="grid size-9 place-items-center rounded-lg border border-red-200 bg-white text-red-600 transition hover:bg-red-50"
          >
            <Trash2 className="size-4" aria-hidden />
          </button>
        ) : null}
      </div>
      {removed && !preview ? <input type="hidden" name={`remove_${name}`} value="1" /> : null}
    </div>
  );
}
