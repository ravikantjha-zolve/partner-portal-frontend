"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { usePartnerSession } from "./PartnerSession";

// Dev-only dummy OTP
const DUMMY_OTP = "1234";

type LoginDialogProps = {
  open: boolean;
  onClose: () => void;
  onSignup: () => void;
};

export default function LoginDialog({
  open,
  onClose,
  onSignup,
}: LoginDialogProps) {
  const router = useRouter();
  const { setPhone: setSessionPhone } = usePartnerSession();
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState(false);
  const [verified, setVerified] = useState(false);
  const [notVerified, setNotVerified] = useState(false);

  // Reset everything whenever the dialog closes
  useEffect(() => {
    if (open) return;
    setPhone("");
    setPhoneError(false);
    setOtpSent(false);
    setOtp("");
    setOtpError(false);
    setVerified(false);
    setNotVerified(false);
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

  const sendOtp = () => {
    if (!phone.trim()) {
      setPhoneError(true);
      return;
    }
    setPhoneError(false);
    setOtpSent(true);
  };

  const verifyOtp = () => {
    if (otp === DUMMY_OTP) {
      setOtpError(false);
      setVerified(true);
      setNotVerified(false);
    } else {
      setOtpError(true);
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
          Log in with your registered mobile number.
        </p>

        <form
          className="mt-6"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            if (!verified) {
              setNotVerified(true);
              return;
            }
            setSessionPhone(phone.trim());
            onClose();
            router.push("/portal/profile");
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
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setPhoneError(false);
              }}
              readOnly={verified}
              placeholder="10-digit mobile number"
              className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 outline-none placeholder:text-slate-400 focus:border-[#FF6B35]"
            />
            <button
              type="button"
              onClick={sendOtp}
              disabled={verified}
              className="rounded-xl border border-slate-200 px-5 py-3 font-semibold hover:bg-slate-50 disabled:opacity-50"
            >
              {otpSent ? "Resend OTP" : "Send OTP"}
            </button>
          </div>
          {phoneError && (
            <p className="mt-1 text-sm text-red-500">This field is required</p>
          )}
          <p className="mt-3 text-sm text-slate-400">
            We&apos;ll send a one-time code to your number.
          </p>

          {otpSent && (
            <div className="mt-4">
              <label htmlFor="otp" className="block text-sm font-semibold">
                Enter OTP
              </label>
              <div className="mt-2 flex gap-3">
                <input
                  id="otp"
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

          {notVerified && !verified && (
            <p className="mt-4 text-sm text-red-500">
              Please verify your phone number with the OTP
            </p>
          )}

          <button
            type="submit"
            className="mt-6 w-full rounded-xl bg-[#FF6B35] py-3.5 font-semibold text-white hover:opacity-90"
          >
            Login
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
