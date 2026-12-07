"use client";

import { useState } from "react";
import LoginDialog from "./LoginDialog";
import SignupDialog from "./SignupDialog";

export default function Header() {
  const [loginOpen, setLoginOpen] = useState(false);
  const [signupOpen, setSignupOpen] = useState(false);

  return (
    <header className="flex h-16 w-full items-center justify-between border-b border-black/10 px-6">
      {/* Logo placeholder: Zolve logo goes here */}
      <div className="h-8 w-32" aria-label="Logo placeholder" />

      <nav className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => setLoginOpen(true)}
          className="text-sm font-medium hover:opacity-70"
        >
          Login
        </button>
        <button
          type="button"
          onClick={() => setSignupOpen(true)}
          className="rounded-md bg-[#FF6B35] px-4 py-2 text-sm font-medium text-white hover:opacity-90"
        >
          Sign up
        </button>
      </nav>

      <LoginDialog
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSignup={() => {
          setLoginOpen(false);
          setSignupOpen(true);
        }}
      />
      <SignupDialog open={signupOpen} onClose={() => setSignupOpen(false)} />
    </header>
  );
}
