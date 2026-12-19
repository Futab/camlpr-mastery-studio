"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Cloud,
  CloudOff,
  FlaskConical,
  Headphones,
  HeartHandshake,
  Home,
  Lock,
  LogOut,
  Moon,
  Sun,
} from "lucide-react";
import { useProgress } from "./ProgressProvider";
import { getDaysUntilExam } from "@/lib/schedule";

const NAV_ITEMS = [
  { href: "/", label: "Tonight", icon: Home },
  { href: "/modules", label: "Modules", icon: BookOpen },
  { href: "/commute", label: "Commute", icon: Headphones },
  { href: "/labs", label: "Bench Labs", icon: FlaskConical },
  { href: "/exams", label: "Exams", icon: ClipboardCheck },
  { href: "/schedule", label: "37-Day Plan", icon: Calendar },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { role, loginWithPin, logout, syncStatus, storageMode } = useProgress();
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [dark, setDark] = useState(false);
  const [daysLeft, setDaysLeft] = useState(37);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    setDaysLeft(getDaysUntilExam());
    const savedTheme = localStorage.getItem("camlpr_theme");
    if (savedTheme === "dark") {
      setDark(true);
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    if (next) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("camlpr_theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("camlpr_theme", "light");
    }
  };

  const handlePinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setPinError("");
    const res = await loginWithPin(pinInput);
    setSubmitting(false);
    if (!res.ok) {
      setPinError(res.error || "Incorrect PIN. Try again.");
      return;
    }
    setPinInput("");
    if (res.role === "coach") {
      router.push("/coach");
    }
  };

  // PIN Lock Gate
  if (!role) {
    return (
      <div className="min-h-screen flex items-center justify-center p-5 bg-[#FAF7F2] dark:bg-[#131820]">
        <div className="warm-card rounded-3xl p-8 max-w-md w-full text-center space-y-6">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-teal-700 text-[#FAF7F2] flex items-center justify-center shadow-md">
            <FlaskConical className="w-7 h-7" />
          </div>
          <div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-amber-100 text-amber-900 mb-2">
              Jan 25 Target · {daysLeft} Days Left
            </span>
            <h1 className="font-serif text-2xl font-bold text-[#1F2937] dark:text-[#F3F0EA]">
              CAMLPR Mastery Studio
            </h1>
            <p className="text-sm text-[#57534E] dark:text-slate-300 mt-1.5">
              Core Lab &amp; Clinical Microbiology · Warm Visual Analogies, Two-Host Podcasts &amp; Authentic Mocks
            </p>
          </div>

          <form onSubmit={handlePinSubmit} className="space-y-4">
            <div className="text-left">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#57534E] dark:text-slate-300 mb-1.5">
                Enter Access PIN (Learner or Coach)
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#57534E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={8}
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="4-digit PIN"
                  autoFocus
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#E6DDD0] dark:border-slate-700 bg-white dark:bg-slate-900 text-lg tracking-[0.25em] font-semibold focus:outline-none focus:ring-2 focus:ring-teal-700"
                />
              </div>
              {pinError && <p className="text-xs text-rose-700 mt-1.5 font-medium">{pinError}</p>}
            </div>

            <button
              type="submit"
              disabled={submitting || pinInput.length < 4}
              className="w-full py-3 rounded-xl bg-teal-700 hover:bg-teal-800 disabled:opacity-50 text-white font-semibold transition-colors shadow-sm"
            >
              {submitting ? "Unlocking Studio..." : "Enter Study Studio"}
            </button>
          </form>

          <p className="text-xs text-[#57534E] dark:text-slate-400">
            Works seamlessly on Windows laptop, tablet, and phone · Warm Light Theme default
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col pb-20 md:pb-8">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-[#FAF7F2]/92 dark:bg-[#131820]/92 border-b border-[#E6DDD0] dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 h-16 flex items-center justify-between gap-2 lg:gap-3">
          <Link href="/" className="flex items-center gap-2 shrink-0 group">
            <div className="w-9 h-9 rounded-xl bg-teal-700 text-[#FAF7F2] flex items-center justify-center shadow-sm shrink-0 group-hover:scale-105 transition-transform">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div className="leading-tight whitespace-nowrap">
              <div className="font-serif font-bold text-sm lg:text-base text-[#1F2937] dark:text-[#F3F0EA] whitespace-nowrap">
                CAMLPR Studio
              </div>
              <div className="text-[11px] text-[#57534E] dark:text-slate-400 hidden xl:block whitespace-nowrap">
                Core Lab &amp; Micro · Canada 2026
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 shrink-0">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-1.5 px-2.5 lg:px-3 py-1.5 lg:py-2 rounded-xl text-xs lg:text-[13px] font-medium whitespace-nowrap transition-colors ${
                    active
                      ? "bg-teal-700 text-white shadow-sm"
                      : "text-[#57534E] dark:text-slate-300 hover:bg-[#F3EDE2] dark:hover:bg-slate-800"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {item.label}
                </Link>
              );
            })}
            {role === "coach" && (
              <Link
                href="/coach"
                className={`flex items-center gap-1.5 px-2.5 lg:px-3 py-1.5 lg:py-2 rounded-xl text-xs lg:text-[13px] font-medium whitespace-nowrap transition-colors ${
                  pathname.startsWith("/coach")
                    ? "bg-amber-700 text-white shadow-sm"
                    : "text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100"
                }`}
              >
                <HeartHandshake className="w-4 h-4 shrink-0" />
                Coach
              </Link>
            )}
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap bg-amber-100/90 dark:bg-amber-900/40 text-amber-900 dark:text-amber-200 border border-amber-200 dark:border-amber-800">
              Jan 25 · {daysLeft}d
            </span>

            <span
              title={`Progress sync: ${syncStatus} (${storageMode})`}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#F3EDE2] dark:bg-slate-800 text-[#57534E] dark:text-slate-300 border border-[#E6DDD0] dark:border-slate-700"
            >
              {syncStatus === "offline" ? (
                <CloudOff className="w-3.5 h-3.5 text-amber-600" />
              ) : syncStatus === "saving" ? (
                <Cloud className="w-3.5 h-3.5 text-teal-600 animate-pulse" />
              ) : (
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
              )}
              <span className="hidden lg:inline">
                {syncStatus === "saving" ? "Saving..." : syncStatus === "offline" ? "Offline" : "Synced"}
              </span>
            </span>

            <button
              type="button"
              onClick={toggleTheme}
              title={dark ? "Switch to Warm Light Theme" : "Switch to Soft Dark Theme"}
              className="p-2 rounded-xl border border-[#E6DDD0] dark:border-slate-700 bg-[#FFFDF9] dark:bg-slate-800 hover:bg-[#F3EDE2] transition-colors"
            >
              {dark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#57534E]" />}
            </button>

            <button
              type="button"
              onClick={logout}
              title="Switch PIN / Lock Studio"
              className="p-2 rounded-xl border border-[#E6DDD0] dark:border-slate-700 bg-[#FFFDF9] dark:bg-slate-800 hover:bg-[#F3EDE2] transition-colors"
            >
              <LogOut className="w-4 h-4 text-[#57534E] dark:text-slate-300" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6">{children}</main>

      {/* Mobile / Tablet Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#FFFDF9]/95 dark:bg-[#1B222D]/95 backdrop-blur-md border-t border-[#E6DDD0] dark:border-slate-800 px-2 py-1.5 flex justify-around">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[11px] font-medium ${
                active ? "text-teal-700 dark:text-teal-400 font-semibold" : "text-[#57534E] dark:text-slate-400"
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </Link>
          );
        })}
        {role === "coach" && (
          <Link
            href="/coach"
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[11px] font-medium ${
              pathname.startsWith("/coach") ? "text-amber-700 font-semibold" : "text-[#57534E]"
            }`}
          >
            <HeartHandshake className="w-5 h-5" />
            Coach
          </Link>
        )}
      </nav>
    </div>
  );
}
