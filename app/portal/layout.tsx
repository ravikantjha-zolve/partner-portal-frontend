import type { ReactNode } from "react";
import Sidebar from "./Sidebar";

export default function PortalLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar />
      <main className="flex-1 overflow-y-auto px-12 py-10">{children}</main>
    </div>
  );
}
