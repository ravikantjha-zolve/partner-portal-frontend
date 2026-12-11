"use client";

import { useRef, useState } from "react";

const DOCUMENTS = [
  // The key is the backend DocumentType, which is also the file field name in the request.
  { key: "PAN", label: "PAN Card", required: true },
  { key: "AGREEMENT", label: "Signed Partner Agreement", required: false },
  { key: "GST", label: "GST Certificate", required: false },
  { key: "CIN", label: "CIN Certificate", required: false },
  { key: "OTHER", label: "Other Document", required: false },
];

function DocumentRow({
  label,
  required,
  file,
  onChange,
}: {
  label: string;
  required: boolean;
  file: File | null;
  onChange: (file: File | null) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 px-5 py-4">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-slate-800">
          {label}
          {required && <span className="ml-1 text-red-600">*</span>}
        </p>
        <p className="mt-1 truncate text-sm text-slate-500">
          {file ? file.name : "No file chosen"}
        </p>
      </div>
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        onChange={(e) => onChange(e.target.files?.[0] ?? null)}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="shrink-0 rounded-lg border border-[#FDF0EA] bg-[#FDF0EA] px-4 py-1.5 text-sm font-semibold text-[#DB6535] hover:opacity-80"
      >
        {file ? "Change" : "Upload"}
      </button>
    </div>
  );
}

export default function Documents({
  onBack,
  onSubmit,
  error: submitError,
}: {
  onBack: () => void;
  onSubmit: (files: Record<string, File | null>) => void;
  error?: string;
}) {
  const [files, setFiles] = useState<Record<string, File | null>>({});
  const [error, setError] = useState(false);

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        const missing = DOCUMENTS.some((d) => d.required && !files[d.key]);
        setError(missing);
        if (!missing) onSubmit(files);
      }}
    >
      <section>
        <h3 className="text-base font-medium text-slate-700">Documents</h3>
        <div className="mt-4 space-y-4">
          {DOCUMENTS.map((d) => (
            <DocumentRow
              key={d.key}
              label={d.label}
              required={d.required}
              file={files[d.key] ?? null}
              onChange={(f) => {
                setFiles((prev) => ({ ...prev, [d.key]: f }));
                setError(false);
              }}
            />
          ))}
        </div>
        {submitError && (
          <p className="mt-3 text-sm text-red-500">{submitError}</p>
        )}
        {error && (
          <p className="mt-3 text-sm text-red-500">
            Please upload the required documents
          </p>
        )}
      </section>

      <div className="flex justify-between">
        <button
          type="button"
          onClick={onBack}
          className="rounded-xl border border-slate-200 bg-white px-10 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
        >
          Back
        </button>
        <button
          type="submit"
          className="rounded-xl bg-[#FF6B35] px-10 py-2.5 text-sm font-semibold text-white hover:opacity-90"
        >
          Submit for verification
        </button>
      </div>
    </form>
  );
}
