"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Calendar,
  Eye,
  EyeOff,
  Hash,
  AlertCircle,
} from "lucide-react";

function BloomLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="16" cy="8.5" r="5" fill="#F43F5E" fillOpacity="0.88" />
      <circle cx="22.5" cy="12.5" r="5" fill="#F59E0B" fillOpacity="0.88" />
      <circle cx="20.5" cy="20" r="5" fill="#10B981" fillOpacity="0.88" />
      <circle cx="11.5" cy="20" r="5" fill="#3B82F6" fillOpacity="0.88" />
      <circle cx="9.5" cy="12.5" r="5" fill="#8B5CF6" fillOpacity="0.88" />
      <circle cx="16" cy="15.5" r="3.2" fill="#FFFFFF" />
    </svg>
  );
}

const STATS = [
  { value: "17+", label: "PROGRAMS" },
  { value: "10K+", label: "STUDENTS" },
  { value: "A+", label: "NAAC GRADE" },
  { value: "650+", label: "TEACHING STAFF" },
];

const SECURITY_BADGES = [
  { label: "256-bit Encrypted", dotColor: "bg-emerald-500" },
  { label: "SSO Ready", dotColor: "bg-blue-500" },
  { label: "Multi-Factor Auth", dotColor: "bg-cyan-500" },
];

interface LoginFormProps {
  logoUrl?: string;
}

