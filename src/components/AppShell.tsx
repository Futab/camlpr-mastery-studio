"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Cloud,
  CloudOff,
  Flame,
  FlaskConical,
  Headphones,
  HeartHandshake,
  Home,
  Lock,
  LogOut,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { useProgress } from "./ProgressProvider";
import { GlobalMiniPlayer } from "./GlobalMiniPlayer";
import { GlobalSearchModal } from "./GlobalSearchModal";
import { getDaysUntilExam } from "@/lib/schedule";

const NAV_ITEMS = [
  { href: "/", label: "Tonight", icon: Home },
  { href: "/modules", label: "Modules", icon: BookOpen },
  { href: "/commute", label: "Commute", icon: Headphones },
  { href: "/labs", label: "Bench Labs", icon: FlaskConical },
  { href: "/exams", label: "Exams", icon: ClipboardCheck },
  { href: "/schedule", label: "37-Day Plan", icon: Calendar },
];

type ThemeMode = "light" | "midnight" | "dark";
type TextSizeMode = "normal" | "large" | "xlarge";

function applyTheme(mode: ThemeMode) {
  const root = document.documentElement;
  root.classList.remove("dark", "midnight");
  if (mode === "midnight") {
    root.classList.add("dark", "midnight");
  } else if (mode === "dark") {
    root.classList.add("dark");
  }
}

