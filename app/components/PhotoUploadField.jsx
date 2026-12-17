"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ImagePlus, Trash2, AlertCircle } from "lucide-react";

const ALLOWED_MIME = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_FILES = 8;
const MAX_FILE_BYTES = 5 * 1024 * 1024;

export default function PhotoUploadField({
  id = "photo-upload",
  label = "Foto's uploaden",
  hint = "JPG, PNG of WEBP · maximaal 8 foto's (max. 5 MB per foto)",
  required = false,
  files,
  onChange,
  error,
}) {
  const inputRef = useRef(null);
  const [localError, setLocalError] = useState("");
  const [dragActive, setDragActive] = useState(false);

  const previews = useMemo(
    () =>
      files.map((file) => ({
        file,
        url: URL.createObjectURL(file),
      })),
    [files]
  );

  useEffect(() => {
    return () => {
      previews.forEach((p) => URL.revokeObjectURL(p.url));
    };
  }, [previews]);

  const addFiles = (fileList) => {
    setLocalError("");
    const incoming = Array.from(fileList || []);
    if (!incoming.length) return;

    const validToAdd = [];
    for (const f of incoming) {
      if (!ALLOWED_MIME.has(f.type)) {
        setLocalError("Alleen JPG, PNG of WEBP afbeeldingen zijn toegestaan.");
        continue;
      }
      if (f.size > MAX_FILE_BYTES) {
        setLocalError(`"${f.name}" is groter dan 5 MB.`);
        continue;
      }
      validToAdd.push(f);
    }

    const combined = [...files, ...validToAdd];
    if (combined.length > MAX_FILES) {
      setLocalError(`Maximaal ${MAX_FILES} foto's toegestaan.`);
      onChange(combined.slice(0, MAX_FILES));
    } else if (validToAdd.length > 0) {
      onChange(combined);
    }
  };

  const removeAt = (idx) => {
    setLocalError("");
    onChange(files.filter((_, i) => i !== idx));
  };

  return (
    <div>
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="block text-sm font-medium text-[#111317]">
          {label} {required ? "*" : "(optioneel)"}
        </label>
        <span className="text-xs text-[#525866] tabular-nums">
          {files.length} / {MAX_FILES} foto&apos;s
        </span>
      </div>
      <p className="mt-1 text-xs text-[#525866]">{hint}</p>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          addFiles(e.dataTransfer.files);
        }}
        className={`mt-2.5 rounded-lg border-2 border-dashed p-5 text-center transition-colors ${
          dragActive
            ? "border-[#b91c1c] bg-red-50/40"
            : "border-neutral-300 bg-[#f4f5f7] hover:border-neutral-400"
        }`}
      >
        <input
          ref={inputRef}
          id={id}
          name="photos"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          className="sr-only"
          onChange={(e) => {
            addFiles(e.target.files);
            e.target.value = "";
          }}
        />
        <ImagePlus
          className="mx-auto h-7 w-7 text-neutral-500"
          aria-hidden="true"
        />
        <p className="mt-2 text-sm font-medium text-[#111317]">
          Sleep foto&apos;s hierheen of selecteer vanaf uw apparaat
        </p>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={files.length >= MAX_FILES}
          className="mt-3 inline-flex min-h-[40px] items-center rounded-md border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-[#111317] transition-colors hover:bg-neutral-50 disabled:opacity-50"
        >
          Foto&apos;s kiezen
        </button>
      </div>

      {(localError || error) && (
        <p
          role="alert"
          className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#b91c1c]"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {localError || error}
        </p>
      )}

      {previews.length > 0 && (
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {previews.map((item, idx) => (
            <li
              key={`${item.file.name}-${idx}`}
              className="group relative overflow-hidden rounded-lg border border-neutral-200 bg-white"
            >
              <img
                src={item.url}
                alt={`Geselecteerde foto ${idx + 1}: ${item.file.name}`}
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="flex items-center justify-between gap-1 px-2 py-1.5 text-[11px] text-[#525866]">
                <span className="truncate">{item.file.name}</span>
                <button
                  type="button"
                  onClick={() => removeAt(idx)}
                  aria-label={`Verwijder ${item.file.name}`}
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded text-neutral-500 hover:bg-red-50 hover:text-[#b91c1c]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
