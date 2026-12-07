"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { usePartnerSession } from "../components/PartnerSession";
import type { ReactNode } from "react";

const iconProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const NAV_ITEMS: { label: string; href: string; icon: ReactNode }[] = [
  {
    label: "Profile",
    href: "/portal/profile",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="10" r="3" />
        <path d="M6.5 18.5c1.5-2.5 3.3-3.5 5.5-3.5s4 1 5.5 3.5" />
      </svg>
    ),
  },
  {
    label: "Dashboard",
    href: "/portal/dashboard",
    icon: (
      <svg {...iconProps}>
        <rect x="4" y="4" width="6.5" height="6.5" rx="1" />
        <rect x="13.5" y="4" width="6.5" height="6.5" rx="1" />
        <rect x="4" y="13.5" width="6.5" height="6.5" rx="1" />
        <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1" />
      </svg>
    ),
  },
  {
    label: "My Leads",
    href: "/portal/my-leads",
    icon: (
      <svg {...iconProps}>
        <path d="M10 6h10M10 12h10M10 18h10" />
        <path d="m3.5 6 1.2 1.2L7 5M3.5 12l1.2 1.2L7 11M3.5 18l1.2 1.2L7 17" />
      </svg>
    ),
  },
  {
    label: "Performance",
    href: "/portal/performance",
    icon: (
      <svg {...iconProps}>
        <path d="M4 4v16h16" />
        <path d="M9 16v-5M13 16V8M17 16v-3" />
      </svg>
    ),
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { setPhone } = usePartnerSession();

  return (
    <aside className="flex h-screen w-[270px] shrink-0 flex-col border-r border-slate-200 bg-white px-4 py-8">
      <div className="px-2">
        <h1 className="text-xl font-bold text-slate-900">Partner Portal</h1>
        <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.25em] text-slate-500">
          External workspace
        </p>
      </div>

      <nav className="mt-12 flex flex-col gap-2">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] font-semibold transition-colors ${
                active
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={() => {
          setPhone("");
          router.push("/");
        }}
        className="mt-auto flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] font-semibold text-slate-600 transition-colors hover:bg-slate-100"
      >
        <svg {...iconProps}>
          <path d="M9 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h4" />
          <path d="M16 8l4 4-4 4M20 12H9" />
        </svg>
        Log out
      </button>
    </aside>
  );
}
