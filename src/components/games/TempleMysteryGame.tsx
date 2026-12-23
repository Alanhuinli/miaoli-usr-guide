"use client";

import React, { useState } from "react";
import { CheckCircle2, Sparkles } from "lucide-react";
import { useGuide } from "@/context/GuideContext";

const QUESTIONS = [
  {
    q: "1. 德勝宮正殿共有幾扇朱紅大門並排而立，形成罕見的「帝王級」廟格？",
    opts: ["三門開", "五門開", "兩門開"],
    ans: 1,
    note: "一般廟宇依古制設三門，德勝宮獨設「五門開」，氣勢非凡！",
  },
  {
    q: "2. 為什麼德勝宮被稱作全台少見的「一廟二宮」？",
    opts: [
      "廟前廟後各有兩間廟",
      "一樓奉祀三府王爺，二、三樓獨立命名為「三清宮」奉三清道祖與玉皇大帝",
      "白天拜王爺、晚上拜媽祖",
    ],
    ans: 1,
    note: "垂直分層體現道教神祇位階秩序，相當罕見！",
  },
  {
    q: "3. 德勝宮屋頂的八卦藻井除了藝術美感，還具備什麼環保智慧？",
    opts: [
      "利用熱空氣上升的「煙囪效應」自然排出香火煙霧",
      "收集雨水澆灌紅樹林",
      "自動發電供廟埕照明",
    ],
    ans: 0,
    note: "再搭配具過濾功能的環保金爐，兼顧傳統儀式感與空氣清新！",
  },
];

export default function TempleMysteryGame() {
  const { completeGame, isGameCompleted } = useGuide();
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [rolledCount, setRolledCount] = useState(0);
  const done = isGameCompleted("temple-mystery");

  const allCorrect = QUESTIONS.every((q, idx) => answers[idx] === q.ans);

  function pickAnswer(qIdx: number, optIdx: number) {
    const next = { ...answers, [qIdx]: optIdx };
    setAnswers(next);
    const ok = QUESTIONS.every((q, idx) => next[idx] === q.ans);
    if (ok && rolledCount >= 3) {
      completeGame("temple-mystery", "德勝宮文化達人");
    }
  }

  function rollRiceBall() {
    const next = rolledCount + 1;
    setRolledCount(next);
    if (allCorrect && next >= 3) {
      completeGame("temple-mystery", "德勝宮文化達人");
    }
  }

  return (
    <div className="rounded-3xl border border-stone-200 bg-white p-5 sm:p-6 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="rounded-full bg-rose-100 px-3 py-0.5 text-xs font-bold text-rose-900">
            竹南塭內遊戲 4
          </span>
          <h3 className="mt-1.5 text-lg sm:text-xl font-extrabold text-stone-900">
            🏮 德勝宮百年神蹟解謎 × 祈福「搓豬母圓」
          </h3>
          <p className="text-xs sm:text-sm text-stone-600">
            答對建築三奇蹟，並親手點擊搓出 <strong>3 顆平安豬母圓</strong> 祈求闔家平安！
          </p>
        </div>
        {done && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800">
            <CheckCircle2 className="h-4 w-4" /> 已通關
          </span>
        )}
      </div>

      {/* 3 Trivia Questions */}
      <div className="space-y-3">
        {QUESTIONS.map((item, qIdx) => {
          const picked = answers[qIdx];
          const isOk = picked === item.ans;
          return (
            <div
              key={qIdx}
              className="rounded-2xl border border-stone-200 bg-[#FAF7F0] p-4 space-y-2.5"
            >
              <div className="text-xs sm:text-sm font-extrabold text-stone-900">
                {item.q}
              </div>
              <div className="flex flex-wrap gap-2">
                {item.opts.map((opt, optIdx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => pickAnswer(qIdx, optIdx)}
                    className={`rounded-xl border px-3 py-2 text-xs font-bold transition cursor-pointer ${
                      picked === optIdx
                        ? optIdx === item.ans
                          ? "border-emerald-600 bg-emerald-600 text-white"
                          : "border-rose-500 bg-rose-50 text-rose-700"
                        : "border-stone-200 bg-white text-stone-700 hover:border-amber-400"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {isOk && (
                <div className="text-xs font-bold text-emerald-800">
                  ✓ {item.note}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Interactive Pork-Mother Rice Ball Easter Egg */}
      <div className="rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-sm font-extrabold text-amber-950">
            🍡 祈福彩蛋：互動搓「豬母圓」（已搓 {rolledCount} / 3 顆）
          </div>
          <p className="text-xs text-amber-900 leading-relaxed">
            二戰空襲期間，朱府王爺指示庄民用蕃薯粉搓製渾圓如砲彈頭的「豬母圓」分食祈平安。每年農曆正月十六朱府王爺聖誕，社區至今仍齊聚搓圓！
          </p>
        </div>

        <div className="flex flex-col items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={rollRiceBall}
            className="inline-flex items-center gap-2 rounded-full bg-[#B83B2A] px-5 py-2.5 text-sm font-bold text-white shadow hover:bg-[#992f21] active:scale-95 transition cursor-pointer"
          >
            <Sparkles className="h-4 w-4 text-amber-300" />
            搓一顆豬母圓！
          </button>
          <div className="flex gap-1.5 min-h-[28px]">
            {Array.from({ length: Math.min(rolledCount, 8) }).map((_, i) => (
              <span
                key={i}
                className="inline-block h-6 w-6 rounded-full bg-[#E5C9A8] border-2 border-[#B3885A] shadow-inner"
                title="平安豬母圓"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
