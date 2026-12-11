"use client";

import { useState } from "react";

const PRODUCTS = [
  "Education Loan",
  "eSIM",
  "Accommodation",
  "Bank Account",
  "Money Transfer",
  "UK Credit Card",
  "US Credit Card",
  "Flight Ticket",
];

const COUNTRIES = ["USA", "UK", "Canada", "Australia", "Germany", "Others"];

type CountryRow = { country: string; students: string };

const inputClass =
  "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none placeholder:text-slate-400 focus:border-[#FF6B35]";

export default function BusinessPotential({
  onBack,
  onNext,
}: {
  onBack: () => void;
  onNext: () => void;
}) {
  const [products, setProducts] = useState<string[]>([]);
  const [rows, setRows] = useState<CountryRow[]>([{ country: "", students: "" }]);

  const toggleProduct = (p: string) =>
    setProducts((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p],
    );

  const updateRow = (i: number, patch: Partial<CountryRow>) =>
    setRows((prev) => prev.map((r, idx) => (idx === i ? { ...r, ...patch } : r)));

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        onNext();
      }}
    >
      <section>
        <h3 className="text-base font-medium text-slate-700">
          Products you want to sell
        </h3>
        <div className="mt-4 flex flex-wrap gap-3">
          {PRODUCTS.map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={products.includes(p)}
              onClick={() => toggleProduct(p)}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold ${
                products.includes(p)
                  ? "border-[#1E2A4A] bg-[#1E2A4A] text-white"
                  : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </section>

      <section className="border-t border-slate-100 pt-6">
        <h3 className="text-base font-medium text-slate-700">
          Country-wise business potential
        </h3>
        <div className="mt-4 space-y-4">
          {rows.map((row, i) => (
            <div key={i} className="flex items-end gap-4">
              <label className="block flex-1 text-sm font-semibold text-slate-800">
                Country
                <select
                  value={row.country}
                  onChange={(e) => updateRow(i, { country: e.target.value })}
                  className={inputClass}
                >
                  <option value="">Select country</option>
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block flex-1 text-sm font-semibold text-slate-800">
                Students / year
                <input
                  type="number"
                  min={0}
                  value={row.students}
                  onChange={(e) => updateRow(i, { students: e.target.value })}
                  placeholder="0"
                  className={inputClass}
                />
              </label>
              <button
                type="button"
                aria-label="Remove country"
                disabled={rows.length === 1}
                onClick={() =>
                  setRows((prev) => prev.filter((_, idx) => idx !== i))
                }
                className="pb-2.5 text-2xl leading-none text-slate-400 hover:text-slate-700 disabled:invisible"
              >
                ×
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => setRows((prev) => [...prev, { country: "", students: "" }])}
            className="rounded-xl border border-dashed border-[#FF6B35] bg-[#FDF0EA] px-4 py-2 text-sm font-semibold text-[#FF6B35] hover:opacity-90"
          >
            + Add country
          </button>
        </div>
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
          Next
        </button>
      </div>
    </form>
  );
}
