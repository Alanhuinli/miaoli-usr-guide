"use client";

import React, { useEffect, useState } from "react";
import {
  BookOpenCheck,
  CheckSquare,
  ClipboardList,
  Pause,
  Play,
  Printer,
  RotateCcw,
  Timer,
} from "lucide-react";
import {
  CHECKLISTS,
  FIVE_STEP_METHOD,
  PRACTICE_STAGES,
  RUBRIC_CRITERIA,
} from "@/data/trainingData";
import { COMMUNITIES } from "@/data/communities";
import type { CommunitySlug } from "@/types/guide";

const CHECKLIST_STORAGE_KEY = "miaoli_usr_checklist_v1";

export default function TrainingPage() {
  const [community, setCommunity] = useState<CommunitySlug>("zhusen");
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
  const [traineeName, setTraineeName] = useState("");
  const [scores, setScores] = useState<Record<string, number>>({});
  const [notes, setNotes] = useState("");

  // Practice Timer
  const [timerMin, setTimerMin] = useState(15);
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) setCheckedMap(JSON.parse(saved));
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedMap));
    } catch {
      // ignore
    }
  }, [checkedMap]);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [running]);

  const criteria = RUBRIC_CRITERIA[community];
  const totalScore = criteria.reduce(
    (sum, c) => sum + (scores[c.id] ?? 0),
    0
  );
  const checklists = CHECKLISTS[community];
  const info = COMMUNITIES[community];

  function toggleCheck(id: string) {
    setCheckedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function resetTimer(minutes: number) {
    setRunning(false);
    setTimerMin(minutes);
    setSecondsLeft(minutes * 60);
  }

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8 pb-16">
      {/* Header */}
      <section className="rounded-3xl bg-[#1F352C] p-6 sm:p-8 text-white shadow-md flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-amber-300">
            <BookOpenCheck className="h-4 w-4" />
            導覽員培訓與帶團口袋工具箱
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">
            從「介紹」到「說故事」實地演練專區
          </h1>
          <p className="text-xs sm:text-sm text-stone-200 max-w-2xl">
            整合《竹森社區導覽員培訓教材》與《竹南塭內社區導覽解說教材》之解說五步法、演練計時器、帶團檢核表與 100 分線上評量表。
          </p>
        </div>

        {/* Switch Community */}
        <div className="flex rounded-2xl bg-black/25 p-1.5 shrink-0 no-print">
          {(["zhusen", "wennei"] as CommunitySlug[]).map((slug) => (
            <button
              key={slug}
              type="button"
              onClick={() => {
                setCommunity(slug);
                setScores({});
              }}
              className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
                community === slug
                  ? "bg-amber-400 text-stone-950 shadow"
                  : "text-stone-200 hover:text-white"
              }`}
            >
              {slug === "zhusen" ? "銅鑼竹森教材" : "竹南塭內教材"}
            </button>
          ))}
        </div>
      </section>

      {/* Five Step Method & Practice Stages */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs space-y-4">
          <h2 className="text-lg font-extrabold text-stone-900">
            解說五步法（說故事框架）
          </h2>
          <div className="space-y-2.5">
            {FIVE_STEP_METHOD.map((m) => (
              <div
                key={m.step}
                className="flex items-start gap-3 rounded-2xl bg-[#FAF7F0] p-3 border border-stone-200/70"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1E6B52] text-xs font-extrabold text-white">
                  {m.step}
                </span>
                <div>
                  <div className="text-sm font-extrabold text-stone-900">
                    {m.title}
                  </div>
                  <div className="text-xs text-stone-600">{m.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs space-y-4">
            <h2 className="text-lg font-extrabold text-stone-900">
              導覽演練五階段
            </h2>
            <div className="space-y-2">
              {PRACTICE_STAGES.map((st) => (
                <div
                  key={st.step}
                  className="flex items-center gap-3 rounded-xl border border-stone-200 px-3.5 py-2.5 text-xs sm:text-sm"
                >
                  <span className="rounded-md bg-amber-100 px-2 py-0.5 font-extrabold text-amber-900">
                    階段 {st.step}
                  </span>
                  <strong className="text-stone-900">{st.title}：</strong>
                  <span className="text-stone-600">{st.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Practice Countdown Timer */}
          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-xs space-y-3 no-print">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 text-sm font-extrabold text-stone-900">
                <Timer className="h-4 w-4 text-[#C86D3B]" />
                單站演練倒數計時器
              </div>
              <div className="flex gap-1">
                {[15, 20, 25, 30].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => resetTimer(m)}
                    className={`rounded-full px-2.5 py-1 text-xs font-bold cursor-pointer ${
                      timerMin === m
                        ? "bg-[#C86D3B] text-white"
                        : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                    }`}
                  >
                    {m}分
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-[#FAF7F0] px-5 py-3">
              <div
                className={`font-mono text-3xl font-extrabold ${
                  secondsLeft <= 60 ? "text-rose-600" : "text-stone-900"
                }`}
              >
                {mm}:{ss}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setRunning((r) => !r)}
                  className="inline-flex items-center gap-1 rounded-full bg-[#1E6B52] px-4 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  {running ? (
                    <>
                      <Pause className="h-3.5 w-3.5" /> 暫停
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" /> 開始
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => resetTimer(timerMin)}
                  className="rounded-full border border-stone-300 bg-white p-2 text-stone-600 hover:bg-stone-100 cursor-pointer"
                  aria-label="重設計時"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Pocket Checklist */}
      <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-extrabold text-stone-900 flex items-center gap-2">
            <CheckSquare className="h-5 w-5 text-[#1E6B52]" />
            {info.name}｜帶團快速檢核清單（自動暫存）
          </h2>
          <button
            type="button"
            onClick={() => setCheckedMap({})}
            className="text-xs font-bold text-stone-500 hover:text-stone-900 no-print cursor-pointer"
          >
            清除全部勾選
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {checklists.map((grp) => (
            <div
              key={grp.id}
              className="rounded-2xl border border-stone-200 bg-[#FAF7F0] p-4 space-y-2.5"
            >
              <div className="text-sm font-extrabold text-[#1E6B52]">
                ✅ {grp.title}
              </div>
              <div className="space-y-2">
                {grp.items.map((item) => {
                  const checked = Boolean(checkedMap[item.id]);
                  return (
                    <label
                      key={item.id}
                      className="flex items-start gap-2.5 text-xs leading-relaxed cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleCheck(item.id)}
                        className="mt-0.5 h-4 w-4 accent-[#1E6B52] shrink-0"
                      />
                      <span
                        className={
                          checked
                            ? "line-through text-stone-400"
                            : "text-stone-800"
                        }
                      >
                        {item.text}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 100-Point Printable Evaluation Rubric */}
      <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-stone-900 flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-[#C86D3B]" />
              {info.name}｜導覽員實地演練評量表（滿分 100 分）
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              拖曳或輸入各項目分數，系統即時自動加總，可一鍵列印或另存 PDF 存檔。
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-full bg-stone-900 px-4 py-2 text-xs font-bold text-white hover:bg-stone-700 no-print cursor-pointer"
          >
            <Printer className="h-4 w-4" /> 列印／存成 PDF
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <input
            type="text"
            value={traineeName}
            onChange={(e) => setTraineeName(e.target.value)}
            placeholder="演練學員姓名／組別"
            className="rounded-xl border border-stone-300 px-4 py-2 text-sm focus:border-[#1E6B52] focus:outline-none"
          />
          <div className="flex items-center justify-between rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2">
            <span className="text-sm font-bold text-emerald-900">
              目前總分
            </span>
            <span className="text-2xl font-extrabold text-[#1E6B52]">
              {totalScore} <span className="text-sm font-bold">/ 100</span>
            </span>
          </div>
        </div>

        <div className="space-y-3">
          {criteria.map((c) => {
            const val = scores[c.id] ?? 0;
            const hint = community === "zhusen" ? c.zhusenHint : c.wenneiHint;
            return (
              <div
                key={c.id}
                className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1 flex-1">
                  <div className="text-sm font-extrabold text-stone-900">
                    {c.label}{" "}
                    <span className="text-xs font-bold text-[#C86D3B]">
                      （配分 {c.weight} 分）
                    </span>
                  </div>
                  <p className="text-xs text-stone-600">{hint}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0 sm:w-56">
                  <input
                    type="range"
                    min={0}
                    max={c.weight}
                    value={val}
                    onChange={(e) =>
                      setScores((prev) => ({
                        ...prev,
                        [c.id]: Number(e.target.value),
                      }))
                    }
                    className="flex-1 accent-[#1E6B52] cursor-pointer"
                  />
                  <span className="w-12 text-right font-mono text-sm font-extrabold text-stone-900">
                    {val} 分
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="評核回饋與下次演練改進建議..."
          className="w-full rounded-2xl border border-stone-300 p-3.5 text-sm focus:border-[#1E6B52] focus:outline-none"
        />
      </section>
    </div>
  );
}
