"use client";

import { useState } from "react";
import LoginDialog from "./LoginDialog";
import SignupDialog from "./SignupDialog";

const NAV_LINKS = [
  { href: "#benefits", label: "Why Zolve" },
  { href: "#products", label: "Products" },
  { href: "#partners", label: "Partners" },
  { href: "#how", label: "Become a partner" },
  { href: "#faq", label: "FAQs" },
];

// Styled by the `.zpp` scope in landingCss.ts; must render inside a `.zpp` wrapper.
export default function Header() {
  const [loginOpen, setLoginOpen] = useState(false);
  const [signupOpen, setSignupOpen] = useState(false);

  return (
    <>
      <header>
        <div className="wrap nav">
          <a href="#" className="brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/partner-portal/zolve-logo.png" alt="Zolve" />
            <span>Partner Portal</span>
          </a>

          <nav className="links">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="actions">
            <button
              type="button"
              onClick={() => setLoginOpen(true)}
              className="btn btn-ghost"
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setSignupOpen(true)}
              className="btn btn-primary"
            >
              Sign up
            </button>
          </div>
        </div>
      </header>

      <LoginDialog
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSignup={() => {
          setLoginOpen(false);
          setSignupOpen(true);
        }}
      />
      <SignupDialog open={signupOpen} onClose={() => setSignupOpen(false)} />
    </>
  );
}
