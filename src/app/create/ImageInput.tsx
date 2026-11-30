"use client";

import { useState } from "react";
import { ImagePlus } from "lucide-react";

export function ImageInput(props: {
  name: string;
  label: string;
  accept: readonly string[];
  help: string;
  error?: string;
  rounded?: boolean;
  /** An image already on the client's webpage. When set, choosing a new file is optional. */
  existingUrl?: string | null;
}) {
  const [preview, setPreview] = useState<string | null>(null);
  const shown = preview ?? props.existingUrl ?? null;
  const id = `field-${props.name}`;
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-(--t1-ink)">
        {props.label}
      </label>
      <div className="mt-2 flex items-center gap-4">
        <div
          className={`grid size-20 shrink-0 place-items-center overflow-hidden bg-(--t1-pale) ring-1 ring-(--t1-green)/15 ${props.rounded ? "rounded-full" : "rounded-xl"}`}
        >
          {shown ? (
            // eslint-disable-next-line @next/next/no-img-element -- local object URL or existing image preview
            <img src={shown} alt="" className="size-full object-cover" />
          ) : (
            <ImagePlus className="size-6 text-(--t1-green)/60" aria-hidden />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <input
            id={id}
            name={props.name}
            type="file"
            required={!props.existingUrl}
            accept={props.accept.join(",")}
            aria-invalid={props.error ? true : undefined}
            aria-describedby={`${id}-help`}
            onChange={(e) => {
              if (preview) URL.revokeObjectURL(preview);
              const file = e.target.files?.[0];
              setPreview(file ? URL.createObjectURL(file) : null);
            }}
            className="block w-full text-sm text-slate-600 file:mr-4 file:rounded-full file:border-0 file:bg-(--t1-green) file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-(--t1-green-deep) file:cursor-pointer file:transition"
          />
          <p id={`${id}-help`} className="mt-1 text-xs text-slate-500">
            {props.help}
          </p>
          {props.error && <p className="mt-1 text-sm text-red-600">{props.error}</p>}
        </div>
      </div>
    </div>
  );
}
