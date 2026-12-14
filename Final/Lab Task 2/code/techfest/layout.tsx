import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "AIUB Tech Fest 2026",
  description:
    "Official portal for AIUB Tech Fest 2026 — explore featured events, filter by category, and register online.",
};

export default function TechFestLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-50 bg-slate-900 text-white shadow-md">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6"
        >
          <Link
            href="/techfest"
            className="flex shrink-0 items-center gap-1.5 text-sm font-bold tracking-tight text-white transition-colors hover:text-sky-400 sm:gap-2 sm:text-base md:text-xl"
          >
            <span className="rounded-md bg-sky-500 px-1.5 py-0.5 text-xs font-extrabold uppercase tracking-wider text-slate-950 sm:rounded-lg sm:px-2 md:text-sm">
              AIUB
            </span>
            <span>
              Tech Fest{" "}
              <span className="hidden text-sky-400 sm:inline">2026</span>
            </span>
          </Link>

          <div className="flex items-center gap-3 text-xs font-medium sm:gap-5 sm:text-sm md:gap-6 md:text-base">
            <Link
              href="/techfest"
              className="text-slate-200 transition-colors hover:text-sky-400"
            >
              Home
            </Link>
            <Link
              href="/techfest/events"
              className="text-slate-200 transition-colors hover:text-sky-400"
            >
              Events
            </Link>
            <Link
              href="/techfest/register"
              className="rounded-full bg-sky-500 px-2.5 py-1 font-semibold text-slate-950 transition-colors hover:bg-sky-400 sm:px-3.5 sm:py-1.5"
            >
              Register
            </Link>
          </div>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 md:px-6">
        {children}
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500">
        AIUB Tech Fest 2026 &middot; American International University-Bangladesh
      </footer>
    </div>
  );
}
