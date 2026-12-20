"use client";

import { useState } from "react";
import { ArrowRight, AudioLines, FileText, MessagesSquare } from "lucide-react";
import type { LanguageCode } from "@/types/database";

const samples = [
  { name: "Ayesha Siddiqui", written: 90, viva: 88 },
  { name: "Usman Farooq", written: 92, viva: 28 },
];

const labels = {
  en: ["Sample assessment", "Understanding score", "Written report", "Oral viva", "Suggested next step",
    "Ask how the access policy would change for a shared device.",
    "Review the 64-point gap together. Ask Usman to explain the access policy in his own words.", "Open viva workspace"],
  roman_ur: ["Misali assessment", "Samajh ka score", "Likhi report", "Zabani viva", "Agla qadam",
    "Poochhein ke shared device ke liye access policy kaise badlegi.",
    "64 points ke farq par baat karein. Usman se access policy apne alfaaz mein samjhane ko kahein.", "Viva kholein"],
  ur: ["نمونہ جائزہ", "سمجھ کا اسکور", "تحریری رپورٹ", "زبانی امتحان", "اگلا قدم",
    "پوچھیں کہ مشترکہ ڈیوائس پر رسائی کی پالیسی کیسے بدلے گی۔",
    "۶۴ پوائنٹس کے فرق پر بات کریں۔ عثمان سے رسائی کی پالیسی اپنے الفاظ میں بیان کرنے کو کہیں۔", "وائیوا کھولیں"],
};

export function LearningPreview({ lang, onOpen }: { lang: LanguageCode; onOpen: () => void }) {
  const [selected, setSelected] = useState(0);
  const sample = samples[selected];
  const score = (sample.written + sample.viva) / 2;
  const copy = labels[lang];
  return (
    <section aria-label={copy[0]} className="overflow-hidden rounded-[1.65rem] border border-emerald-900/15 bg-white shadow-[0_24px_64px_-28px_#0f403f66] dark:bg-slate-900 dark:border-slate-700">
      <div className="bg-[#103b38] text-white p-5 sm:p-7">
        <div className="flex items-center justify-between gap-2 text-xs font-semibold text-emerald-100">
          <span className="uppercase tracking-widest">{copy[0]}</span>
          <span dir="ltr">CS-401 / 01</span>
        </div>
        <div className="mt-5 flex gap-1 rounded-xl bg-black/25 p-1">
          {samples.map(({ name }, i) => (
            <button key={name} aria-pressed={selected === i} onClick={() => setSelected(i)}
              className="flex-1 cursor-pointer rounded-lg px-1 py-2.5 text-xs sm:text-sm font-semibold text-emerald-50 hover:bg-white/10 aria-pressed:bg-white aria-pressed:text-emerald-950">
              {name}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="mt-7 flex items-center gap-4 sm:gap-7">
          <div className="relative size-24 sm:size-32 shrink-0">
            <svg aria-hidden="true" viewBox="0 0 100 100" className="-rotate-90">
              <circle cx="50" cy="50" r="45" stroke="#325753" fill="none" strokeWidth="7" />
              <circle cx="50" cy="50" r="45" pathLength="100" stroke={selected ? "#fed7aa" : "#77edc2"}
                fill="none" strokeWidth="7" strokeLinecap="round" strokeDasharray={score + " 100"} />
            </svg>
            <strong dir="ltr" className="absolute inset-0 grid place-items-center text-2xl sm:text-3xl">{score}%</strong>
          </div>
          <div className="flex-1 space-y-4">
            <h2 className="font-editorial font-bold text-lg sm:text-xl">{copy[1]}</h2>
            {([[sample.written, copy[2], FileText], [sample.viva, copy[3], AudioLines]] as const).map(([value, label, Symbol], i) => {
              return (
                <div key={i}>
                  <div className="flex items-center gap-1.5 text-xs sm:text-sm">
                    <Symbol className="hidden size-4 sm:block" />{label}
                    <strong className="ms-auto" dir="ltr">{value}%</strong>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/15">
                    <div className={i && selected ? "h-full bg-orange-200" : "h-full bg-emerald-300"} style={{ width: value + "%" }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="p-5 sm:px-7 sm:py-6">
        <div className="flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-300">
          <MessagesSquare className="size-4" />{copy[4]}
        </div>
        <p className="mt-2 min-h-12 text-sm leading-6 text-stone-600 dark:text-slate-300">{copy[5 + selected]}</p>
        <button onClick={onOpen} className="mt-4 inline-flex items-center gap-2 text-sm font-bold cursor-pointer hover:underline">
          {copy[7]} <ArrowRight className="size-4 rtl:rotate-180" />
        </button>
      </div>
    </section>
  );
}
