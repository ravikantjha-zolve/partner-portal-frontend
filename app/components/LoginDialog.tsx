"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { API_URL } from "../config";
import { errorMessage, setToken } from "../auth";

type LoginDialogProps = {
  open: boolean;
  onClose: () => void;
  onSignup: () => void;
};

const inputClass =
  "mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none placeholder:text-slate-400 focus:border-[#FF6B35]";

export default function LoginDialog({
  open,
  onClose,
  onSignup,
}: LoginDialogProps) {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Reset everything whenever the dialog closes
  useEffect(() => {
    if (open) return;
    setPhone("");
    setPin("");
    setError("");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!phone.trim() || !/^\d{4}$/.test(pin)) {
      setError("Enter your mobile number and 4-digit PIN");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}/api/partner-portal/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: phone.trim(), pin }),
      });
      const body = await res.json().catch(() => null);
      if (!res.ok) throw new Error(errorMessage(body, "Login failed. Please try again."));
      setToken(body.data.token);
      onClose();
      router.push("/portal/profile");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-title"
        className="relative w-full max-w-[440px] rounded-3xl bg-white p-8 text-slate-900 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-6 top-6 text-2xl leading-none text-slate-500 hover:text-slate-800"
        >
          ×
        </button>

        <h2 id="login-title" className="text-3xl font-medium">
          Partner login
        </h2>
        <p className="mt-2 text-slate-500">
          Log in with your mobile number and PIN.
        </p>

        <form className="mt-6" noValidate onSubmit={handleSubmit}>
          <label htmlFor="phone" className="block text-sm font-semibold">
            Phone
          </label>
          <input
            id="phone"
            type="tel"
            inputMode="numeric"
            maxLength={10}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile number"
            className={inputClass}
          />

          <label htmlFor="pin" className="mt-4 block text-sm font-semibold">
            PIN
          </label>
          <input
            id="pin"
            type="password"
            inputMode="numeric"
            maxLength={4}
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
            placeholder="4-digit PIN"
            className={inputClass}
          />

          {error && <p className="mt-4 text-sm text-red-500">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="mt-6 w-full rounded-xl bg-[#FF6B35] py-3.5 font-semibold text-white hover:opacity-90 disabled:opacity-50"
          >
            {submitting ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="mt-5 text-center text-slate-500">
          New to Zolve?{" "}
          <button
            type="button"
            onClick={onSignup}
            className="font-semibold text-[#FF6B35]"
          >
            Sign up
          </button>
        </p>
      </div>
    </div>
  );
}
