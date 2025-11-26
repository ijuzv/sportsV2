"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Matches", href: "/matches" },
  { label: "Predictions", href: "/predictions" },
  { label: "Analysis", href: "/analysis" },
  { label: "Social", href: "/social" },
  { label: "Multimedia", href: "/multimedia" },
  { label: "Settings", href: "/settings" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-slate-900 border-b border-slate-800 text-slate-200 sticky top-0 z-50">
      <div className="w-full mx-auto px-6 py-4 flex items-center justify-between">
        {/* Brand */}
        <Link href="/dashboard" className="text-2xl font-black text-white tracking-tight hover:text-blue-400 transition-colors">
          CRIC<span className="text-blue-500">INSIGHT</span>
        </Link>

        {/* Navigation */}
        <nav className="flex gap-6 text-sm font-semibold">
          {navItems.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className={`hover:text-white transition-colors ${
                pathname.startsWith(href) ? "text-blue-400" : "text-slate-400"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
