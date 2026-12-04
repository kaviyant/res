"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Info, Power } from "lucide-react";

interface StudentHeaderProps {
  studentName: string;
  avatar: string;
  logoUrl?: string;
}

export default function StudentHeader({
  studentName,
  avatar,
  logoUrl = "/assets/college-logo.jpeg",
}: StudentHeaderProps) {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);
  const [showPortalInfo, setShowPortalInfo] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      router.push("/login");
      router.refresh();
    }
  }

  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
      <div className="flex min-h-14 items-center justify-between gap-2 px-3 py-1.5 sm:px-6 sm:py-0">
        {/* Left: Blue icon + College logo */}
        <div className="relative flex min-w-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setShowPortalInfo((prev) => !prev)}
            title="Portal Information"
            aria-label="Portal Information"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0284c7] text-white shadow-xs transition hover:bg-[#0369a1]"
          >
            <Info className="h-4 w-4" />
          </button>

          <img
            src={logoUrl}
            alt="Chennai Institute of Technology"
            className="h-7 w-auto max-w-[130px] object-contain sm:h-9 sm:max-w-none"
          />

          {showPortalInfo && (
            <div className="absolute left-0 top-11 z-40 w-64 max-w-[calc(100vw-2rem)] rounded-lg border border-slate-200 bg-white p-3 text-xs text-slate-600 shadow-lg">
              <div className="font-semibold text-slate-800">
                CIT Student Examination Portal
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                Controller of Examinations · Online Grade Statement Portal.
              </p>
            </div>
          )}
        </div>

        {/* Right: Greeting + Avatar + Orange Power Logout Button */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <span className="max-w-[95px] truncate text-[11px] font-medium tracking-wide text-slate-600 uppercase sm:max-w-[200px] sm:text-[13px] md:max-w-none">
            HI ! {studentName}
          </span>

          <img
            src={avatar}
            alt={studentName}
            className="h-7 w-7 shrink-0 rounded-[3px] border border-slate-200 bg-slate-100 object-cover sm:h-8 sm:w-8"
          />

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            title="Sign out"
            aria-label="Sign out"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] bg-[#f97316] text-white shadow-xs transition hover:bg-[#ea580c] disabled:opacity-60 sm:h-8 sm:w-8"
          >
            <Power className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
