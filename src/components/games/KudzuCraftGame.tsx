"use client";

import React, { useState } from "react";
import { CheckCircle2, RotateCcw, Sparkles } from "lucide-react";
import { useGuide } from "@/context/GuideContext";

const CORRECT_ORDER = ["挖取", "清洗", "剝皮", "磨漿", "沉澱", "曬乾"];
const INITIAL_POOL = ["沉澱", "挖取", "磨漿", "曬乾", "清洗", "剝皮"];

const ROLES = [
  { id: "elders", role: "社區阿公阿嬤", correct: "無毒友善種植" },
  { id: "moms", role: "社區媽媽工作坊", correct: "清洗、低溫乾燥與加工" },
  { id: "youth", role: "返鄉青年", correct: "品牌 LOGO 與包裝設計" },
];
const TASKS = ["品牌 LOGO 與包裝設計", "無毒友善種植", "清洗、低溫乾燥與加工"];

export default function KudzuCraftGame() {
  const { completeGame, isGameCompleted } = useGuide();
  const [selected, setSelected] = useState<string[]>([]);
  const [roleMatches, setRoleMatches] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState("");
  const done = isGameCompleted("kudzu-craft");

  const remaining = INITIAL_POOL.filter((item) => !selected.includes(item));
  const stepOrderCorrect =
    selected.length === CORRECT_ORDER.length &&
    selected.every((val, i) => val === CORRECT_ORDER[i]);
  const allRolesCorrect = ROLES.every(
    (r) => roleMatches[r.id] === r.correct
  );

  function pickStep(step: string) {
    const next = [...selected, step];
    setSelected(next);
    setFeedback("");
    if (next.length === CORRECT_ORDER.length) {
      const ok = next.every((v, i) => v === CORRECT_ORDER[i]);
      if (ok) {
        setFeedback("太厲害！10 公斤以上的葛根生根，就是靠這六道工序變成 1 公斤純葛根粉！");
        if (allRolesCorrect) completeGame("kudzu-craft", "野根變黃金達人");
      } else {
        setFeedback("順序還差一點點喔！提示：先從山上把根弄到手，最後才變乾燥的粉～");
      }
    }
  }

  function pickRole(roleId: string, task: string) {
    const next = { ...roleMatches, [roleId]: task };
    setRoleMatches(next);
    const rolesOk = ROLES.every((r) => next[r.id] === r.correct);
    if (rolesOk && stepOrderCorrect) {
      completeGame("kudzu-craft", "野根變黃金達人");
    }
  }

  return (
    <div className="rounded-3xl border border-stone-200 bg-white p-5 sm:p-6 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="rounded-full bg-amber-100 px-3 py-0.5 text-xs font-bold text-amber-900">
            銅鑼竹森遊戲 2
          </span>
          <h3 className="mt-1.5 text-lg sm:text-xl font-extrabold text-stone-900">
            🌿 「野根變黃金」葛根工序與薑黃共創配對
          </h3>
          <p className="text-xs sm:text-sm text-stone-600">
            依序點選葛根粉的 <strong>6 道製作步驟</strong>，並完成竹森薑黃「三代分工」配對！
          </p>
        </div>
        {done && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800">
            <CheckCircle2 className="h-4 w-4" /> 已通關
          </span>
        )}
      </div>

      {/* Part 1: Kudzu 6 steps */}
      <div className="rounded-2xl border border-stone-200 bg-[#FAF7F0] p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-xs sm:text-sm font-extrabold text-stone-900">
            關卡 A｜排出葛根粉製作順序（10kg 生根 → 1kg 黃金粉）
          </div>
          <button
            type="button"
            onClick={() => {
              setSelected([]);
              setFeedback("");
            }}
            className="inline-flex items-center gap-1 text-xs font-bold text-stone-500 hover:text-stone-900 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" /> 重排
          </button>
        </div>

        {/* Selected slots */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {CORRECT_ORDER.map((_, idx) => {
            const val = selected[idx];
            const isCorrectPos = val && val === CORRECT_ORDER[idx];
            return (
              <div
                key={idx}
                className={`rounded-xl border-2 border-dashed p-2.5 text-center text-xs font-extrabold ${
                  val
                    ? isCorrectPos
                      ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                      : "border-rose-400 bg-rose-50 text-rose-800"
                    : "border-stone-300 bg-white text-stone-400"
                }`}
              >
                <div className="text-[10px] font-bold opacity-70">
                  步驟 {idx + 1}
                </div>
                <div className="mt-0.5 text-sm">{val || "？"}</div>
              </div>
            );
          })}
        </div>

        {remaining.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {remaining.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => pickStep(item)}
                className="rounded-full border border-[#B88435] bg-white px-4 py-1.5 text-xs sm:text-sm font-bold text-[#8A5A12] hover:bg-amber-100 cursor-pointer"
              >
                + {item}
              </button>
            ))}
          </div>
        )}

        {feedback && (
          <div
            className={`text-xs font-bold flex items-center gap-1.5 ${
              stepOrderCorrect ? "text-emerald-700" : "text-rose-600"
            }`}
          >
            {stepOrderCorrect && <Sparkles className="h-4 w-4 text-amber-500" />}
            {feedback}
          </div>
        )}
      </div>

      {/* Part 2: Turmeric Cross-Generation Division */}
      <div className="rounded-2xl border border-stone-200 bg-amber-50/40 p-4 space-y-3">
        <div className="text-xs sm:text-sm font-extrabold text-stone-900">
          關卡 B｜金色薑黃全村運動：幫不同世代配對正確任務（1kg 乾薑黃萃取不到 5g 薑黃素！）
        </div>
        <div className="space-y-2.5">
          {ROLES.map((r) => {
            const current = roleMatches[r.id];
            const ok = current === r.correct;
            return (
              <div
                key={r.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-stone-200 bg-white p-3"
              >
                <div className="text-xs sm:text-sm font-extrabold text-stone-900">
                  {ok ? "✅ " : ""}
                  {r.role}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {TASKS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => pickRole(r.id, t)}
                      className={`rounded-lg border px-2.5 py-1 text-[11px] sm:text-xs font-bold transition cursor-pointer ${
                        current === t
                          ? t === r.correct
                            ? "border-emerald-600 bg-emerald-600 text-white"
                            : "border-rose-500 bg-rose-50 text-rose-700"
                          : "border-stone-200 bg-stone-50 text-stone-700 hover:border-amber-400"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <p className="text-[11px] text-stone-500">
          ※ 小提醒：葛根與薑黃為地方特色農產與傳統飲食，導覽與介紹時不宣稱任何醫療療效喔！
        </p>
      </div>
    </div>
  );
}