export default function LoginForm({
  logoUrl = "/assets/college-logo.jpeg",
}: LoginFormProps) {
  const router = useRouter();
  const [rollNumber, setRollNumber] = useState("");
  const [dob, setDob] = useState("");
  const [showDob, setShowDob] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rollNumber,
          dob,
          rememberMe,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "User not found");
        setIsLoading(false);
        return;
      }

      router.push("/results");
      router.refresh();
    } catch {
      setError("Network error while signing in. Please try again.");
      setIsLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col justify-center overflow-x-hidden bg-[#f8f9fd]">
      {/* Subtle Pastel Ambient Waves Background */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-purple-100/40 blur-3xl" />
        <div className="absolute top-1/4 right-1/4 h-80 w-80 rounded-full bg-pink-100/30 blur-3xl" />
        <svg
          className="absolute bottom-0 left-0 h-44 w-full opacity-55 sm:h-72"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            fill="none"
            stroke="url(#waveGrad1)"
            strokeWidth="36"
            d="M0,256 C240,180 420,300 720,220 C1020,140 1200,260 1440,190"
          />
          <path
            fill="none"
            stroke="url(#waveGrad2)"
            strokeWidth="28"
            d="M0,290 C280,220 520,320 820,250 C1120,180 1280,290 1440,240"
          />
          <path
            fill="none"
            stroke="url(#waveGrad3)"
            strokeWidth="20"
            d="M0,220 C320,280 620,160 940,235 C1180,290 1320,210 1440,220"
          />
          <defs>
            <linearGradient id="waveGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#e0e7ff" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#fae8ff" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#d1fae5" stopOpacity="0.65" />
            </linearGradient>
            <linearGradient id="waveGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#cffafe" stopOpacity="0.5" />
              <stop offset="50%" stopColor="#ede9fe" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#fce7f3" stopOpacity="0.55" />
            </linearGradient>
            <linearGradient id="waveGrad3" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fce7f3" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#dbeafe" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#fef3c7" stopOpacity="0.45" />
            </linearGradient>
          </defs>
        </svg>

        {/* Subtle translucent butterfly accents */}
        <svg
          className="hidden lg:block absolute left-[41%] top-[34%] h-7 w-7 text-teal-400/45"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 10c-2-4-7-6-9-3s1 7 5 8c-3 1-5 4-3 6s6-1 7-4c1 3 5 6 7 4s0-5-3-6c4-1 7-5 5-8s-7-1-9 3z" />
        </svg>
        <svg
          className="hidden lg:block absolute left-[15.5%] top-[27%] h-5 w-5 rotate-12 text-purple-300/50"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 10c-2-4-7-6-9-3s1 7 5 8c-3 1-5 4-3 6s6-1 7-4c1 3 5 6 7 4s0-5-3-6c4-1 7-5 5-8s-7-1-9 3z" />
        </svg>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1140px] flex-col items-center justify-center gap-4 px-4 py-5 sm:px-6 sm:py-8 lg:flex-row lg:justify-between lg:gap-16 lg:py-10">
        {/* Desktop Left Branding & Campus Overview */}
        <div className="hidden w-full max-w-[490px] lg:block">
          <div className="mb-5 flex items-center gap-2.5">
            <BloomLogo className="h-6 w-6" />
            <span className="text-[15px] font-semibold tracking-tight text-slate-700">
              bloom.ai
            </span>
            <div className="ml-1.5 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-violet-500" />
              <span className="h-2 w-2 rounded-full bg-indigo-500" />
              <span className="h-2 w-2 rounded-full bg-sky-500" />
              <span className="h-2 w-2 rounded-full bg-teal-400" />
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="h-2 w-2 rounded-full bg-pink-500" />
            </div>
          </div>

          <h1 className="text-[52px] font-extrabold leading-[1.08] tracking-tight">
            <span className="block text-[#0f172a]">Chennai</span>
            <span className="block bg-gradient-to-r from-[#4f46e5] via-[#7c3aed] to-[#a855f7] bg-clip-text text-transparent">
              Institute of
            </span>
            <span className="block bg-gradient-to-r from-[#ec4899] to-[#f43f5e] bg-clip-text text-transparent">
              Technology
            </span>
          </h1>

          <p className="mt-5 max-w-[420px] text-[15px] leading-relaxed text-slate-500">
            Empowering minds, shaping futures — one secure gateway to your entire
            campus ecosystem.
          </p>

          <div className="mt-7 h-[2px] w-full rounded-full bg-gradient-to-r from-pink-400 via-purple-400 via-sky-400 to-emerald-400" />

          {/* 4 Stat Cards */}
          <div className="mt-6 grid grid-cols-4 gap-3">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/80 bg-white/80 px-3 py-4 text-center shadow-[0_6px_24px_rgba(15,23,42,0.04)] backdrop-blur-sm"
              >
                <div className="text-[22px] font-bold tracking-tight text-slate-900">
                  {stat.value}
                </div>
                <div className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* 3 Security Badges */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            {SECURITY_BADGES.map((badge) => (
              <span
                key={badge.label}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/70 bg-white/85 px-3.5 py-1.5 text-[11px] font-medium text-slate-500 shadow-xs backdrop-blur-sm"
              >
                <span className={`h-1.5 w-1.5 rounded-full ${badge.dotColor}`} />
                {badge.label}
              </span>
            ))}
          </div>
        </div>

        {/* Mobile Compact CIT Top Branding + Right Identity Hub & Login Card */}
        <div className="w-full max-w-[430px]">
          {/* Mobile-only compact CIT title above card */}
          <div className="mb-3 text-center lg:hidden">
            <h1 className="text-xl font-extrabold leading-tight tracking-tight sm:text-2xl">
              <span className="text-[#0f172a]">Chennai </span>
              <span className="bg-gradient-to-r from-[#4f46e5] via-[#7c3aed] to-[#ec4899] bg-clip-text text-transparent">
                Institute of Technology
              </span>
            </h1>
            <p className="mt-0.5 text-xs text-slate-500">
              Student Examination Results Portal
            </p>
          </div>

          {/* Identity Hub Header Bar (CIT Logo on top) */}
          <div className="mb-3 flex items-center justify-between gap-2 rounded-2xl border border-slate-100 bg-white/95 px-3.5 py-2.5 shadow-[0_4px_24px_rgba(15,23,42,0.05)] sm:mb-3.5 sm:px-4 sm:py-3">
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
              <img
                src={logoUrl}
                alt="Chennai Institute of Technology"
                className="h-6 w-auto max-w-[115px] object-contain sm:h-8 sm:max-w-[175px]"
              />
              <div className="border-l border-slate-200 pl-2 text-[8.5px] font-semibold uppercase leading-tight tracking-wider text-slate-400 sm:pl-3 sm:text-[10px]">
                <div>CONTROLLER OF</div>
                <div>EXAMINATION</div>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
              <span className="hidden h-1.5 w-1.5 rounded-full bg-indigo-500 sm:inline-block" />
              <span className="hidden h-1.5 w-1.5 rounded-full bg-purple-500 sm:inline-block" />
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="h-1.5 w-1.5 rounded-full bg-pink-500" />
              <span className="ml-0.5 text-[11px] font-medium text-slate-500 sm:ml-1">
                bloom.ai
              </span>
            </div>
          </div>

          {/* Sign-In Form Card */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_14px_42px_rgba(15,23,42,0.07)] sm:p-8">
            <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-[22px]">
              Welcome back
            </h2>
            <p className="mt-1 text-[13px] text-slate-400">
              Sign in with your Roll Number &amp; Date of Birth
            </p>

            {error && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-4 sm:mt-6">
              <div>
                <label
                  htmlFor="rollNumber"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-500"
                >
                  ROLL NUMBER
                </label>
                <div className="relative mt-1.5">
                  <Hash className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="rollNumber"
                    name="rollNumber"
                    type="text"
                    autoComplete="username"
                    required
                    value={rollNumber}
                    onChange={(e) => {
                      setRollNumber(e.target.value.toUpperCase());
                      if (error) setError(null);
                    }}
                    placeholder="Roll Number"
                    className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm uppercase text-slate-800 placeholder:normal-case placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="dob"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-500"
                >
                  DATE OF BIRTH
                </label>
                <div className="relative mt-1.5">
                  <Calendar className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="dob"
                    name="dob"
                    type={showDob ? "text" : "password"}
                    inputMode="numeric"
                    autoComplete="current-password"
                    required
                    value={dob}
                    onChange={(e) => {
                      setDob(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="DD/MM/YYYY"
                    className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-10 text-sm text-slate-800 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                  />
                  <button
                    type="button"
                    onClick={() => setShowDob((prev) => !prev)}
                    aria-label={showDob ? "Hide date of birth" : "Show date of birth"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600"
                  >
                    {showDob ? (
                      <Eye className="h-4 w-4" />
                    ) : (
                      <EyeOff className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-0.5">
                <label className="inline-flex cursor-pointer select-none items-center gap-2 text-xs text-slate-600">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-3.5 w-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  Keep me signed in
                </label>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5b5bf6] via-[#8b5cf6] to-[#d946ef] py-3 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span>{isLoading ? "Signing in..." : "Sign in"}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>

          {/* Card Footer */}
          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400 sm:mt-5">
            <span>© 2026</span>
            <span>Powered by</span>
            <span className="inline-flex items-center gap-1 font-medium text-slate-500">
              <BloomLogo className="h-4 w-4" />
              bloom.ai
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
