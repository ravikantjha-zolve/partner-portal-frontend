"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

// Holds the phone number of the partner who just logged in, so the portal pages can fetch their
// data. It lives in memory only, so a page refresh clears it.
// TODO: replace with a real session (token) once OTP login is real.
type PartnerSession = {
  phone: string;
  setPhone: (phone: string) => void;
};

const PartnerSessionContext = createContext<PartnerSession | null>(null);

export function PartnerSessionProvider({ children }: { children: ReactNode }) {
  const [phone, setPhone] = useState("");
  return (
    <PartnerSessionContext.Provider value={{ phone, setPhone }}>
      {children}
    </PartnerSessionContext.Provider>
  );
}

export function usePartnerSession() {
  const ctx = useContext(PartnerSessionContext);
  if (!ctx) {
    throw new Error("usePartnerSession must be used inside PartnerSessionProvider");
  }
  return ctx;
}
