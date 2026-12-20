"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { LearningPreview } from "@/components/LearningPreview";
import Link from "next/link";
import {
  ShieldCheck,
  Mic,
  Moon,
  Sun,
  CheckCircle2,
  BookOpen,
  Smartphone,
  Globe,
  ArrowRight,
  Lock,
  Layers,
  GraduationCap,
  UserPlus,
} from "lucide-react";
import { useApp } from "@/components/AppProvider";
import type { LanguageCode, UserRole } from "@/types/database";

export default function LandingPage() {
  const router = useRouter();
  const { lang, setLang, t, switchUser, notify, darkMode, toggleDarkMode } = useApp();
  const signup = React.useRef<HTMLDialogElement>(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<UserRole>("student");
  const [submitting, setSubmitting] = useState(false);

  function enterDemo(targetUserId: string, destination = "/dashboard") {
    switchUser(targetUserId);
    router.push(destination);
  }

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/state", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "signup", full_name: fullName, email, role }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Signup failed");
      switchUser(data.profile.id);
      notify(`Welcome to ProofLearn, ${data.profile.full_name}!`, "success");
      router.push("/dashboard");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Could not create account", "error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#faf9f6] dark:bg-[#0d1117] text-stone-900 dark:text-slate-100">
      {/* Quiet Editorial Navbar */}
      <header className="sticky top-0 z-40 border-b border-stone-200/80 dark:border-slate-800 bg-[#faf9f6]/95 dark:bg-[#0d1117]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-2 sm:px-6 h-16 flex items-center justify-between gap-1 sm:gap-4">
          <div className="flex items-center gap-2.5">
            <div className="hidden min-[370px]:flex h-9 w-9 rounded-lg bg-slate-900 dark:bg-white items-center justify-center text-emerald-400 dark:text-slate-900">
              <ShieldCheck className="h-5 w-5 stroke-[2]" />
            </div>
            <div className="flex items-baseline gap-2.5">
              <span className="font-editorial font-bold text-xl tracking-tight text-stone-950 dark:text-white">
                {t.appName}
              </span>
              <span className="hidden sm:inline-block text-xs text-stone-500 dark:text-slate-400">
                AWS × IEEE HACKDAY · NUTECH
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-3">
            <button aria-label="Toggle dark mode" aria-pressed={darkMode} onClick={toggleDarkMode} className="grid size-8 cursor-pointer place-items-center rounded-full hover:bg-emerald-100 dark:hover:bg-slate-800">
              {darkMode ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>
            <div className="flex items-center gap-1 rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs">
              <Globe className="h-3.5 w-3.5 text-stone-400" />
              <select
                aria-label="Language"
                value={lang}
                onChange={(e) => setLang(e.target.value as LanguageCode)}
                className="bg-transparent max-sm:w-14 font-medium cursor-pointer"
              >
                <option value="en" className="text-slate-900">English</option>
                <option value="ur" className="text-slate-900">اردو (RTL)</option>
                <option value="roman_ur" className="text-slate-900">Roman Urdu</option>
              </select>
            </div>
            <button
              onClick={() => signup.current?.showModal()}
              className="inline-flex items-center gap-1.5 text-xs font-medium px-2 sm:px-3.5 py-2 rounded-lg border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <UserPlus className="hidden sm:block h-3.5 w-3.5" /> Sign Up
            </button>
            <button
              onClick={() => enterDemo("user-teacher-1")}
              className="hidden md:inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-950 text-white transition-colors cursor-pointer"
            >
              {lang === "ur" ? "ورک اسپیس" : "Open Workspace"} <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Editorial Hero */}
      <section className="landing-hero py-10 sm:py-16 lg:py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-9 lg:gap-14 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-800 dark:text-emerald-400">
              <span className="inline-block w-8 h-0.5 bg-emerald-600 align-middle me-3" />{t.tagline}
            </p>

            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[clamp(3.2rem,4.6vw,4.75rem)] text-balance font-bold tracking-tight leading-[1.1] text-stone-950 dark:text-white">
              {t.pitchHeadline}
            </h1>

            <p className="text-base sm:text-lg text-stone-600 dark:text-slate-300 max-w-xl leading-relaxed">
              {t.pitchSub}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1 [&>button]:justify-center max-sm:[&>button]:w-full">
              <button
                onClick={() => enterDemo("user-teacher-1", "/dashboard")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-950 text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                <GraduationCap className="h-4 w-4" />
                {t.tryTeacher}
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => enterDemo("stu-02", "/viva")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                <Mic className="h-4 w-4" />
                {t.tryStudent}
              </button>
              <button
                onClick={() => enterDemo("stu-02", "/quizzes")}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-stone-500 font-medium text-sm transition-colors cursor-pointer"
              >
                <Smartphone className="h-4 w-4 text-stone-600 dark:text-slate-300" />
                {lang === "ur" ? "کوئز آزمائیں" : lang === "roman_ur" ? "Quiz dekhein" : "Try a quiz"}
              </button>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-3 border-t border-stone-200/80 dark:border-slate-800 text-xs text-stone-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" /> NUTECH CS-401 sample course
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" /> English, اردو RTL &amp; Roman Urdu
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" /> Teacher always decides
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 min-w-0">
            <LearningPreview lang={lang} onOpen={() => enterDemo("user-teacher-1", "/viva")} />
          </div>
        </div>
      </section>

      {/* Clean 4-Step Editorial Feature Index */}
      <section className="py-14 px-4 sm:px-6 bg-white dark:bg-[#11161f] border-y border-stone-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-xl mb-10">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-stone-950 dark:text-white">
              From lecture notes to a viva
            </h2>
            <p className="text-sm text-stone-600 dark:text-slate-400 mt-2">
              Follow a student’s work from the first quiz to the instructor’s review.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                icon: BookOpen,
                title: "Lecture-Cited Quizzes",
                desc: "Upload PDFs or DOCX notes. Generate page-cited quizzes with mandatory teacher review, DOCX papers, and Projector Mode.",
              },
              {
                step: "02",
                icon: Smartphone,
                title: "Mobile quizzes",
                desc: "Save answers locally and allow a short grace period for phone notifications.",
              },
              {
                step: "03",
                icon: Mic,
                title: "Submission-Specific Viva",
                desc: "Every report or code lab triggers unique written, voice, or in-class oral questions referencing that student's own paragraphs.",
              },
              {
                step: "04",
                icon: Layers,
                title: "Works Beside Moodle",
                desc: "Weighted Understanding Scores, Class Weakness Maps, immutable grade audit trails, and Moodle-compatible CSV export.",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.step}
                  className="pt-4 border-t border-stone-200 dark:border-slate-800 space-y-2.5"
                >
                  <div className="flex items-center justify-between text-stone-400">
                    <Icon className="h-5 w-5 text-stone-800 dark:text-slate-200 stroke-[1.75]" />
                    <span className="text-xs font-mono">{card.step}</span>
                  </div>
                  <h3 className="font-semibold text-base text-stone-950 dark:text-white">{card.title}</h3>
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-slate-400 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 text-center text-xs text-stone-500 dark:text-slate-400 space-y-2">
        <p className="font-medium text-stone-700 dark:text-slate-300">
          ProofLearn · Open-Source (MIT License) · Built for AWS × IEEE HACKDAY (NUTECH Islamabad, 15 Dec 2026)
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link href="/privacy" className="hover:underline inline-flex items-center gap-1">
            <Lock className="h-3.5 w-3.5" /> Privacy, Consent &amp; AI Safety
          </Link>
          <button onClick={() => enterDemo("user-admin-1", "/dashboard")} className="hover:underline cursor-pointer">
            Admin Overview
          </button>
        </div>
      </footer>

      {/* Signup Modal */}
      <dialog ref={signup} aria-labelledby="signup-title" className="m-auto w-[min(28rem,94vw)] max-h-[90dvh] rounded-2xl bg-transparent text-inherit backdrop:bg-slate-950/60 backdrop:backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 id="signup-title" className="font-editorial font-bold text-lg">Create ProofLearn Account</h3>
              <button onClick={() => signup.current?.close()} className="text-xs text-stone-500 hover:text-stone-800">
                Close
              </button>
            </div>
            <form onSubmit={handleSignup} className="space-y-3">
              <div>
                <label htmlFor="fullName" className="block text-xs font-semibold mb-1">Full Name</label>
                <input
                  required
                  id="fullName"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g., Fatima Noor"
                  className="w-full rounded-lg border border-stone-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs font-semibold mb-1">University Email</label>
                <input
                  required
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="fatima.noor@nutech.edu.pk"
                  className="w-full rounded-lg border border-stone-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="role" className="block text-xs font-semibold mb-1">Role</label>
                <select
                  id="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="w-full rounded-lg border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm"
                >
                  <option value="student">Student</option>
                  <option value="teacher">Teacher / Instructor</option>
                </select>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm cursor-pointer"
              >
                {submitting ? "Creating..." : "Create & Enter CS-401"}
              </button>
            </form>
          </div>
      </dialog>
    </div>
  );
}