function applyTextSize(size: TextSizeMode) {
  const root = document.documentElement;
  if (size === "normal") {
    delete root.dataset.textSize;
  } else {
    root.dataset.textSize = size;
  }
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { role, loginWithPin, logout, syncStatus, storageMode, milestone, dismissMilestone } = useProgress();
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [textSize, setTextSize] = useState<TextSizeMode>("normal");
  const [searchOpen, setSearchOpen] = useState(false);
  const [daysLeft, setDaysLeft] = useState(37);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    setDaysLeft(getDaysUntilExam());
    const savedTheme = localStorage.getItem("camlpr_theme") as ThemeMode | null;
    if (savedTheme === "midnight" || savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
      applyTheme(savedTheme);
    } else {
      applyTheme("light");
    }
    const savedSize = localStorage.getItem("camlpr_text_size") as TextSizeMode | null;
    if (savedSize === "normal" || savedSize === "large" || savedSize === "xlarge") {
      setTextSize(savedSize);
      applyTextSize(savedSize);
    }
  }, []);

  // Global Ctrl+K / Cmd+K quick search shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const cycleTheme = () => {
    const next: ThemeMode = theme === "light" ? "midnight" : theme === "midnight" ? "dark" : "light";
    setTheme(next);
    applyTheme(next);
    try {
      localStorage.setItem("camlpr_theme", next);
    } catch {}
  };

  const cycleTextSize = () => {
    const next: TextSizeMode = textSize === "normal" ? "large" : textSize === "large" ? "xlarge" : "normal";
    setTextSize(next);
    applyTextSize(next);
    try {
      localStorage.setItem("camlpr_text_size", next);
    } catch {}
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
            Works seamlessly on Windows laptop, tablet, and phone · Warm Light &amp; Midnight Lamp themes
          </p>
        </div>
      </div>
    );
  }

  const themeTooltip =
    theme === "light"
      ? "Warm Light active — click for Warm Amber Midnight Lamp"
      : theme === "midnight"
      ? "Midnight Lamp active — click for Soft Dark"
      : "Soft Dark active — click for Warm Light";

  return (
    <div className="min-h-screen flex flex-col pb-28 md:pb-16">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-[#FAF7F2]/92 dark:bg-[#131820]/92 border-b border-[#E6DDD0] dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 h-16 flex items-center justify-between gap-2">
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
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 lg:py-2 rounded-xl text-xs lg:text-[13px] font-medium whitespace-nowrap transition-colors ${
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
                className={`flex items-center gap-1.5 px-2.5 py-1.5 lg:py-2 rounded-xl text-xs lg:text-[13px] font-medium whitespace-nowrap transition-colors ${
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
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              title="Quick Lab Search (Ctrl+K)"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-[#E6DDD0] dark:border-slate-700 bg-[#FFFDF9] dark:bg-slate-800 hover:bg-[#F3EDE2] text-xs font-semibold text-[#57534E] dark:text-slate-200 transition-colors"
            >
              <Search className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
              <span className="hidden xl:inline">Search</span>
            </button>

            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap bg-amber-100/90 dark:bg-amber-900/40 text-amber-900 dark:text-amber-200 border border-amber-200 dark:border-amber-800">
              Jan 25 · {daysLeft}d
            </span>

            <span
              title={`Progress sync: ${syncStatus} (${storageMode})`}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-medium bg-[#F3EDE2] dark:bg-slate-800 text-[#57534E] dark:text-slate-300 border border-[#E6DDD0] dark:border-slate-700"
            >
              {syncStatus === "offline" ? (
                <CloudOff className="w-3.5 h-3.5 text-amber-600" />
              ) : syncStatus === "saving" ? (
                <Cloud className="w-3.5 h-3.5 text-teal-600 animate-pulse" />
              ) : (
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
              )}
              <span className="hidden 2xl:inline">
                {syncStatus === "saving" ? "Saving..." : syncStatus === "offline" ? "Offline" : "Synced"}
              </span>
            </span>

            <button
              type="button"
              onClick={cycleTextSize}
              title={`Reading text size: ${textSize} (click to cycle A / A+ / A++)`}
              className="px-2 py-1.5 rounded-xl border border-[#E6DDD0] dark:border-slate-700 bg-[#FFFDF9] dark:bg-slate-800 hover:bg-[#F3EDE2] text-[11px] font-extrabold text-[#1F2937] dark:text-slate-200 transition-colors"
            >
              {textSize === "normal" ? "A" : textSize === "large" ? "A+" : "A++"}
            </button>

            <button
              type="button"
              onClick={cycleTheme}
              title={themeTooltip}
              className="p-2 rounded-xl border border-[#E6DDD0] dark:border-slate-700 bg-[#FFFDF9] dark:bg-slate-800 hover:bg-[#F3EDE2] transition-colors"
            >
              {theme === "light" ? (
                <Flame className="w-4 h-4 text-amber-700" />
              ) : theme === "midnight" ? (
                <Moon className="w-4 h-4 text-amber-400" />
              ) : (
                <Sun className="w-4 h-4 text-amber-300" />
              )}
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

      {/* Warm Milestone Celebration Banner */}
      {milestone && (
        <div className="max-w-6xl w-full mx-auto px-4 pt-3">
          <div className="rounded-2xl p-4 bg-gradient-to-r from-emerald-50 via-amber-50 to-teal-50 dark:from-emerald-950/50 dark:via-amber-950/40 dark:to-teal-950/50 border-2 border-emerald-400/70 shadow-sm flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <div className="font-serif font-bold text-sm md:text-base text-emerald-950 dark:text-emerald-200">
                  {milestone.title}
                </div>
                <div className="text-xs text-[#57534E] dark:text-slate-300">{milestone.subtitle}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={dismissMilestone}
              className="p-1.5 rounded-lg hover:bg-black/5 text-[#57534E]"
              aria-label="Dismiss celebration"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6">{children}</main>

      {/* Persistent Global Mini Audio Player */}
      <GlobalMiniPlayer />

      {/* Global Ctrl+K Search Modal */}
      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Mobile / Tablet Bottom Navigation */}
      <nav className="mobile-bottom-nav md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#FFFDF9]/95 dark:bg-[#1B222D]/95 backdrop-blur-md border-t border-[#E6DDD0] dark:border-slate-800 px-1 py-1.5 flex justify-around">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl text-[10px] font-medium ${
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
            className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl text-[10px] font-medium ${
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
