"use client";

import { useEffect, useState, type FormEvent } from "react";

const REQUIRED_FIELDS = [
  "fullName",
  "phone",
  "designation",
  "email",
  "companyName",
  "companyWebsite",
];

function FieldError({ show }: { show?: boolean }) {
  if (!show) return null;
  return <p className="mt-1 text-sm text-red-500">This field is required</p>;
}

// TODO: move to a shared api config once the portal has one
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

// Dev-only dummy OTP
const DUMMY_OTP = "1234";

type SignupDialogProps = {
  open: boolean;
  onClose: () => void;
};

const inputClass =
  "mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none placeholder:text-slate-400 focus:border-[#FF6B35]";
const labelClass = "block text-sm font-semibold";
const sectionClass =
  "mt-6 text-xs font-bold uppercase tracking-widest text-[#E05A2B]";

const SOURCES = [
  "Zolve Executive",
  "Linkedin",
  "Google",
  "Education Consultant",
  "Others",
];

export default function SignupDialog({ open, onClose }: SignupDialogProps) {
  const [phone, setPhone] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState(false);
  const [verified, setVerified] = useState(false);
  const [done, setDone] = useState(false);

  // Reset everything whenever the dialog closes
  useEffect(() => {
    if (open) return;
    setPhone("");
    setOtpSent(false);
    setOtp("");
    setOtpError(false);
    setVerified(false);
    setDone(false);
    setErrors({});
    setNotVerified(false);
  }, [open]);

  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [notVerified, setNotVerified] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const missing: Record<string, boolean> = {};
    for (const field of REQUIRED_FIELDS) {
      if (!String(data.get(field) ?? "").trim()) missing[field] = true;
    }
    setErrors(missing);
    setNotVerified(!verified);
    if (Object.keys(missing).length > 0 || !verified) return;

    const value = (name: string) => String(data.get(name) ?? "").trim();
    setSubmitting(true);
    setSubmitError("");
    try {
      const res = await fetch(`${API_URL}/api/partner-portal/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone,
          full_name: value("fullName"),
          designation: value("designation"),
          email: value("email"),
          company_name: value("companyName"),
          company_website: value("companyWebsite"),
          referral_code: value("referralCode") || undefined,
          source: value("source") || undefined,
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        const message = Array.isArray(body?.message)
          ? body.message.join(", ")
          : body?.message;
        throw new Error(message || "Something went wrong. Please try again.");
      }
      setDone(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  // Clear a field's error as soon as the user types in it
  const handleChange = (e: FormEvent<HTMLFormElement>) => {
    const name = (e.target as HTMLInputElement).name;
    if (name && errors[name]) setErrors((prev) => ({ ...prev, [name]: false }));
  };

  const verifyOtp = () => {
    if (otp === DUMMY_OTP) {
      setOtpError(false);
      setVerified(true);
    } else {
      setOtpError(true);
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  if (done) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        onClick={onClose}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="thanks-title"
          className="relative w-full max-w-[832px] rounded-3xl bg-white p-8 text-center text-slate-900 shadow-xl"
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
          <div className="mx-auto mt-6 flex h-24 w-24 items-center justify-center rounded-full bg-[#FDF0EA] text-5xl text-[#FF6B35]">
            ✓
          </div>
          <h2 id="thanks-title" className="mt-8 text-3xl font-medium">
            Thank you!
          </h2>
          <p className="mx-auto mt-4 max-w-[600px] text-lg text-slate-500">
            Our team will contact you shortly. Log in with {phone || "your number"}{" "}
            and an OTP to complete your profile.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-8 w-full rounded-xl bg-[#DB6535] py-3.5 font-semibold text-white hover:opacity-90"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="signup-title"
        className="relative max-h-full w-full max-w-[816px] overflow-y-auto rounded-3xl bg-white p-8 text-slate-900 shadow-xl"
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

        <h2 id="signup-title" className="text-3xl font-medium">
          Partner with Zolve
        </h2>
        <p className="mt-2 text-slate-500">
          Tell us a bit about you and our team will get in touch.
        </p>

        <form
          noValidate
          onSubmit={handleSubmit}
          onChange={handleChange}
        >
          <h3 className={sectionClass}>Personal</h3>

          <div className="mt-4">
            <label htmlFor="su-name" className={labelClass}>
              Full name
            </label>
            <input
              id="su-name"
              name="fullName"
              type="text"
              className={inputClass}
            />
            <FieldError show={errors.fullName} />
          </div>

          <div className="mt-5">
            <label htmlFor="su-phone" className={labelClass}>
              Phone
            </label>
            <div className="mt-2 flex gap-3">
              <input
                id="su-phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                readOnly={verified}
                placeholder="10-digit mobile number"
                className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 outline-none placeholder:text-slate-400 focus:border-[#FF6B35]"
              />
              <button
                type="button"
                onClick={() => setOtpSent(true)}
                disabled={verified}
                className="rounded-xl border border-slate-200 px-5 py-3 font-semibold hover:bg-slate-50 disabled:opacity-50"
              >
                {otpSent ? "Resend OTP" : "Send OTP"}
              </button>
            </div>
            <FieldError show={errors.phone} />
            {notVerified && !errors.phone && !verified && (
              <p className="mt-1 text-sm text-red-500">
                Please verify your phone number with the OTP
              </p>
            )}
            <p className="mt-3 text-sm text-slate-400">
              We&apos;ll send a one-time code to verify your number.
            </p>

            {otpSent && (
              <div className="mt-4">
                <label htmlFor="su-otp" className={labelClass}>
                  Enter OTP
                </label>
                <div className="mt-2 flex gap-3">
                  <input
                    id="su-otp"
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    disabled={verified}
                    placeholder="Enter OTP"
                    className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 outline-none placeholder:text-slate-400 focus:border-[#FF6B35]"
                  />
                  <button
                    type="button"
                    onClick={verifyOtp}
                    disabled={verified}
                    className="rounded-xl border border-slate-200 px-5 py-3 font-semibold hover:bg-slate-50 disabled:opacity-50"
                  >
                    Verify
                  </button>
                </div>
                {verified && (
                  <p className="mt-2 text-sm font-semibold text-green-600">
                    ✓ Verified
                  </p>
                )}
                {otpError && !verified && (
                  <p className="mt-2 text-sm text-red-500">Incorrect OTP</p>
                )}
              </div>
            )}
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="su-designation" className={labelClass}>
                Designation
              </label>
              <input
                id="su-designation"
                name="designation"
                type="text"
                className={inputClass}
              />
              <FieldError show={errors.designation} />
            </div>
            <div>
              <label htmlFor="su-email" className={labelClass}>
                Email
              </label>
              <input
                id="su-email"
                name="email"
                type="email"
                className={inputClass}
              />
              <FieldError show={errors.email} />
            </div>
          </div>

          <h3 className={sectionClass}>Company</h3>

          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="su-company" className={labelClass}>
                Company name
              </label>
              <input
                id="su-company"
                name="companyName"
                type="text"
                className={inputClass}
              />
              <FieldError show={errors.companyName} />
            </div>
            <div>
              <label htmlFor="su-website" className={labelClass}>
                Company website
              </label>
              <input
                id="su-website"
                name="companyWebsite"
                type="text"
                placeholder="www.company.com"
                className={inputClass}
              />
              <FieldError show={errors.companyWebsite} />
            </div>
          </div>

          <h3 className={sectionClass}>Optional</h3>

          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="su-referral" className={labelClass}>
                Referral code
              </label>
              <input
                id="su-referral"
                name="referralCode"
                type="text"
                placeholder="e.g. BDE001"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="su-source" className={labelClass}>
                How did you hear about us?
              </label>
              <select
                id="su-source"
                name="source"
                defaultValue=""
                className={`${inputClass} bg-white`}
              >
                <option value="">Select</option>
                {SOURCES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {submitError && (
            <p className="mt-6 text-sm text-red-500">{submitError}</p>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="mt-8 w-full rounded-xl bg-[#FF6B35] py-3.5 font-semibold text-white hover:opacity-90 disabled:opacity-50"
          >
            {submitting ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
}
