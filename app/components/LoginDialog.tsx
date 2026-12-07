"use client";

import { useEffect } from "react";

type LoginDialogProps = {
  open: boolean;
  onClose: () => void;
};

export default function LoginDialog({ open, onClose }: LoginDialogProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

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
          Log in with your registered mobile number.
        </p>

        <form
          className="mt-6"
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <label htmlFor="phone" className="block text-sm font-semibold">
            Phone
          </label>
          <div className="mt-2 flex gap-3">
            <input
              id="phone"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              placeholder="10-digit mobile number"
              className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 outline-none placeholder:text-slate-400 focus:border-[#FF6B35]"
            />
            <button
              type="button"
              className="rounded-xl border border-slate-200 px-5 py-3 font-semibold hover:bg-slate-50"
            >
              Send OTP
            </button>
          </div>
          <p className="mt-3 text-sm text-slate-400">
            We&apos;ll send a one-time code to your number.
          </p>

          <button
            type="submit"
            className="mt-6 w-full rounded-xl bg-[#FF6B35] py-3.5 font-semibold text-white hover:opacity-90"
          >
            Login
          </button>
        </form>

        <p className="mt-5 text-center text-slate-500">
          New to Zolve?{" "}
          <button type="button" className="font-semibold text-[#FF6B35]">
            Sign up
          </button>
        </p>
      </div>
    </div>
  );
}
